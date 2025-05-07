import { Link } from "react-router-dom";
import Slider from "./Slider";
import Policies from "../Policies/Policies";
import Support from "../Support/Support";
import Marquee from "../../components/Marquee";




const Home = () => {
  return (
    <div className="m-0 p-0">
      <div className="bg-gradient-to-r from-[#0f4c81] to-[#00bcd4] text-white px-6 py-10 lg:px-30 lg:py-20">
        <div className="flex flex-col-reverse md:flex-col lg:flex-row justify-between items-center gap-8">
          {/* Text Content */}
          <div className="text-center lg:text-left max-w-xl">
            <div className="space-y-2">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-winterDark">
                Welcome to Bill-Pay
              </h1>
              <p className="text-white py-3">
                Pay your utility bills quickly and securely.
              </p>
            </div>

            <p className="pb-7">
              Billing and Payment effortless experience for everyone
            </p>

            <Link to="/bills">
              <button className="btn text-lg md:text-xl text-blue-800 rounded-xl px-6 py-3 bg-white hover:bg-gray-200">
                Pay-Bill
              </button>
            </Link>
          </div>

          {/* Image */}
          <div className="w-64 h-64 lg:w-100 lg:h-100">
            <img
              className="w-full h-full rounded-full"
              src="https://i.ibb.co.com/zHHqdDbK/happy-couple-having-fun-while-online-shopping-home-1.jpg"
              alt="Happy couple"
            />
          </div>
        </div>
      </div>


      <div>
        <Marquee text="🚨 Payment deadline extended! 🔔 New offers available! 💡"></Marquee>
      
    </div> 



 
<div className="grid grid-cols-12 gap-4">


<div className="col-span-12 md:col-span-3 lg:col-span-3 bg-gray-100">
  <Policies />
</div>


<div className="col-span-12 md:col-span-6 lg:col-span-6 flex items-center justify-center">
  <Slider />
</div>


<div className="col-span-12 md:col-span-3 lg:col-span-3 bg-gray-100">
  <Support />
</div>

</div>







    </div>
  );
};

export default Home;
