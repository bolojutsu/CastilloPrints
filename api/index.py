import os
from flask import Flask
from flask_cors import CORS

from routes.auth import auth_bp
from routes.contact import contact_bp
from routes.orders import orders_bp
from routes.products import products_bp


def create_app():
    app = Flask(__name__)

    allowed_origins = [
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:3000",
    ]
    frontend_url = os.environ.get("FRONTEND_URL")
    if frontend_url:
        allowed_origins.append(frontend_url.rstrip("/"))
        if frontend_url.startswith("https://www."):
            allowed_origins.append(
                frontend_url.replace("https://www.", "https://", 1).rstrip("/")
            )
        elif frontend_url.startswith("https://"):
            allowed_origins.append(
                frontend_url.replace("https://", "https://www.", 1).rstrip("/")
            )

    CORS(app, resources={r"/api/*": {"origins": allowed_origins}})

    app.register_blueprint(products_bp)
    app.register_blueprint(orders_bp)
    app.register_blueprint(contact_bp)
    app.register_blueprint(auth_bp)

    return app


app = create_app()

if __name__ == "__main__":
    debug = os.environ.get("FLASK_DEBUG", "false").lower() == "true"
    app.run(host="127.0.0.1", port=5000, debug=debug)
