export default function ExpenseSummary({ expenses }) {
  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <div className="w-full max-w-md bg-green-100 p-4 rounded-xl shadow-md mb-6 text-center">
      <h2 className="text-xl font-bold text-green-700">Total Spent: ₹{total}</h2>
    </div>
  );
}
