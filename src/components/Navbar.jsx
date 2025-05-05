import { Link } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

const Navbar = () => {
  const { balance } = useAppContext();

  return (
    <nav className="bg-white shadow p-4 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold text-blue-700">BillPay</Link>
      <div className="flex gap-4 items-center">
        <Link to="/bills">Bills</Link>
        <Link to="/profile">My Profile</Link>
        <div className="text-sm bg-blue-100 px-2 py-1 rounded"><p>Balance: {isNaN(balance) ? "0" : balance} BDT</p></div>
        <Link to="/login" className="text-blue-500 underline">Login</Link>
      </div>
    </nav>
  );
};

export default Navbar;
