import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import BannerFront from './BannerFront';
import { Link } from 'react-router-dom';

const BannerSlider = () => {
  return (

<div className="w-full">
  <Swiper navigation={true} modules={[Navigation]} className="mySwiper">
    
    <SwiperSlide>
        <BannerFront></BannerFront>
       </SwiperSlide>


    <SwiperSlide>
   
<div className="bg-gradient-to-r from-[#0f4c81] to-[#00bcd4] text-white px-6 py-10 lg:px-30 lg:py-10 lg:h-160">
  <div className="flex items-center lg:flex-row justify-center gap-5">


  <div className="w-40 h-40 lg:w-150 lg:h-110">
        <img
          className="w-full h-full object-cover  rounded-xl"
          src="https://i.ibb.co.com/hxx8JFPH/wire-transfer-young-man-using-his-smartphone-laptop-banking-transaction-some-payments.jpg"
          alt="Bill Paid"
        />
      </div>




   
    <div className="w-40 h-40 lg:w-150 lg:h-110">
        <img
          className="w-full h-full object-cover  rounded-xl"
          src="https://i.ibb.co.com/3Y5qPKc5/payment-goods-by-credit-card-via-smartphone.jpg"
          alt="Bill Paid"
        />
      </div>

    

  </div>
  <p className='text-center py-2 lg:py-2 lg:text-xl my-15 lg:my-1 font-bold'>We are working in this industry for last 10 years with dignity. <br />Ensure to collaborate with all popular payment gateways to give a smooth, better and user friendly experience.  </p>
  <div className='text-center'>
  <Link to="/bills">
          <button className="btn mt-1 text-lg md:text-xl text-blue-800 rounded-xl px-6 py-2 bg-white hover:bg-gray-200 lg:mb-20">
            Pay-Bill
          </button>
        </Link>
  </div>
</div>
     </SwiperSlide>
        
    <SwiperSlide>
    <div className="bg-gradient-to-r from-[#0f4c81] to-[#00bcd4] text-white px-6 py-5 lg:px-30 lg:py-10 lg:h-160">
  <div className="flex flex-col-reverse items-center lg:flex-row justify-between gap-10">


  <div className="flex flex-wrap justify-center gap-5">
      <div className="w-40 h-40 lg:w-60 lg:h-60">
        <img
          className="w-full h-full object-cover rounded-full"
          src="https://i.ibb.co.com/XZW0YJ7K/invoice-bill-paid-payment-financial-account-concept.jpg"
          alt="Bill Paid"
        />
      </div>
      <div className="w-40 h-40 lg:w-60 lg:h-60">
        <img
          className="w-full h-full object-cover rounded-full"
          src="https://i.ibb.co.com/RGfW2QcP/3d-render-hand-holding-transaction-receipt-bill.jpg"
          alt="Receipt"
        />
      </div>
    </div>




    
    <div className="max-w-xl md:text-center lg:text-left">
      <div className="space-y-2">
        <ul className="list-disc pl-5 lg:text-2xl space-y-2 mt-20 text-left">
          <li><h1>Instant bill payment with minimal VAT</h1></li>
          <li><h1>Provide money receipt instantly for clearance</h1></li>
          <li><h1>Update current money after every payment</h1></li>
          <li><h1>Categorize bill type for fast searching</h1></li>
          <li><h1>Reliable payment gateways for smooth payment</h1></li>
          <li><h1>24/7 customer service</h1></li>
        </ul>
        <div className='text-center lg:py-7'>
        <Link to="/bills">
          <button className="btn mt-5 text-lg md:text-xl text-blue-800 rounded-xl px-6 py-3 bg-white hover:bg-gray-200 lg:mb-20">
            Pay-Bill
          </button>
        </Link>
        </div>
      </div>
    </div>

    
    



  </div>
</div>
    </SwiperSlide>

   

  </Swiper>
</div>



  );
};

export default BannerSlider;
