export default function BalanceCard({ expenses }) {
  const total = expenses.reduce((acc, exp) => acc + parseFloat(exp.amount), 0);

  return (
    <div className="bg-white shadow-md rounded-xl p-4 text-center">
      <h2 className="text-xl font-semibold">Total Balance</h2>
      <p className="text-2xl font-bold text-green-600">₹{total.toFixed(2)}</p>
    </div>
  );
}
