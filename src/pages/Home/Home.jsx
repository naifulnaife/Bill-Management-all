import { Link } from "react-router-dom";
import Slider from "./Slider";

const Home = () => {
    return (
      <div className="m-0 p-0">
      
      <div className="bg-gradient-to-r from-[#0f4c81] to-[#00bcd4] text-white px-45 py-10">

      
        <div className="flex justify-between items-center">
          
          <div>
          <div className="space-y-2">
        <h1 className="text-7xl font-bold text-winterDark">Welcome to BillPay</h1>
        <p className="text-white py-3">Pay your utility bills quickly and securely.</p>
      </div>
              
              <p className="pb-7">Billing and Payment effortless experience for everyone</p>
              <Link to="/bills"><button className="btn text-xl">Pay Bills</button></Link>
          </div>
          <div>
            <img className="w-100 h-100 rounded-full" src="https://i.ibb.co.com/zHHqdDbK/happy-couple-having-fun-while-online-shopping-home-1.jpg" alt="" />
          </div>
        </div>



      </div>
        {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          <img src="https://i.ibb.co.com/r2pz8ZDN/DESCO-logo.webp" alt="DESCO" className="h-16 mx-auto" />
          <img src="https://upload.wikimedia.org/wikipedia/en/7/74/NESCO_logo.png" alt="NESCO" className="h-16 mx-auto" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/f/f4/WASA_Logo_Bangladesh.png" alt="WASA" className="h-16 mx-auto" />
          <img src="https://upload.wikimedia.org/wikipedia/en/b/b4/Banglalion_logo.png" alt="Internet" className="h-16 mx-auto" />
        // </div> */}<Slider></Slider>
      
      
      </div>
      
    );
  };
  
  export default Home;
  