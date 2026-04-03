
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import { useApp } from "../context/AppContext";

const Charts = () => {
  const { transactions } = useApp();

  // 🔥 IMPORTANT FIX (case-insensitive)
  const income = transactions
    .filter((t) => t.type.toLowerCase() === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter((t) => t.type.toLowerCase() === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const data = [
    { name: "Income", value: income },
    { name: "Expense", value: expense },
  ];

  // 👉 agar dono 0 hain to chart mat dikhao
  if (income === 0 && expense === 0) {
    return (
      <p className="text-center mt-6 text-gray-500">
        No data to display chart
      </p>
    );
  }

  return (
    <div className="mt-6 flex justify-center animate-scaleUp">
      <PieChart width={350} height={350}>
        <Pie
          data={data}
          dataKey="value"
          outerRadius={120}
          label
        >
          <Cell fill="#22c55e" />
          <Cell fill="#ef4444" />
        </Pie>
 <Tooltip contentStyle={{ backgroundColor: "#fff", color: "#000" }} />
        <Legend wrapperStyle={{ color: "#000" }} />
      </PieChart>
    </div>
  );
};

export default Charts;