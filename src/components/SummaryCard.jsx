
const SummaryCard = ({ title, amount }) => {
  const isIncome = title === "Income";
  const isExpense = title === "Expense";

  return (
    <div className="p-5 rounded-2xl shadow-lg bg-gradient-to-r from-indigo-500 to-purple-600 text-white transform hover:scale-105 transition duration-300">
      <h2 className="text-lg">{title}</h2>

      <p
        className={`text-2xl font-bold mt-2 ${
          isIncome
            ? "text-green-300"
            : isExpense
            ? "text-red-300"
            : "text-yellow-300"
        }`}
      >
        ₹ {amount}
      </p>
    </div>
  );
};

export default SummaryCard;