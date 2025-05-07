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
    <div className="max-w-7xl mx-auto p-4 mb-20">
    <div>
      <h2 className="text-4xl font-semibold mb-7 mt-10">Your Bills</h2>
    </div>
  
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
      </select>
    </div>
  
    <div className="grid gap-4">
      {filteredBills.map((bill) => (
        <div
          key={bill.id}
          className="border p-6 md:p-10 rounded-xl shadow flex flex-col md:flex-row justify-between items-start md:items-center bg-white gap-4"
        >
          <div className="flex items-center gap-6 md:gap-4 w-full md:w-auto">
            <img src={bill.icon} alt={bill.bill_type} className="h-16 w-16 md:h-20 md:w-20 object-contain" />
            <div>
              <h4 className="font-semibold text-lg md:text-xl">{bill.organization}</h4>
              <p className="text-sm text-gray-600 capitalize">{bill.bill_type}</p>
              <p className="text-xs text-gray-500">
                Due: {new Date(bill.due_date).toLocaleDateString()}
              </p>
            </div>
          </div>
          <div className="text-left md:text-right w-full md:w-auto">
            <p className="text-lg font-bold">{bill.amount} BDT</p>
            {paidBills.includes(bill.id) ? (
              <div className="text-green-600 font-semibold mt-2">✅ Paid</div>
            ) : (
              <button
                onClick={() => navigate(`/bills/${bill.id}`)}
                className="bg-blue-800 text-white px-4 py-1 rounded mt-2"
              >
                See Details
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
