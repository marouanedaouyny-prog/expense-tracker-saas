from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from typing import List, Optional, Literal
import datetime

app = FastAPI(title="SaaS Expense Tracker API")

class Transaction(BaseModel):
    id: str
    amount: float = Field(..., gt=0, description="Transaction amount must be positive")
    category: str = Field(..., min_length=1, max_length=50)
    date: str = Field(..., pattern=r'^\d{4}-\d{2}-\d{2}$', description="Date must be in YYYY-MM-DD format")
    description: str = Field(..., min_length=1, max_length=200)
    type: Literal['income', 'expense']

class Summary(BaseModel):
    total_income: float
    total_expenses: float
    balance: float

# Mock Database
transactions_db = [
    {"id": "t1", "amount": 2500.00, "category": "Consulting", "date": "2024-03-01", "description": "Client Project Payment", "type": "income"},
    {"id": "t2", "amount": 120.50, "category": "Software", "date": "2024-03-02", "description": "Adobe Subscription", "type": "expense"},
    {"id": "t3", "amount": 45.00, "category": "Transport", "date": "2024-03-05", "description": "Uber Ride", "type": "expense"},
    {"id": "t4", "amount": 3200.00, "category": "Upwork", "date": "2024-03-10", "description": "Project Milestone", "type": "income"},
    {"id": "t5", "amount": 210.00, "category": "Cloud", "date": "2024-03-12", "description": "AWS Hosting", "type": "expense"},
]

@app.get("/transactions", response_model=List[Transaction])
async def get_transactions():
    """Get all transactions from the database."""
    try:
        return transactions_db
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to retrieve transactions: {str(e)}")

@app.get("/summary")
async def get_summary():
    """Get financial summary including income, expenses, and balance."""
    try:
        income = sum(t["amount"] for t in transactions_db if t["type"] == "income")
        expenses = sum(t["amount"] for t in transactions_db if t["type"] == "expense")
        return {
            "total_income": income,
            "total_expenses": expenses,
            "balance": income - expenses,
            "savings_rate": round(((income - expenses) / income) * 100, 2) if income > 0 else 0
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to calculate summary: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8004)
