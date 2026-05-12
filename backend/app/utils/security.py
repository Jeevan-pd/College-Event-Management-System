import re
from itsdangerous import URLSafeTimedSerializer, BadSignature, SignatureExpired
from werkzeug.security import generate_password_hash, check_password_hash
from flask import current_app


EMAIL_RE = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")


def is_valid_email(email: str) -> bool:
    return bool(email and EMAIL_RE.match(email))


def validate_password(password: str):
    if not password or len(password) < 6:
        return False, "Password must be at least 6 characters."
    if not any(c.isalpha() for c in password) or not any(c.isdigit() for c in password):
        return False, "Password must contain letters and digits."
    return True, ""


def hash_password(password: str) -> str:
    return generate_password_hash(password)


def verify_password(password: str, password_hash: str) -> bool:
    return check_password_hash(password_hash, password)


def _serializer():
    return URLSafeTimedSerializer(current_app.config["SECRET_KEY"])


def create_token(role: str, user_id: int) -> str:
    return _serializer().dumps({"role": role, "user_id": user_id})


def verify_token(token: str, max_age_seconds: int = 60 * 60 * 24):
    try:
        data = _serializer().loads(token, max_age=max_age_seconds)
        role = data.get("role")
        user_id = data.get("user_id")
        if role not in {"admin", "student"}:
            return None
        if not isinstance(user_id, int):
            return None
        return {"role": role, "user_id": user_id}
    except (BadSignature, SignatureExpired):
        return None

