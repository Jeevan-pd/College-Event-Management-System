from flask import Blueprint, jsonify, request

from ..db import get_connection
from ..utils.auth import require_auth

dashboard_bp = Blueprint("dashboard", __name__)


@dashboard_bp.get("/dashboard/admin")
@require_auth("admin")
def admin_dashboard():
    conn = get_connection()
    try:
        cur = conn.cursor()
        cur.execute("SELECT COUNT(*) FROM events")
        total_events = int(cur.fetchone()[0])
        cur.execute("SELECT COUNT(*) FROM registrations")
        total_registrations = int(cur.fetchone()[0])
        cur.execute("SELECT COUNT(*) FROM students")
        total_students = int(cur.fetchone()[0])
        return (
            jsonify(
                {
                    "ok": True,
                    "stats": {
                        "total_events": total_events,
                        "total_participants": total_registrations,
                        "total_students": total_students,
                    },
                }
            ),
            200,
        )
    finally:
        conn.close()


@dashboard_bp.get("/dashboard/student")
@require_auth("student")
def student_dashboard():
    student_id = int(request.user["user_id"])
    conn = get_connection()
    try:
        cur = conn.cursor()
        cur.execute("SELECT COUNT(*) FROM events")
        total_events = int(cur.fetchone()[0])
        cur.execute("SELECT COUNT(*) FROM registrations WHERE student_id=%s", (student_id,))
        my_registrations = int(cur.fetchone()[0])
        return (
            jsonify({"ok": True, "stats": {"total_events": total_events, "my_registrations": my_registrations}}),
            200,
        )
    finally:
        conn.close()

