import re
import secrets
from flask import jsonify

FREE_SHIPPING_THRESHOLD = 75.0
SHIPPING_FLAT = 6.5
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


def make_ref(prefix="CP"):
    return f"{prefix}-{secrets.token_hex(3).upper()}"


def bad_requests(message, field=None):
    payload = {"error": message}
    if field:
        payload["field"] = field
    return jsonify(payload), 400
