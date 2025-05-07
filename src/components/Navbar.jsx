import { Link } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { use } from "react";
import { AuthContext } from "../provider/AuthProvider";

const Navbar = () => {
  const { balance } = useAppContext();
  const { user, logOut } = use(AuthContext);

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
    <div className="navbar bg-base-100 shadow-sm flex justify-between items-center px-20">
      <div className="flex items-center gap-2">
        <img
          src="https://i.ibb.co.com/5hvM8KRr/money.png"
          alt="logo"
          className="w-10 h-10"
        />
        <h1 className="text-xl font-bold text-blue-700">
          BillPay
        </h1>
      </div>

      <div className="flex gap-10 items-center">
        <Link to="/">Home</Link>
        <Link to="/bills">Bills</Link>
        <Link to="/profile">My-Profile</Link>
      </div>

      {user ? (
        // Show avatar if logged in
        <div className="dropdown dropdown-end">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost btn-circle avatar"
          >
            <div className="w-10 rounded-full overflow-hidden">
              <img
                alt="User Avatar"
                src={user.photoURL}
              />
            </div>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li className="py-1 rounded text-sm">
              <p>Balance: {isNaN(balance) ? "0" : balance} BDT</p>
            </li>
            <li onClick={handleLogout}>
              <a>Logout</a>
            </li>
          </ul>
        </div>
      ) : (
        // Show login if not logged in
        <Link to="/login" className="btn btn-outline btn-primary">
          Login
        </Link>
      )}
    </div>
  );
};

export default Navbar;
