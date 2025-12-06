import matplotlib.pyplot as plt
import pandas as pd
from io import BytesIO
import base64

def generate_expense_chart(expenses_data, chart_type="bar"):
    """Generate expense visualization chart"""
    df = pd.DataFrame(expenses_data)

    # Group by category and sum amounts
    category_totals = df.groupby("category")["amount"].sum()

    plt.figure(figsize=(10, 6))

    if chart_type == "pie":
        plt.pie(category_totals.values, labels=category_totals.index, autopct="%1.1f%%")

        plt.azis("equal") # Equal aspect ensures pie is circular
    else:
        category_totals.plot(kind="bar")
        plt.xlabel("Categories")
        plt.ylabel("Amount Spent")
        plt.title("Expenses by Category")
        plt.tight_layout()

    # Save plot to a bytes buffer
    buffer = BytesIO()
    plt.savefig(buffer, format="png")
    buffer.seek(0)

    # Encode the image for HTML display
    image_base64 = base64.b64encode(buffer.getvalue()).decode("utf-8")
    plt.close()

    return f"data:image/png;base64,{image_base64}"