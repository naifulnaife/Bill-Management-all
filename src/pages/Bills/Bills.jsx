import { useState, useEffect } from "react";
import billData from "../../data/bills.json";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";

const Bills = () => {
  const navigate = useNavigate();
  const { paidBills } = useAppContext();

  const [filter, setFilter] = useState("all");
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleChange = (e) => {
    setFilter(e.target.value);
  };

  useEffect(() => {
    setLoading(true);
    const timeout = setTimeout(() => {
      setBills(billData); // simulate "fetching" JSON
      setLoading(false);
    }, 500); // delay for loader effect

    return () => clearTimeout(timeout);
  }, []);

  const filteredBills =
    filter === "all"
      ? bills
      : bills.filter((bill) => bill.bill_type === filter);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-60">
        <div className="animate-spin rounded-full h-10 w-10 border-t-4 border-blue-500 border-solid"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h2 className="text-2xl font-semibold mb-4">Your Bills</h2>

      {/* Dropdown filter */}
      <div className="mb-6">
        <label htmlFor="billType" className="mr-2">Filter by Bill Type:</label>
        <select
          id="billType"
          value={filter}
          onChange={handleChange}
          className="border px-2 py-1 rounded"
        >
          <option value="all">All</option>
          <option value="electricity">Electricity</option>
          <option value="gas">Gas</option>
          <option value="internet">Internet</option>
          <option value="water">Water</option>
          {/* <option value="credit card bill">Credit Card Bill</option>
          <option value="tuition">Tuition</option> */}
        </select>
      </div>

      <div className="grid gap-4">
        {filteredBills.map((bill) => (
          <div
            key={bill.id}
            className="border p-4 rounded shadow flex justify-between items-center bg-white"
          >
            <div className="flex items-center gap-4">
              <img src={bill.icon} alt={bill.bill_type} className="h-10 w-10" />
              <div>
                <h4 className="font-semibold">{bill.organization}</h4>
                <p className="text-sm text-gray-600 capitalize">{bill.bill_type}</p>
                <p className="text-xs text-gray-500">
                  Due: {new Date(bill.due_date).toLocaleDateString()}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold">{bill.amount} BDT</p>
              {paidBills.includes(bill.id) ? (
                <div className="text-green-600 font-semibold mt-2">✅ Paid</div>
              ) : (
                <button
                  onClick={() => navigate(`/bills/${bill.id}`)}
                  className="bg-blue-500 text-white px-4 py-1 rounded mt-2"
                >
                  Pay
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Bills;
