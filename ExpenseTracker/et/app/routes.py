# These define the URLs o you app and what happens when someone visits them
from flask import Blueprint, render_template, request, redirect, url_for, flash
from app.models import db, Expense
from datetime import datetime

# Login libraries
from flask_login import LoginManager, login_user, logout_user, login_required, current_user

# Forms libraries
from flask_wtf import FlaskForm
from wtforms import StringField, SubmitField, SelectField
from wtforms.validators import DataRequired

# Custom made libraries
from app.utils import currency

# Flask app initialization
main_bp = Blueprint("main", __name__)

# Custom made classses
class AddExpenseForm(FlaskForm):
    ''' Form for adding new expenses '''
    expense_name = StringField("Expense Name", validators=[DataRequired()])
    submit = SubmitField("Submit")

class CurrencyForm(FlaskForm):
    currency = SelectField("Currency", choices=[], validators=[DataRequired()])
    submit = SubmitField("Continue")   


# Custom made functions


@main_bp.route("/", methods=["GET", "POST"])
def homepage():
    ''' Render the homepage '''

    # if request.method == "POST":
    # Render the homepage template
    return render_template("index.html")

    # SHOW CURRENCY CHOICE
    # form = CurrencyForm()
    # # Populate currency choices
    # form.currency.choices = currency.currencies()
    # if form.validate_on_submit():
    #     # Store data on a session/database
    #     pass
    # return render_template("expenses/currency_select.html", form=form)


@main_bp.route("/add", methods=["GET", "POST"])
def add():
    ''' Log new expenses via forms '''
    
    expense_name = None
    form = AddExpenseForm()

    if form.validate_on_submit():
        expense_name = form.expense_name.data
        form.expense_name.data = ""
    
    # Render the form for adding new expenses
    return render_template("expenses/add_expense.html", form=form, expense_name=expense_name)


@main_bp.route("/dashboard")
def dashboard():
    ''' Display summaries/charts '''

    # Logic to fetch and prepare data for the dashboard
    return render_template("dashboard.html")


@main_bp.route("/exports")
def exports():
    ''' Generates CSV reports'''
    pass



@main_bp.route("/settings")
def settings():
    ''' User settings page '''
    return render_template("settings.html")

@main_bp.route("/profile")
def profile():
    ''' User profile page '''
    return render_template("profile.html")  

@main_bp.route("/help")
def help():
    ''' Help/FAQ page '''
    return render_template("help.html") 

@main_bp.route("/about")
def about():
    ''' About page '''
    return render_template("about.html")    

@main_bp.route("/contact")
def contact():
    ''' Contact page '''
    return render_template("contact.html")  

@main_bp.route("/logout")
@login_required # Ensure user is logged in to access this route
def logout():
    ''' Log out the current user '''
    logout_user()
    flash("You have been logged out.", "info")
    return redirect(url_for("auth.login"))  # Redirect to login page after logout

@main_bp.route("/test")
def test():
    ''' Test route for development purposes '''
    return "Test route is working!" 
# End of file
