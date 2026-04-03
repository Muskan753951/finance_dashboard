

import { useApp } from "../context/AppContext";

const TransactionTable = () => {
  const { transactions, deleteTransaction, role } = useApp();

  return (
    <table className="w-full mt-6 bg-white text-black rounded-xl overflow-hidden">
      <thead>
        <tr className="bg-gray-200 text-black">
          <th className="p-2">Title</th>
          <th className="p-2">Amount</th>
          <th className="p-2">Type</th>
          {role === "admin" && <th className="p-2">Action</th>}
        </tr>
      </thead>

      <tbody>
        {transactions.map((t) => (
          <tr key={t.id} className="text-center border-t hover:bg-gray-100">
            <td className="p-2">{t.title || t.category}</td>
            <td className="p-2">₹ {t.amount}</td>
            <td className="p-2">{t.type}</td>

            {role === "admin" && (
              <td className="p-2">
                <button
                  onClick={() => deleteTransaction(t.id)}
                  className="text-red-500"
                >
                  Delete
                </button>
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default TransactionTable;