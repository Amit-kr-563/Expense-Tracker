import { useState, useEffect } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";

export default function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (transaction) => {
    setTransactions([...transactions, { id: Date.now(), ...transaction }]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + Number(t.amount), 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + Number(t.amount), 0);

  const balance = totalIncome - totalExpense;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">💰 Expense Tracker</h1>

      <div className="max-w-2xl mx-auto">
        <ExpenseForm addTransaction={addTransaction} />

        <div className="mt-6 bg-white p-4 rounded-xl shadow">
          <h2 className="text-lg font-semibold text-green-600">
            Total Income: ₹{totalIncome}
          </h2>
          <h2 className="text-lg font-semibold text-red-600">
            Total Expense: ₹{totalExpense}
          </h2>
          <h2 className="text-xl font-bold mt-2">
            Balance: ₹{balance}
          </h2>
        </div>

        <ExpenseList
          transactions={transactions}
          deleteTransaction={deleteTransaction}
        />
      </div>
    </div>
  );
}
