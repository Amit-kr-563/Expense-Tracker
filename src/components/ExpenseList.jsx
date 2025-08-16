export default function ExpenseList({ transactions, deleteTransaction }) {
  return (
    <ul className="mt-4 divide-y">
      {transactions.map((t) => (
        <li
          key={t.id}
          className="flex justify-between items-center py-2 px-2"
        >
          <div>
            <p className="font-medium">{t.title}</p>
            <p
              className={`text-sm ${
                t.type === "income" ? "text-green-600" : "text-red-600"
              }`}
            >
              {t.type === "income" ? "+" : "-"}₹{t.amount}
            </p>
          </div>
          <button
            onClick={() => deleteTransaction(t.id)}
            className="text-red-500 hover:underline"
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}
