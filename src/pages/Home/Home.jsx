import { Link } from "react-router-dom";
import Slider from "./Slider";
import Policies from "../Policies/Policies";
import Support from "../Support/Support";
import Marquee from "../../components/Marquee";
import BannerSlider from "./BannerSlider";
import Review from "./Review";
import Hotline from "./Hotline";





const Home = () => {
  return (
    <div className="mb-20">
      
      <BannerSlider></BannerSlider>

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


<div className="grid grid-cols-12 gap-4">
  <div className="col-span-12 lg:col-span-6">
    <Hotline />
  </div>

  <div className="col-span-12 lg:col-span-6">
    <Review />
  </div>
</div>









    </div>
  );
};

export default Home;
