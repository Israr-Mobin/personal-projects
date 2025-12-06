# Authentication of user
from flask import Blueprint, render_template, redirect, url_for, request, flash
from werkzeug.security import generate_password_hash, check_password_hash
from app.models import db, User
from flask_login import login_user, logout_user, login_required

# Create a Blueprint for authentication routes
auth_bp = Blueprint("auth", __name__)

@auth_bp.route("/login", methods=["GET", "POST"])
def login():
    """login a user"""
    if request.method == "POST":
        # Check login credentials (needs to be implemeted)
        return redirect(url_for("main.index"))

    return render_template("login.html")

@auth_bp.route("/signup", methods=["GET", "POST"])
def signup():
    """User registration"""
    if request.method == "POST":
        # Handle user registration (needs implementation)
        return redirect(url_for("main.index"))
    
    return render_template("signup.html")

@auth_bp.route("/logout")
def logout():
    """Logout user"""
    # Handle user logout (needs implementation)
    return redirect(url_for("main.index"))
    