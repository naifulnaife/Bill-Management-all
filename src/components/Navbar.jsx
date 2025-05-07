import { Link } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { useContext } from "react";
import { AuthContext } from "../provider/AuthProvider";

const Navbar = () => {
  const { balance } = useAppContext();
  const { user, logOut } = useContext(AuthContext);

  const handleLogout = () => {
    logOut()
      .then(() => {
        alert("You logged out Successfully");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="navbar bg-base-100 shadow-sm px-4 md:px-10 lg:px-30">
     
      <div className="flex items-center gap-3">
       
        <div className="dropdown lg:hidden">
          <label tabIndex={0} className="btn btn-ghost btn-circle">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </label>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
          >
            <li><Link to="/">Home</Link></li>
            <li><Link to="/bills">Bills</Link></li>
            <li><Link to="/profile">My-Profile</Link></li>
          </ul>
        </div>

       
        <img
          src="https://i.ibb.co.com/5hvM8KRr/money.png"
          alt="logo"
          className="w-10 h-10"
        />
        <h1 className="text-xl font-bold text-blue-700">BillPay</h1>
      </div>

     
      <div className="hidden lg:flex flex-1 justify-center gap-10 items-center">
        <Link to="/">Home</Link>
        <Link to="/bills">Bills</Link>
        <Link to="/profile">My-Profile</Link>
      </div>

     
      <div className="ml-auto">
        {user ? (
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar"
            >
              <div className="w-10 rounded-full overflow-hidden">
                <img alt="User Avatar" src={user.photoURL} />
              </div>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
            >
              <li className="py-1 text-sm">
                <p>Balance: {isNaN(balance) ? "0" : balance} BDT</p>
              </li>
              <li onClick={handleLogout}>
                <a>Logout</a>
              </li>
            </ul>
          </div>
        ) : (
          <Link to="/login" className="btn btn-outline btn-primary">
            Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
