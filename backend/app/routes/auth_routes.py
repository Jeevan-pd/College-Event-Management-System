from flask import Blueprint, jsonify, request

from ..db import get_connection, fetch_one
from ..utils.security import (
    create_token,
    hash_password,
    is_valid_email,
    validate_password,
    verify_password,
)

auth_bp = Blueprint("auth", __name__)


@auth_bp.post("/students/register")
def student_register():
    data = request.get_json(silent=True) or {}
    name = (data.get("name") or "").strip()
    email = (data.get("email") or "").strip().lower()
    department = (data.get("department") or "").strip()
    year_of_study = data.get("year_of_study")
    phone = (data.get("phone") or "").strip() or None
    password = data.get("password") or ""

    if not name:
        return jsonify({"ok": False, "message": "Name is required"}), 400
    if not is_valid_email(email):
        return jsonify({"ok": False, "message": "Valid email is required"}), 400
    if not department:
        return jsonify({"ok": False, "message": "Department is required"}), 400
    try:
        year_of_study = int(year_of_study)
        if year_of_study < 1 or year_of_study > 6:
            raise ValueError()
    except Exception:
        return jsonify({"ok": False, "message": "Year of study must be a number (1-6)"}), 400

    ok, msg = validate_password(password)
    if not ok:
        return jsonify({"ok": False, "message": msg}), 400

    conn = get_connection()
    try:
        cur = conn.cursor()
        cur.execute("SELECT student_id FROM students WHERE email=%s", (email,))
        if cur.fetchone():
            return jsonify({"ok": False, "message": "Email already registered"}), 409

        password_hash = hash_password(password)
        cur.execute(
            """
            INSERT INTO students (name, email, department, year_of_study, phone, password_hash)
            VALUES (%s, %s, %s, %s, %s, %s)
            """,
            (name, email, department, year_of_study, phone, password_hash),
        )
        conn.commit()
        student_id = cur.lastrowid
        token = create_token("student", int(student_id))
        return (
            jsonify(
                {
                    "ok": True,
                    "message": "Registration successful",
                    "token": token,
                    "user": {
                        "role": "student",
                        "student_id": int(student_id),
                        "name": name,
                        "email": email,
                        "department": department,
                        "year_of_study": year_of_study,
                        "phone": phone,
                    },
                }
            ),
            201,
        )
    finally:
        conn.close()


@auth_bp.post("/students/login")
def student_login():
    data = request.get_json(silent=True) or {}
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""

    if not is_valid_email(email):
        return jsonify({"ok": False, "message": "Valid email is required"}), 400
    if not password:
        return jsonify({"ok": False, "message": "Password is required"}), 400

    conn = get_connection()
    try:
        cur = conn.cursor()
        cur.execute(
            """
            SELECT student_id, name, email, department, year_of_study, phone, password_hash
            FROM students WHERE email=%s
            """,
            (email,),
        )
        row = fetch_one(cur)
        if not row or not verify_password(password, row["password_hash"]):
            return jsonify({"ok": False, "message": "Invalid email or password"}), 401

        token = create_token("student", int(row["student_id"]))
        return (
            jsonify(
                {
                    "ok": True,
                    "message": "Login successful",
                    "token": token,
                    "user": {
                        "role": "student",
                        "student_id": int(row["student_id"]),
                        "name": row["name"],
                        "email": row["email"],
                        "department": row["department"],
                        "year_of_study": int(row["year_of_study"]),
                        "phone": row["phone"],
                    },
                }
            ),
            200,
        )
    finally:
        conn.close()


@auth_bp.post("/admin/login")
def admin_login():
    data = request.get_json(silent=True) or {}
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""

    if not is_valid_email(email):
        return jsonify({"ok": False, "message": "Valid email is required"}), 400
    if not password:
        return jsonify({"ok": False, "message": "Password is required"}), 400

    conn = get_connection()
    try:
        cur = conn.cursor()
        cur.execute(
            "SELECT admin_id, name, email, password_hash FROM admins WHERE email=%s",
            (email,),
        )
        row = fetch_one(cur)
        if not row or not verify_password(password, row["password_hash"]):
            return jsonify({"ok": False, "message": "Invalid email or password"}), 401

        token = create_token("admin", int(row["admin_id"]))
        return (
            jsonify(
                {
                    "ok": True,
                    "message": "Admin login successful",
                    "token": token,
                    "user": {
                        "role": "admin",
                        "admin_id": int(row["admin_id"]),
                        "name": row["name"],
                        "email": row["email"],
                    },
                }
            ),
            200,
        )
    finally:
        conn.close()

