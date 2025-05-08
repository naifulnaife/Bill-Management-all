import { Outlet, useNavigation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ToastContainer } from "react-toastify";

const MainLayout = () => {

  const {state} = useNavigation();

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-r from-[#0f4c81] to-[#00bcd4]">
      <Navbar />
      
      <main className="flex-grow">
        {state=="loading"? <div className="min-h-screen flex justify-center items-center"><span className="loading loading-bars loading-xl"></span></div> : <Outlet />}
      </main>
      <Footer />
      <ToastContainer />
      
    </div>
  );
};

export default MainLayout;
