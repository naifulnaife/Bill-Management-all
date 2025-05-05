import { createContext, useContext, useEffect, useState } from "react";

// Create context
const AppContext = createContext();

// Hook for consuming context
export const useAppContext = () => useContext(AppContext);

// Provider component
export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [balance, setBalance] = useState(10000); // Default balance
  const [paidBills, setPaidBills] = useState([]); // Store paid bill IDs

  // Update user info (for profile update)
  const updateUserInfo = (newData) => {
    setUser((prev) => ({
      ...prev,
      ...newData,
    }));
  };

  // Handle paying a bill
  const payBill = (bill) => {
    const amount = Number(bill.amount);

    if (isNaN(amount) || amount <= 0) {
      alert("Invalid bill amount.");
      return false;
    }

    if (paidBills.includes(bill.id)) {
      alert("Bill already paid!");
      return false;
    }

    if (balance < amount) {
      alert("Not enough balance!");
      return false;
    }

    const newBalance = balance - amount;
    setBalance(newBalance);
    setPaidBills((prev) => [...prev, bill.id]);

    return true;
  };

  // Load data from localStorage on initial load
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    const storedBalance = Number(localStorage.getItem("balance"));
    const storedPaidBills = JSON.parse(localStorage.getItem("paidBills"));

    if (storedUser) setUser(storedUser);
    if (!isNaN(storedBalance)) setBalance(storedBalance);
    if (Array.isArray(storedPaidBills)) setPaidBills(storedPaidBills);
  }, []);

  // Save data to localStorage whenever any state changes
  useEffect(() => {
    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("balance", balance.toString());
    localStorage.setItem("paidBills", JSON.stringify(paidBills));
  }, [user, balance, paidBills]);

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        balance,
        setBalance,
        paidBills,
        payBill,
        updateUserInfo,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
