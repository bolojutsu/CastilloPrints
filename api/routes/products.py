from flask import Blueprint, jsonify, request
from data import PRODUCTS

products_bp = Blueprint("products", __name__, url_prefix="/api/products")


@products_bp.get("")
def get_products():
    category = request.args.get("cat")
    if category in {"desk", "home", "gifts"}:
        return jsonify([p for p in PRODUCTS if p["category"] == category]), 200
    return jsonify(PRODUCTS), 200
