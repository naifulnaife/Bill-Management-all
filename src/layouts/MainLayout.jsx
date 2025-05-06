import { Outlet, useNavigation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const MainLayout = () => {

  const {state} = useNavigation();

  return (
    <div className="min-h-screen flex flex-col bg-gray-200">
      <Navbar />
      
      <main className="flex-grow p-4">
        {state=="loading"? <div className="min-h-screen flex justify-center items-center"><span className="loading loading-bars loading-xl"></span></div> : <Outlet />}
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
