from flask import Blueprint, jsonify, request

from ..db import get_connection, fetch_all, fetch_one
from ..utils.auth import require_auth

events_bp = Blueprint("events", __name__)


def _event_with_counts(row):
    if not row:
        return None
    row["event_id"] = int(row["event_id"])
    row["capacity"] = int(row["capacity"])
    row["registrations_count"] = int(row.get("registrations_count") or 0)
    row["spots_left"] = max(0, row["capacity"] - row["registrations_count"])
    return row


@events_bp.get("/events")
def list_events():
    q = (request.args.get("q") or "").strip()
    conn = get_connection()
    try:
        cur = conn.cursor()
        if q:
            like = f"%{q}%"
            cur.execute(
                """
                SELECT e.*, COUNT(r.registration_id) AS registrations_count
                FROM events e
                LEFT JOIN registrations r ON r.event_id = e.event_id
                WHERE e.title LIKE %s OR e.category LIKE %s OR e.venue LIKE %s
                GROUP BY e.event_id
                ORDER BY e.event_date ASC, e.start_time ASC
                """,
                (like, like, like),
            )
        else:
            cur.execute(
                """
                SELECT e.*, COUNT(r.registration_id) AS registrations_count
                FROM events e
                LEFT JOIN registrations r ON r.event_id = e.event_id
                GROUP BY e.event_id
                ORDER BY e.event_date ASC, e.start_time ASC
                """
            )
        rows = fetch_all(cur)
        return jsonify({"ok": True, "events": [_event_with_counts(r) for r in rows]}), 200
    finally:
        conn.close()


@events_bp.get("/events/<int:event_id>")
def get_event(event_id: int):
    conn = get_connection()
    try:
        cur = conn.cursor()
        cur.execute(
            """
            SELECT e.*, COUNT(r.registration_id) AS registrations_count
            FROM events e
            LEFT JOIN registrations r ON r.event_id = e.event_id
            WHERE e.event_id=%s
            GROUP BY e.event_id
            """,
            (event_id,),
        )
        row = fetch_one(cur)
        if not row:
            return jsonify({"ok": False, "message": "Event not found"}), 404
        return jsonify({"ok": True, "event": _event_with_counts(row)}), 200
    finally:
        conn.close()


@events_bp.post("/events")
@require_auth("admin")
def create_event():
    data = request.get_json(silent=True) or {}
    title = (data.get("title") or "").strip()
    description = (data.get("description") or "").strip()
    category = (data.get("category") or "").strip()
    venue = (data.get("venue") or "").strip()
    event_date = (data.get("event_date") or "").strip()  # YYYY-MM-DD
    start_time = (data.get("start_time") or "").strip()  # HH:MM
    end_time = (data.get("end_time") or "").strip()
    capacity = data.get("capacity")

    if not all([title, description, category, venue, event_date, start_time, end_time]):
        return jsonify({"ok": False, "message": "All fields are required"}), 400
    try:
        capacity = int(capacity)
        if capacity <= 0:
            raise ValueError()
    except Exception:
        return jsonify({"ok": False, "message": "Capacity must be a positive number"}), 400

    admin_id = int(request.user["user_id"])
    conn = get_connection()
    try:
        cur = conn.cursor()
        cur.execute(
            """
            INSERT INTO events (title, description, category, venue, event_date, start_time, end_time, capacity, created_by_admin_id)
            VALUES (%s,%s,%s,%s,%s,%s,%s,%s,%s)
            """,
            (title, description, category, venue, event_date, start_time, end_time, capacity, admin_id),
        )
        conn.commit()
        event_id = int(cur.lastrowid)
        return jsonify({"ok": True, "message": "Event created", "event_id": event_id}), 201
    finally:
        conn.close()


@events_bp.put("/events/<int:event_id>")
@require_auth("admin")
def update_event(event_id: int):
    data = request.get_json(silent=True) or {}
    fields = {}
    for k in ["title", "description", "category", "venue", "event_date", "start_time", "end_time"]:
        if k in data:
            fields[k] = (data.get(k) or "").strip()
    if "capacity" in data:
        try:
            cap = int(data.get("capacity"))
            if cap <= 0:
                raise ValueError()
            fields["capacity"] = cap
        except Exception:
            return jsonify({"ok": False, "message": "Capacity must be a positive number"}), 400

    if not fields:
        return jsonify({"ok": False, "message": "No fields to update"}), 400

    set_clause = ", ".join([f"{k}=%s" for k in fields.keys()])
    values = list(fields.values()) + [event_id]

    conn = get_connection()
    try:
        cur = conn.cursor()
        cur.execute("SELECT event_id FROM events WHERE event_id=%s", (event_id,))
        if not cur.fetchone():
            return jsonify({"ok": False, "message": "Event not found"}), 404

        cur.execute(f"UPDATE events SET {set_clause} WHERE event_id=%s", tuple(values))
        conn.commit()
        return jsonify({"ok": True, "message": "Event updated"}), 200
    finally:
        conn.close()


@events_bp.delete("/events/<int:event_id>")
@require_auth("admin")
def delete_event(event_id: int):
    conn = get_connection()
    try:
        cur = conn.cursor()
        cur.execute("SELECT event_id FROM events WHERE event_id=%s", (event_id,))
        if not cur.fetchone():
            return jsonify({"ok": False, "message": "Event not found"}), 404
        cur.execute("DELETE FROM events WHERE event_id=%s", (event_id,))
        conn.commit()
        return jsonify({"ok": True, "message": "Event deleted"}), 200
    finally:
        conn.close()

