# Expense Tracker SaaS

A multi-user financial application that tracks income, expenses, and budget goals, featuring detailed categorization and interactive charts.

![Expense Tracker SaaS Demo](./demo.png)

## ✨ Features

- **Financial Dashboard:** Real-time summary of balance, income, and expenses
- **Transaction History:** Detailed list of recent financial activity with categorization
- **Expense Analytics:** Visual breakdown of spending by category using interactive pie charts
- **Financial Insights:** Smart feedback based on spending habits and savings goals
- **Savings Rate Tracking:** Monitor your savings percentage over time
- **FastAPI Backend:** High-performance API with input validation and error handling
- **Modern Frontend:** Built with Next.js 14, Tailwind CSS, TypeScript, and Recharts

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Python 3.9+

### Backend Setup (Python)

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment and activate it:
   ```bash
   python -m venv venv
   # Windows
   venv\Scripts\activate
   # Mac/Linux
   source venv/bin/activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Run the server:
   ```bash
   python main.py
   ```

   The API will be available at `http://localhost:8004`

### Frontend Setup (Next.js)

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📡 API Documentation

### GET /transactions

Retrieve all transactions from the database.

**Response:**
```json
[
  {
    "id": "t1",
    "amount": 2500.00,
    "category": "Consulting",
    "date": "2024-03-01",
    "description": "Client Project Payment",
    "type": "income"
  }
]
```

### GET /summary

Get financial summary including income, expenses, balance, and savings rate.

**Response:**
```json
{
  "total_income": 5700.00,
  "total_expenses": 375.50,
  "balance": 5324.50,
  "savings_rate": 93.41
}
```

**Schema:**
```typescript
{
  total_income: number;      // Total income amount
  total_expenses: number;    // Total expense amount
  balance: number;          // Net balance (income - expenses)
  savings_rate: number;     // Savings rate percentage
}
```

### Example with cURL

```bash
# Get all transactions
curl http://localhost:8004/transactions

# Get financial summary
curl http://localhost:8004/summary
```

## 🛠️ Tech Stack

### Backend
- **FastAPI** - Modern Python web framework
- **Pydantic** - Data validation with Field constraints
- **Uvicorn** - ASGI server

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Modern icon library
- **Recharts** - Data visualization library

## 📁 Project Structure

```
expense-tracker-saas/
├── backend/
│   ├── main.py           # FastAPI application with validation
│   ├── requirements.txt  # Python dependencies
│   └── .env.example      # Environment variables template
├── frontend/
│   ├── app/             # Next.js App Router pages
│   ├── components/      # Reusable React components
│   ├── lib/             # Utility functions and types
│   └── package.json
├── LICENSE
└── README.md
```

## 🔒 Security Notes

- Input validation with Pydantic Field constraints
- Amount must be positive (gt=0)
- Date format validated (YYYY-MM-DD pattern)
- Type must be 'income' or 'expense' (Literal type)
- Proper error handling without exposing internal details
- CORS configured for production environments

## 🎯 Use Cases

- **Freelancers:** Track irregular income and business expenses
- **Small Businesses:** Monitor cash flow and expenses
- **Personal Finance:** Budget tracking and savings goals
- **Remote Workers:** Manage multiple income streams
- **Startups:** Early-stage financial tracking

## 🔄 Future Enhancements

- User authentication and multi-user support
- Database integration (PostgreSQL/MongoDB)
- Budget planning and alerts
- Export to CSV/PDF
- Recurring transaction support
- Bank API integration via Plaid
- Multi-currency support

## 🤝 Contributing

This is a portfolio project. Feel free to fork and customize for your needs.

## 📄 License

MIT License - See [LICENSE](./LICENSE) file for details.
