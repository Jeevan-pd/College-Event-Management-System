import os

from flask import Flask, jsonify
from flask_cors import CORS
from dotenv import load_dotenv

from .routes.auth_routes import auth_bp
from .routes.event_routes import events_bp
from .routes.registration_routes import registrations_bp
from .routes.dashboard_routes import dashboard_bp


def create_app():
    load_dotenv()

    app = Flask(__name__)
    app.config["SECRET_KEY"] = os.getenv("SECRET_KEY", "dev-secret-key")

    frontend_origin = os.getenv("FRONTEND_ORIGIN", "http://localhost:3000")
    CORS(
        app,
        resources={r"/api/*": {"origins": [frontend_origin]}},
        supports_credentials=False,
    )

    @app.get("/api/health")
    def health():
        return jsonify({"ok": True, "message": "Backend running"}), 200

    app.register_blueprint(auth_bp, url_prefix="/api")
    app.register_blueprint(events_bp, url_prefix="/api")
    app.register_blueprint(registrations_bp, url_prefix="/api")
    app.register_blueprint(dashboard_bp, url_prefix="/api")

    @app.errorhandler(404)
    def not_found(_):
        return jsonify({"ok": False, "message": "Route not found"}), 404

    @app.errorhandler(500)
    def internal_error(_):
        return jsonify({"ok": False, "message": "Internal server error"}), 500

    return app

