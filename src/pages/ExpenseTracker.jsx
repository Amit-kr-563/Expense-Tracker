import React, { useState } from "react";
import {
  PieChart, Pie, Cell, Tooltip,
  LineChart, Line, XAxis, YAxis, CartesianGrid, Legend
} from "recharts";
import { jsPDF } from "jspdf";
import Papa from "papaparse";

export default function ExpenseTracker() {
  const [transactions, setTransactions] = useState([]);
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense"); // income / expense
  const [category, setCategory] = useState("Other");

  const addTransaction = () => {
    if (!text || !amount) return;
    const newTx = {
      id: Date.now(),
      text,
      amount: parseFloat(amount),
      type,
      category,
      date: new Date().toLocaleDateString(),
    };
    setTransactions([...transactions, newTx]);
    setText("");
    setAmount("");
  };

  // Calculations
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, cur) => acc + cur.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, cur) => acc + cur.amount, 0);

  const balance = income - expense;

  // Data for Pie Chart (category-wise expenses only)
  const categoryData = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, cur) => {
      acc[cur.category] = (acc[cur.category] || 0) + cur.amount;
      return acc;
    }, {});

  const pieData = Object.keys(categoryData).map((cat) => ({
    name: cat,
    value: categoryData[cat],
  }));

  const COLORS = ["#4CAF50", "#FF5722", "#FFC107", "#2196F3", "#9C27B0"];

  // Line Chart Data (Income vs Expense by date)
  const lineData = transactions.reduce((acc, cur) => {
    let found = acc.find((item) => item.date === cur.date);
    if (!found) {
      found = { date: cur.date, income: 0, expense: 0 };
      acc.push(found);
    }
    if (cur.type === "income") found.income += cur.amount;
    else found.expense += cur.amount;
    return acc;
  }, []);

  // Export to PDF
  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("Expense Tracker Report", 20, 20);

    transactions.forEach((t, i) => {
      doc.text(
        `${i + 1}. ${t.text} | ${t.type} | ${t.category} | ₹${t.amount} | ${t.date}`,
        20,
        30 + i * 10
      );
    });

    doc.text(`\nIncome: ₹${income} | Expense: ₹${expense} | Balance: ₹${balance}`, 20, 40 + transactions.length * 10);
    doc.save("expense_report.pdf");
  };

  // Export to CSV
  const exportCSV = () => {
    const csv = Papa.unparse(transactions);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "expense_report.csv";
    a.click();
  };

  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-3xl font-bold text-center mb-6">💰 Expense Tracker</h1>

      {/* Balance Summary */}
      <div className="grid grid-cols-3 gap-4 text-center mb-6">
        <div className="bg-green-200 p-4 rounded-lg">
          <h2 className="font-bold">Income</h2>
          <p className="text-xl">₹{income}</p>
        </div>
        <div className="bg-red-200 p-4 rounded-lg">
          <h2 className="font-bold">Expense</h2>
          <p className="text-xl">₹{expense}</p>
        </div>
        <div className="bg-blue-200 p-4 rounded-lg">
          <h2 className="font-bold">Balance</h2>
          <p className="text-xl">₹{balance}</p>
        </div>
      </div>

      {/* Add Transaction */}
      <div className="bg-white p-4 shadow-md rounded-lg mb-6">
        <h2 className="text-xl font-semibold mb-2">Add Transaction</h2>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Enter description"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="border p-2 rounded w-1/4"
          />
          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="border p-2 rounded w-1/4"
          />
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="border p-2 rounded"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border p-2 rounded"
          >
            <option>Food</option>
            <option>Transport</option>
            <option>Shopping</option>
            <option>Rent</option>
            <option>Other</option>
          </select>
          <button
            onClick={addTransaction}
            className="bg-indigo-600 text-white px-4 py-2 rounded"
          >
            Add
          </button>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        <div className="bg-white p-4 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold mb-2">Expenses by Category</h2>
          <PieChart width={300} height={300}>
            <Pie
              data={pieData}
              dataKey="value"
              nameKey="name"
              outerRadius={100}
              label
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold mb-2">Income vs Expense Trend</h2>
          <LineChart width={400} height={300} data={lineData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="income" stroke="#4CAF50" />
            <Line type="monotone" dataKey="expense" stroke="#F44336" />
          </LineChart>
        </div>
      </div>

      {/* Transaction List */}
      <div className="bg-white p-4 rounded-lg shadow-md mb-6">
        <h2 className="text-xl font-semibold mb-2">Transaction History</h2>
        <ul>
          {transactions.map((t) => (
            <li key={t.id} className="flex justify-between border-b py-2">
              <span>
                {t.text} ({t.category}) - {t.type}
              </span>
              <span className={t.type === "income" ? "text-green-600" : "text-red-600"}>
                ₹{t.amount}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Export Buttons */}
      <div className="flex gap-4 justify-center">
        <button
          onClick={exportPDF}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Export PDF
        </button>
        <button
          onClick={exportCSV}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Export CSV
        </button>
      </div>
    </div>
  );
}
