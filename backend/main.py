from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional
import datetime

app = FastAPI(title="SaaS Expense Tracker API")

class Transaction(BaseModel):
    id: str
    amount: float
    category: str
    date: str
    description: str
    type: str # 'income' or 'expense'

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
    return transactions_db

@app.get("/summary")
async def get_summary():
    income = sum(t["amount"] for t in transactions_db if t["type"] == "income")
    expenses = sum(t["amount"] for t in transactions_db if t["type"] == "expense")
    return {
        "total_income": income,
        "total_expenses": expenses,
        "balance": income - expenses,
        "savings_rate": round(((income - expenses) / income) * 100, 2) if income > 0 else 0
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8004)
