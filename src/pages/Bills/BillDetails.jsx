import { useParams, useNavigate } from "react-router-dom";
import billData from "../../data/bills.json";
import { useAppContext } from "../../context/AppContext";
import { useEffect, useState } from "react";

const BillDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { balance, payBill, paidBills } = useAppContext();

  const [bill, setBill] = useState(null);
  const [loading, setLoading] = useState(true); // loading state

  useEffect(() => {
    setLoading(true); // Start loading
    const timeout = setTimeout(() => {
      const found = billData.find((b) => b.id === parseInt(id));
      if (found) {
        setBill(found);
      }
      setLoading(false); // Done loading
    }, 500); // simulate a fetch delay

    return () => clearTimeout(timeout); // cleanup
  }, [id]);

  const handlePay = () => {
    if (!bill) return;

    const amount = Number(bill.amount);
    if (isNaN(amount) || amount <= 0) {
      alert("Invalid bill amount");
      return;
    }

    const success = payBill(bill);
    if (success) {
      alert("Payment Successful!");
      navigate("/bills");
    } else {
      alert("Payment Failed (Already paid or Insufficient Balance)");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-60">
        <div className="animate-spin rounded-full h-10 w-10 border-t-4 border-blue-500 border-solid"></div>
      </div>
    );
  }

  if (!bill) {
    return <p className="text-center text-red-600">Bill not found.</p>;
  }

  return (
    <div className="max-w-4xl mx-auto mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-6 shadow rounded">
      <div className="flex flex-col items-center">
        <img src={bill.icon} alt={bill.bill_type} className="h-28 w-28 mb-4" />
        <p className="capitalize text-gray-500 mt-2">{bill.bill_type}</p>
      </div>
      <div>
        <h2 className="text-2xl font-semibold">{bill.organization}</h2>
        <p className="text-gray-600 mt-1">Amount: <strong>{bill.amount} BDT</strong></p>
        <p className="text-gray-600 mt-1">Due Date: {new Date(bill["due-date"]).toLocaleDateString()}</p>
        <p className="text-gray-600 mt-1">Your Balance: {balance} BDT</p>
        {paidBills.includes(bill.id) ? (
          <p className="text-green-600 mt-4">✅ Already Paid</p>
        ) : (
          <button
            onClick={handlePay}
            className="mt-4 px-4 py-2 bg-green-600 text-white rounded"
          >
            Pay Bill
          </button>
        )}
      </div>
    </div>
  );
};

export default BillDetails;
