import os
from dotenv import load_dotenv
load_dotenv()


from flask import Flask
from flask_cors import CORS

def _cors_origins():
    origins = [
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:3000",
    ]
    frontend_url  = os.environ.get("frontend_url", "").rstrip("/")
    if frontend_url:
        extras = [frontend_url]
        if frontend_url.startswith("https://www."):
            extras.append("https://" + frontend_url.removeprefix("https://www."))
        elif frontend_url.startswith("https://"):
            extras.append("https://www." + frontend_url.removeprefix("https://"))
        for origin in extras:
            if origin and origin not in origins:
                origins.append(origin)
    return origins

def create_app():
    app = Flask(__name__)
    CORS(app, origins=_cors_origins())

    return app

app = create_app()

if __name__ == "__main__":
    debug_mode = os.environ.get("FLASK_DEBUG", "False").lower() == "true"
    app.run(host='127.0.0.1', port=5000, debug=debug_mode)

