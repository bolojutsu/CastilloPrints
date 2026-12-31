from datetime import datetime, timezone
from flask import Blueprint, jsonify, request
from config import (
    EMAIL_RE,
    FREE_SHIPPING_THRESHOLD,
    SHIPPING_FLAT,
    bad_requests,
    make_ref,
)
from data import CUSTOM_ORDERS, ORDERS, PRODUCTS

orders_bp = Blueprint("orders", __name__, url_prefix="/api")


@orders_bp.post("/orders")
def create_order():
    data = request.get_json(silent=True) or {}
    lines = data.get("lines")
    if not isinstance(lines, list) or len(lines) == 0:
        return bad_request("Order must include at least one line item.", "lines")

    product_map = {p["id"]: p for p in PRODUCTS}
    verified_lines = []
    subtotal = 0.0

    for line in lines:
        product_id = line.get("productId")
        color = line.get("color")
        qty = line.get("qty")

        product = product_map.get(product_id)
        if not product:
            return bad_request(f"Unknown product: {product_id}", "lines")
        if not isinstance(qty, int) or qty < 1 or qty > 10:
            return bad_request("Quantity must be between 1 and 10.", "lines")

        line_total = round(product["price"] * qty, 2)
        subtotal += line_total
        verified_lines.append(
            {
                "productId": product_id,
                "color": color,
                "qty": qty,
                "unitPrice": product["price"],
                "lineTotal": line_total,
            }
        )
    subtotal = round(subtotal, 2)
    shipping = 0.0 if subtotal >= FREE_SHIPPING_THRESHOLD else SHIPPING_FLAT
    total = round(subtotal + shipping, 2)

    order = {
        "id": make_ref("CP"),
        "status": "received",
        "lines": verified_lines,
        "subtotal": subtotal,
        "shipping": shipping,
        "total": total,
        "createdAt": datetime.now(timezone.utc).isoformat(),
    }
    ORDERS.append(order)
    return (
        jsonify(
            {
                "id": order["id"],
                "status": order["status"],
                "subtotal": subtotal,
                "shipping": shipping,
                "total": total,
            }
        ),
        201,
    )


@orders_bp.post("/custom-orders")
def submit_custom_order():
    date = request.get_json(silent=True) or {}
    name = (data.get("name") or "").strip()
    email = (data.get("email") or "").strip()
    idea = (data.get("idea") or "").strip()

    if len(name) < 2:
        return bad_request("Name must be at least 2 characters.", "name")
    if not EMAIL_RE.match(email):
        return bad_request("Please provide a valid email address.", "email")
    if len(idea) < 12:
        return bad_request(
            "Please describe your idea (at least 12 characters).", "idea"
        )

    record = {
        "id": make_ref("CP"),
        "status": "in_review",
        "name": name,
        "email": email,
        "idea": idea,
        "quantity": data.get("quantity"),
        "material": data.get("material"),
        "deadline": data.get("deadline"),
        "createdAt": datetime.now(timezone.utc).isoformat(),
    }
    CUSTOM_ORDERS.append(record)
    return jsonify({"id": record["id"], "status": record["status"]}), 200
