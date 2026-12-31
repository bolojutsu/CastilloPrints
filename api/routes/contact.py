from datetime import datetime, timezone
from flask import Blueprint, jsonify, request
from config import EMAIL_RE, bad_requests, make_ref
from data import MESSAGES, NEWSLETTER

contact_bp = Blueprint("contact", __name__, url_prefix="/api")


@contact_bp.post("/contact")
def send_message():
    data = request.get_json(silent=True) or {}
    name = (data.get("name") or "").strip()
    email = (data.get("email") or "").strip().lower()
    message = (data.get("message") or "").strip()
    subject = (data.get("subject") or "General inquiry").strip()

    if len(name) < 2:
        return bad_request("Name must be at least 2 characters.", "name")
    if not EMAIL_RE.match(email):
        return bad_request("Please provide a valid email address.", "email")
    if len(message) < 10:
        return bad_request("Message must be at least 10 characters.", "message")

    record = {
        "id": make_ref("CP"),
        "status": "received",
        "name": name,
        "email": email,
        "subject": subject,
        "message": message,
        "createdAt": datetime.now(timezone.utc).isoformat(),
    }
    MESSAGES.append(record)
    return jsonify({"id": record["id"], "status": record["status"]}), 201


@contact_bp.post("/newsletter")
def subscribe():
    data = request.get_json(silent=True) or {}
    email = (data.get("email") or "").strip().lower()

    if len(email) < 5 or not EMAIL_RE.match(email):
        return bad_request("Please provide a valid email address.", "email")

    NEWSLETTER.add(email)
    return jsonify({"ok": True}), 201
