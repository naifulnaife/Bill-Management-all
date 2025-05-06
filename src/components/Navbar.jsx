import { Link } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { use } from "react";
import { AuthContext } from "../provider/AuthProvider";
// import button from "daisyui/components/button";

const Navbar = () => {
  const { balance } = useAppContext();
  const {user,logOut} = use(AuthContext);

  const handleLogout = ()=>{
    //  
    logOut().then(()=>{
        alert("You logged out Successfully");
    }).catch((error) =>{
        console.log(error);
    });
  };

  return (
    <nav className="bg-white shadow p-4 flex justify-between items-center px-20">
      <div className="flex items-center gap-2">
        <img src="https://i.ibb.co.com/5hvM8KRr/money.png" alt="" className="w-10 h-10"/>
      <Link to="/" className="text-xl font-bold text-blue-700">BillPay</Link>
      </div>
      <div className="flex gap-4 items-center">
        <Link to="/bills">Bills</Link>
        <Link to="/profile">My-Profile</Link>
        {/* <Link to="/blog">Blogs</Link> */}
      </div>
      <div>
      <div className="text-sm bg-blue-100 px-2 py-1 rounded"><p>Balance: {isNaN(balance) ? "0" : balance} BDT</p></div>
      {user ? (<button onClick={handleLogout} className="text-blue-500 underline">Logout</button>):(<Link to="/login" className="text-blue-500 underline">Login</Link>)}
      </div>
    </nav>
  );
};

export default Navbar;
