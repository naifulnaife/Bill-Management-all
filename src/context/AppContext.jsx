import { createContext, useContext, useEffect, useState } from "react";


const AppContext = createContext();


export const useAppContext = () => useContext(AppContext);


export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [balance, setBalance] = useState(10000);
  const [paidBills, setPaidBills] = useState([]);

  
  const updateUserInfo = (newData) => {
    setUser((prev) => ({
      ...prev,
      ...newData,
    }));
  };

  
  useEffect(() => {
    if (user) {
      setBalance(10000);
      setPaidBills([]);
    }
  }, [user]);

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

    setBalance((prev) => prev - amount);
    setPaidBills((prev) => [...prev, bill.id]);

    return true;
  };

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
