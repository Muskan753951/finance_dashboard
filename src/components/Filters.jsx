// import { useApp } from "../context/AppContext";

// const Filters = () => {
//   const { transactions, setFilteredData } = useApp();

//   const filterType = (type) => {
//     if (type === "all") return setFilteredData(transactions);

//     const filtered = transactions.filter(t => t.type === type);
//     setFilteredData(filtered);
//   };

//   return (
//     <div className="flex gap-3 mt-4">
//       <button onClick={() => filterType("all")} className="px-3 py-1 bg-gray-200 rounded">All</button>
//       <button onClick={() => filterType("income")} className="px-3 py-1 bg-green-200 rounded">Income</button>
//       <button onClick={() => filterType("expense")} className="px-3 py-1 bg-red-200 rounded">Expense</button>
//     </div>
//   );
// };

// export default Filters;







import { useApp } from "../context/AppContext";

const Filters = () => {
  const { setFilter } = useApp();

  return (
    <div className="flex gap-2 mt-4">
      {["All", "Income", "Expense"].map((f, index) => (
        <button
          key={f}
          onClick={() => setFilter(f)}
          className="px-3 py-1 bg-gray-300 rounded 
                     transition duration-300 
                     hover:scale-105 hover:bg-gray-400 
                     animate-fadeIn"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          {f}
        </button>
      ))}
    </div>
  );
};

export default Filters;