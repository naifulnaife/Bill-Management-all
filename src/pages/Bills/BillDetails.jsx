import { useParams, useNavigate } from "react-router-dom";
import billData from "../../data/bills.json";
import { useAppContext } from "../../context/AppContext";
import { useEffect, useState } from "react";

const BillDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { balance, payBill, paidBills } = useAppContext();

  const [bill, setBill] = useState(null);

  useEffect(() => {
    const found = billData.find((b) => b.id === parseInt(id));
    if (found) {
      setBill(found);
    }
  }, [id]);

  const handlePay = () => {
    if (!bill) return;

    const amount = Number(bill.amount);
    if (isNaN(amount) || amount <= 0) {
      alert("Invalid bill amount");
      return;
    }

    const success = payBill(bill); // ✅ Pass the whole bill object
    if (success) {
      alert("Payment Successful!");
      navigate("/bills");
    } else {
      alert("Payment Failed (Already paid or Insufficient Balance)");
    }
  };

  if (!bill) return <p>Loading bill...</p>;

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
