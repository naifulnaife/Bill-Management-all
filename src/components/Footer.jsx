import { NavLink } from "react-router-dom";
import { FaFacebook, FaYoutube, FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="p-10 bg-base-300 text-base-content lg:py-20">
      {/* Logo Section */}
      <div className="flex gap-2 items-center justify-center py-3">
        <img
          src="https://i.ibb.co.com/5hvM8KRr/money.png"
          alt="logo"
          className="w-10 h-10"
        />
        <h1 className="text-xl font-bold text-blue-700">Bill-Pay</h1>
      </div>

      {/* Navigation Links */}
      <div className="flex flex-1 justify-center gap-10 items-center mb-5">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "text-blue-600 font-bold" : ""
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/bills"
          className={({ isActive }) =>
            isActive ? "text-blue-600 font-bold" : ""
          }
        >
          Bills
        </NavLink>
        <NavLink
          to="/profile"
          className={({ isActive }) =>
            isActive ? "text-blue-600 font-bold" : ""
          }
        >
          My-Profile
        </NavLink>
      </div>

      {/* Social Icons */}
      <div className="flex justify-center gap-6 text-2xl">
        <a
          href="https://www.facebook.com/naiful.naife"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:text-blue-800"
        >
          <FaFacebook />
        </a>
        <a
          href="http://www.youtube.com/@naifulnaife1615"
          target="_blank"
          rel="noopener noreferrer"
          className="text-red-600 hover:text-red-800"
        >
          <FaYoutube />
        </a>
        <a
          href="https://x.com/NNaife75116"
          target="_blank"
          rel="noopener noreferrer"
          className="text-black hover:text-gray-800"
        >
          <FaXTwitter />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
