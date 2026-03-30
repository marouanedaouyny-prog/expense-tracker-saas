"use client";

import { useState, useEffect } from "react";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie 
} from "recharts";
import { Wallet, ArrowUpCircle, ArrowDownCircle, Plus, Filter, Download, Activity, DollarSign } from "lucide-react";

export default function ExpenseTrackerDashboard() {
  const [summary, setSummary] = useState({ total_income: 0, total_expenses: 0, balance: 0, savings_rate: 0 });
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [transactionsRes, summaryRes] = await Promise.all([
          fetch("http://localhost:8004/transactions"),
          fetch("http://localhost:8004/summary")
        ]);
        const transactionsData = await transactionsRes.json();
        const summaryData = await summaryRes.json();
        setTransactions(transactionsData);
        setSummary(summaryData);
        setLoading(false);
      } catch (err) {
        console.error("Failed to fetch expense data", err);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  // Calculate category distribution from transactions
  const expenseTransactions = transactions.filter(t => t.type === 'expense');
  const categories = Array.from(new Set(expenseTransactions.map(t => t.category)));
  const categoryData = categories.map(cat => ({
    name: cat,
    value: expenseTransactions.filter(t => t.category === cat).reduce((acc, t) => acc + t.amount, 0)
  }));

  return (
    <main className="min-h-screen bg-[#FDFDFE] py-10 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between border-b pb-8 border-gray-100">
          <div>
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
              <Wallet className="text-indigo-600" />
              FinCommand <span className="text-indigo-600">SaaS</span>
            </h1>
            <p className="text-slate-500 mt-2 font-medium tracking-wide">Intelligent SaaS financial management and expense analytics.</p>
          </div>
          <div className="flex items-center gap-3 mt-4 md:mt-0">
             <button className="bg-slate-100 text-slate-700 px-5 py-2.5 rounded-2xl font-bold flex items-center gap-2 hover:bg-slate-200 transition text-sm">
                <Download size={18}/> Export Data
             </button>
             <button className="bg-indigo-600 text-white px-6 py-2.5 rounded-2xl font-bold flex items-center gap-2 hover:bg-indigo-700 transition shadow-xl shadow-indigo-600/20 text-sm">
                <Plus size={18}/> Add Transaction
             </button>
          </div>
        </header>

        {/* Financial Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <SummaryCard title="Total Balance" value={`$${summary.balance.toLocaleString()}`} icon={<DollarSign size={20}/>} color="bg-indigo-600" textColor="text-white" />
           <SummaryCard title="Monthly Income" value={`$${summary.total_income.toLocaleString()}`} icon={<ArrowUpCircle size={20}/>} color="bg-white" textColor="text-slate-900" />
           <SummaryCard title="Monthly Expenses" value={`$${summary.total_expenses.toLocaleString()}`} icon={<ArrowDownCircle size={20}/>} color="bg-white" textColor="text-slate-900" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
           {/* Transactions Table */}
           <div className="lg:col-span-2 space-y-6">
              <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-slate-200/40 border border-gray-50 overflow-hidden">
                 <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2"><Activity className="text-indigo-600" size={20}/> Recent Activity</h3>
                    <button className="text-indigo-600 font-bold text-sm flex items-center gap-1 hover:underline"><Filter size={16}/> Filter</button>
                 </div>
                 <div className="overflow-x-auto">
                    <table className="w-full text-left">
                       <thead className="text-xs text-slate-400 font-bold uppercase tracking-widest border-b">
                          <tr>
                             <th className="pb-4">Description</th>
                             <th className="pb-4">Category</th>
                             <th className="pb-4 text-right">Amount</th>
                          </tr>
                       </thead>
                       <tbody className="divide-y divide-gray-50">
                          {transactions.map(t => (
                            <tr key={t.id} className="hover:bg-slate-50 transition">
                               <td className="py-5 font-bold text-slate-800">
                                  {t.description}
                                  <span className="block text-xs text-slate-400 font-medium mt-0.5">{t.date}</span>
                               </td>
                               <td className="py-5">
                                  <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">{t.category}</span>
                               </td>
                               <td className={`py-5 text-right font-extrabold ${t.type === 'income' ? 'text-green-600' : 'text-slate-900'}`}>
                                  {t.type === 'income' ? '+' : '-'}${t.amount.toLocaleString()}
                               </td>
                            </tr>
                          ))}
                       </tbody>
                    </table>
                 </div>
              </div>
           </div>

           {/* Visualization Column */}
           <div className="space-y-10">
              <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-slate-200/40 border border-gray-50">
                 <h3 className="text-xl font-bold text-slate-900 mb-8">Expenses by Category</h3>
                 <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                       <PieChart>
                          <Pie
                             data={categoryData}
                             innerRadius={60}
                             outerRadius={80}
                             paddingAngle={5}
                             dataKey="value"
                          >
                             {categoryData.map((entry, index) => (
                               <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                             ))}
                          </Pie>
                          <Tooltip />
                       </PieChart>
                    </ResponsiveContainer>
                 </div>
                 <div className="mt-4 space-y-3">
                    {categoryData.map((c, i) => (
                       <div key={i} className="flex justify-between items-center text-sm font-medium">
                          <div className="flex items-center gap-2">
                             <div className="w-2 h-2 rounded-full" style={{backgroundColor: COLORS[i]}}></div>
                             <span className="text-slate-500">{c.name}</span>
                          </div>
                          <span className="text-slate-900 font-bold">${c.value.toLocaleString()}</span>
                       </div>
                    ))}
                 </div>
              </div>

              <div className="bg-indigo-600 p-8 rounded-[2rem] text-white shadow-2xl shadow-indigo-600/30">
                 <h4 className="font-bold text-xl mb-3 flex items-center gap-2">Financial Insight</h4>
                 <p className="text-sm opacity-80 leading-relaxed font-medium">
                   Your expenses are 15% lower than last month. You're on track to save an extra $1,200 this quarter by reducing "Software" category sprawl.
                 </p>
              </div>
           </div>
        </div>
      </div>
    </main>
  );
}

function SummaryCard({ title, value, icon, color, textColor }: any) {
  return (
    <div className={`${color} ${textColor} p-8 rounded-[2rem] shadow-xl shadow-slate-200/40 border border-gray-50 flex items-center justify-between group overflow-hidden relative transition hover:scale-[1.02] duration-300`}>
       <div className="relative z-10">
          <h4 className="text-sm font-bold uppercase tracking-widest opacity-60 mb-2">{title}</h4>
          <p className="text-4xl font-extrabold tracking-tight">{value}</p>
       </div>
       <div className={`p-4 rounded-3xl ${color === 'bg-white' ? 'bg-slate-100 text-indigo-600' : 'bg-white/10 text-white'} relative z-10`}>
          {icon}
       </div>
       <div className="absolute right-[-20px] bottom-[-20px] opacity-10 rotate-12 transition group-hover:scale-125 duration-700">
          {icon}
       </div>
    </div>
  );
}
