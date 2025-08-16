export default function ExpenseItem({ exp, deleteExpense }) {
  return (
    <li className="flex justify-between items-center p-3 border rounded-md bg-gray-50">
      <div>
        <p className="font-semibold">{exp.title} - ₹{exp.amount}</p>
        <p className="text-sm text-gray-600">
          {exp.category} | {exp.date}
        </p>
      </div>
      <button
        onClick={() => deleteExpense(exp.id)}
        className="text-red-600 font-bold"
      >
        ✖
      </button>
    </li>
  );
}
