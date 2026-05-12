from functools import wraps
from flask import request, jsonify

from .security import verify_token


def require_auth(required_role=None):
    def decorator(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            auth_header = request.headers.get("Authorization", "")
            if not auth_header.startswith("Bearer "):
                return jsonify({"ok": False, "message": "Missing Authorization token"}), 401

            token = auth_header.replace("Bearer ", "", 1).strip()
            data = verify_token(token)
            if not data:
                return jsonify({"ok": False, "message": "Invalid/expired token"}), 401

            if required_role and data["role"] != required_role:
                return jsonify({"ok": False, "message": "Forbidden"}), 403

            request.user = data
            return fn(*args, **kwargs)

        return wrapper

    return decorator

