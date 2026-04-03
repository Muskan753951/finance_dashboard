
import { createContext, useContext, useState, useEffect } from "react";
import { transactionsData } from "../data/MockData";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // 🔥 Load from localStorage OR fallback to mockData
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : transactionsData;
  });

  const [role, setRole] = useState("viewer");

  // 🔥 Save to localStorage on change
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (data) => {
    setTransactions([
      ...transactions,
      { ...data, id: Date.now() },
    ]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
        transactions,
        addTransaction,
        deleteTransaction,
        role,
        setRole,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);