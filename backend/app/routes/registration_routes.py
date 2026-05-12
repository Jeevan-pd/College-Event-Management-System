from flask import Blueprint, jsonify, request

from ..db import get_connection, fetch_all
from ..utils.auth import require_auth

registrations_bp = Blueprint("registrations", __name__)


@registrations_bp.post("/events/<int:event_id>/register")
@require_auth("student")
def register_for_event(event_id: int):
    student_id = int(request.user["user_id"])
    conn = get_connection()
    try:
        cur = conn.cursor()
        cur.execute("SELECT capacity FROM events WHERE event_id=%s", (event_id,))
        row = cur.fetchone()
        if not row:
            return jsonify({"ok": False, "message": "Event not found"}), 404
        capacity = int(row[0])

        cur.execute("SELECT COUNT(*) FROM registrations WHERE event_id=%s", (event_id,))
        count = int(cur.fetchone()[0])
        if count >= capacity:
            return jsonify({"ok": False, "message": "Event is full"}), 409

        try:
            cur.execute(
                "INSERT INTO registrations (event_id, student_id) VALUES (%s, %s)",
                (event_id, student_id),
            )
        except Exception:
            return jsonify({"ok": False, "message": "Already registered"}), 409

        conn.commit()
        return jsonify({"ok": True, "message": "Registered successfully"}), 201
    finally:
        conn.close()


@registrations_bp.get("/registrations/me")
@require_auth("student")
def my_registrations():
    student_id = int(request.user["user_id"])
    conn = get_connection()
    try:
        cur = conn.cursor()
        cur.execute(
            """
            SELECT r.registration_id, r.registered_at,
                   e.event_id, e.title, e.category, e.venue, e.event_date, e.start_time, e.end_time
            FROM registrations r
            JOIN events e ON e.event_id = r.event_id
            WHERE r.student_id=%s
            ORDER BY e.event_date ASC, e.start_time ASC
            """,
            (student_id,),
        )
        rows = fetch_all(cur)
        return jsonify({"ok": True, "registrations": rows}), 200
    finally:
        conn.close()

