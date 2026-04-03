
import { useState } from "react";
import { useApp } from "../context/AppContext";

const AddTransaction = () => {
  const { addTransaction } = useApp();

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("Income");

  const handleAdd = () => {
    if (!title || !amount) return;

    addTransaction({
      title,
      amount: Number(amount),
      type,
    });

    setTitle("");
    setAmount("");
  };

  return (
   <div className="mt-6 flex gap-3 bg-white p-4 rounded-xl shadow ">
  <input
    type="text"
    placeholder="Title"
    value={title}
    onChange={(e) => setTitle(e.target.value)}
    className="w-full rounded border border-gray-300 bg-white p-2 text-gray-900 placeholder-gray-500 outline-none focus:border-indigo-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
  />

  <input
    type="text"
    placeholder="Amount"
    value={amount}
    onChange={(e) => setAmount(e.target.value)}
    className="w-full rounded border border-gray-300 bg-white p-2 text-gray-900 placeholder-gray-500 outline-none focus:border-indigo-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
  />

  <select
    value={type}
    onChange={(e) => setType(e.target.value)}
    className="rounded border border-gray-300 bg-white p-2 text-gray-900 outline-none focus:border-indigo-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
  >
    <option>Income</option>
    <option>Expense</option>
  </select>

  <button
    onClick={handleAdd}
    className="bg-indigo-600 text-white px-4 rounded hover:bg-indigo-700 transition"
  >
    Add
  </button>
</div>
  );
};

export default AddTransaction;