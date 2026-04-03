import { useApp } from "../context/AppContext";

const Insights = () => {
  const { transactions } = useApp();

  const totals = {};

  transactions.forEach(t => {
    if (t.type === "expense") {
      totals[t.category] = (totals[t.category] || 0) + t.amount;
    }
  });

  const highest = Object.entries(totals).sort((a,b)=>b[1]-a[1])[0];

  return (
    <div className="bg-white p-4 rounded-xl shadow mt-6">
      <h2 className="font-bold text-lg">Insights</h2>
      <p>
        Highest Spending: {highest ? highest[0] : "No Data"}
      </p>
    </div>
  );
};

export default Insights;