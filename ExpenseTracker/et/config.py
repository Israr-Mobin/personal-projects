# Thi file handles all your settings
import os
from dotenv import load_dotenv

# Load environment variable from .env file
load_dotenv()

class Config:
    # Basic Flask config
    SECRET_KEY = os.environ.get("SECRET_KEY") or "dev-fallback-key"
    DEBUG = os.environ.get("DEBUG") == "True"

    # Database config
    SQLALCHEMY_DATABASE_URI = os.environ.get("DATABSE_URL") or \
        "sqlite:///expense_tracker.db"
    SQLALCHEMY_TRACK_MODIFICATIONS = False

    # File upload config
    MAX_CONTENT_LENGTH = 16 * 1024 * 1024 # 16MB max file size

    # Add other config variable as needed
    