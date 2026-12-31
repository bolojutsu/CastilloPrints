import secrets
from flask import Blueprint, jsonify, request
from werkzeug.security import check_password_hash, generate_password_hash
from config import EMAIL_RE, bad_requests
from data import USERS

auth_bp = Blueprint("auth", __name__, url_prefix="/api/auth")


@auth_bp.post("/register")
def register():
    data = request.get_json(silent=True) or {}
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""
    name = (data.get("name") or "").strip() or email.split("@")[0]

    if not EMAIL_RE.match(email):
        return bad_request("Please provide a valid email address.", "email")
    if len(password) < 6:
        return bad_request("Password must be at least 6 characters.", "password")
    if email in USERS:
        return jsonify({"error": "An account with this email already exists."}), 409

    USERS[email] = {
        "name": name,
        "email": email,
        "password_hash": generate_password_hash(password),
    }

    return (
        jsonify(
            {
                "token": secrets.token_urlsafe(32),
                "user": {"name": name, "email": email},
            }
        ),
        200,
    )


@auth_bp.post("/login")
def login():
    data = request.get_json(silent=True) or {}
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""

    user = USERS.get(email)
    if not user or not check_password_hash(user["password_hash"], password):
        return jsonify({"error": "Invalid email or password."}), 401

    return (
        jsonify(
            {
                "token": secrets.token_urlsafe(32),
                "user": {"name": user["name"], "email": user["email"]},
            }
        ),
        200,
    )
