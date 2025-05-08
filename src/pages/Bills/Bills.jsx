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
      setBills(billData);
      setLoading(false);
    }, 100);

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
      <h2 className="text-4xl font-semibold mb-7 mt-10 text-white">Your Bills</h2>
    </div>
  
    {/* Dropdown filter */}
    <div className="mb-6">
      <label htmlFor="billType" className="mr-2 text-white">Filter by Bill Type:</label>


      
      <div className="relative inline-block text-white">
  <select
    id="billType"
    value={filter}
    onChange={handleChange}
    className="border border-white bg-transparent text-white px-4 py-2 pr-10 rounded appearance-none focus:outline-none focus:ring-0 focus:bg-transparent"
    style={{
      backgroundColor: "transparent",
      WebkitAppearance: "none", // for Safari
      MozAppearance: "none",    // for Firefox
    }}
  >
    <option className="text-black bg-white" value="all">All</option>
    <option className="text-black bg-white" value="electricity">Electricity</option>
    <option className="text-black bg-white" value="gas">Gas</option>
    <option className="text-black bg-white" value="internet">Internet</option>
    <option className="text-black bg-white" value="water">Water</option>
  </select>

  {/* Custom dropdown arrow */}
  <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center">
    <svg
      className="w-4 h-4 text-white"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  </div>
</div>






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
