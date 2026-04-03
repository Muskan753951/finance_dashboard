
import { useState } from "react";
import SummaryCard from "../components/SummaryCard";
import TransactionTable from "../components/TransactionTable";
import AddTransaction from "../components/Addtransaction";
import Charts from "../components/Charts";
import { useApp } from "../context/AppContext";

const Dashboard = () => {
  const { transactions, role, setRole } = useApp();
  const [darkMode, setDarkMode] = useState(false);

  const income = transactions
  .filter((t) => t.type?.toLowerCase() === "income")
  .reduce((a, b) => a + Number(b.amount), 0);

const expense = transactions
  .filter((t) => t.type?.toLowerCase() === "expense")
  .reduce((a, b) => a + Number(b.amount), 0);

  return (
    <div
      className={`min-h-screen p-6 transition ${
        darkMode ? "bg-black text-white" : "bg-gray-100 text-black"
      }`}
    >
      {/* Dark Mode */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="mb-4 px-3 py-1 bg-gray-500 text-white rounded"
      >
        Toggle Dark Mode
      </button>

      {/* Role Switch */}
      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="mb-4 ml-4 px-3 py-1 bg-gray-500 text-white rounded"
      >
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        <SummaryCard title="Income" amount={income} />
        <SummaryCard title="Expense" amount={expense} />
        <SummaryCard title="Balance" amount={income - expense} />
      </div>

      {/* Only Admin */}
      {role === "admin" && <AddTransaction />}

      <TransactionTable />
      <Charts />
    </div>
  );
};

export default Dashboard;