import { useParams, useNavigate } from "react-router-dom";
import billData from "../../data/bills.json";
import { useAppContext } from "../../context/AppContext";
import { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify"; // ✅ Toastify import
import "react-toastify/dist/ReactToastify.css"; // ✅ Toastify CSS

const BillDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { payBill, paidBills, balance } = useAppContext(); // Make sure 'balance' is in the context

  const [bill, setBill] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timeout = setTimeout(() => {
      const found = billData.find((b) => b.id === parseInt(id));
      if (found) {
        setBill(found);
      }
      setLoading(false);
    }, 100);

    return () => clearTimeout(timeout);
  }, [id]);

  const handlePay = () => {
    if (!bill) return;

    const amount = Number(bill.amount);
    if (isNaN(amount) || amount <= 0) {
      alert("Invalid bill amount");
      return;
    }

    if (balance < amount) {
      // If balance is insufficient
      toast.error("Insufficient balance to pay this bill", {
        position: "top-right",
        autoClose: 3000,
      });
      return;
    }

    const success = payBill(bill);
    if (success) {
      toast.success("Your payment is successful!", {
        position: "top-right",
        autoClose: 2000,
      });

      setTimeout(() => {
        navigate("/bills");
      }, 2000);
    } else {
      toast.error("Payment failed (Already paid or another issue)", {
        position: "top-right",
        autoClose: 3000,
      });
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
    <div className="max-w-4xl mx-auto lg:mt-20 grid grid-cols-1 lg:mb-20 md:grid-cols-2 gap-6 bg-white p-6 lg:p-10 shadow lg:rounded-xl">
      <div className="relative flex justify-center items-center border rounded-xl p-3 lg:p-15">
        <img
          src={bill.org_icon}
          alt={bill.organization}
          className="lg:h-80 w-auto object-contain"
        />
        <img
          src={bill.icon}
          alt={bill.bill_type}
          className="h-12 w-12 absolute bottom-2 right-2 bg-white rounded p-1 shadow"
        />
      </div>

      <div className="flex flex-col justify-center">
        <h2 className="text-xl lg:text-4xl lg:pb-2 font-bold">
          {bill.organization}
        </h2>
        <p className="italic text-gray-500 lg:text-xl lg:pb-5">
          {bill.bill_type.charAt(0).toUpperCase() + bill.bill_type.slice(1)} Bill
        </p>

        <p className="mt-2 text-gray-800 lg:text-2xl">
          <strong>Amount:</strong> {bill.amount} BDT
        </p>
        <p className="text-gray-800 lg:text-xl lg:pb-4">
          <strong>Due Date:</strong>{" "}
          {new Date(bill["due_date"]).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "long",
            year: "numeric",
          })}
        </p>

        {paidBills.includes(bill.id) ? (
          <p className="text-green-600 font-medium mt-4">✅ Already Paid</p>
        ) : (
          <button
            onClick={handlePay}
            className="mt-4 bg-blue-800 hover:bg-blue-600 text-white px-6 py-2 rounded shadow lg:w-80"
          >
            Pay Bill
          </button>
        )}
      </div>
      <ToastContainer />
    </div>
  );
};

export default BillDetails;
