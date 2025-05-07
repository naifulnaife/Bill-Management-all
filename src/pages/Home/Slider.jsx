import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';

const Slider = () => {
  return (
//     <div className="w-full bg-amber-200">
//     <Swiper
//       navigation={true}
//       modules={[Navigation]}
//       className="mySwiper"
//     >
//       <SwiperSlide>
// <div className="flex gap-10 items-center px-30">
//   <img
//     className="max-w-60 h-60"
//     src="https://i.ibb.co.com/b5J8Y1xK/nesco-logo-png-seeklogo-382775.png"
//     alt="NESCO"
//   />
//   <div className="ml-4">
//     <h1 className="text-xl font-semibold">NESCO</h1>
//     <p>Reliable power distribution company.</p>
//   </div>
// </div>
// </SwiperSlide>

// <SwiperSlide>
// <div className="flex gap-10 items-center px-30">
//   <img
//     className="max-w-60 h-60"
//     src="https://i.ibb.co.com/sJsp8VB6/unnamed.jpg"
//     alt="Image 2"
//   />
//   <div className="ml-4">
//     <h1 className="text-xl font-semibold">WASA</h1>
//     <p>Clean water supply authority.</p>
//   </div>
// </div>
// </SwiperSlide>

// <SwiperSlide>
// <div className="flex gap-10 items-center px-30">
//   <img
//     className="max-w-60 h-60"
//     src="https://i.ibb.co.com/fdNxKJhW/unnamed.png"
//     alt="Image 3"
//   />
//   <div className="ml-4">
//     <h1 className="text-xl font-semibold">Desco</h1>
//     <p>Efficient energy distribution system.</p>
//   </div>
// </div>
// </SwiperSlide>

// <SwiperSlide>
// <div className="flex gap-10 items-center px-30">
//   <img
//     className="max-w-60 h-60"
//     src="https://i.ibb.co.com/VYsqYQqz/2020-03-13-10-33-f03ab1ae32258b4e01723bd810c85a5b.png"
//     alt="Image 4"
//   />
//   <div className="ml-4">
//     <h1 className="text-xl font-semibold">জালালাবাদ গ্যাস</h1>
//     <p>Serving best gas service in Bangladesh.</p>
//   </div>
// </div>
// </SwiperSlide>

// <SwiperSlide>
// <div className="flex gap-10 items-center px-30">
//   <img
//     className="max-w-60 h-60"
//     src="https://i.ibb.co.com/RkSQ7xvn/titas-gas-transmission-and-distribution-company-ltd-600.png"
//     alt="Titas Gas"
//   />
//   <div className="ml-4">
//     <h1 className="text-xl font-semibold">Titas Gas</h1>
//     <p>Leading gas distributor in Bangladesh.</p>
//   </div>
// </div>
// </SwiperSlide>

// <SwiperSlide>
// <div className="flex gap-10 items-center px-30">
//   <img
//     className="max-w-60 h-60"
//     src="https://i.ibb.co.com/6RsVRzdN/hq720-2.jpg"
//     alt="Image 6"
//   />
//   <div className="ml-4">
//     <h1 className="text-xl font-semibold">Link-3</h1>
//     <p>Providing best internet service.</p>
//   </div>
// </div>
// </SwiperSlide>

// <SwiperSlide>
// <div className="flex gap-10 items-center px-30">
//   <img
//     className="max-w-60 h-60"
//     src="https://i.ibb.co.com/Ndg9dXKH/unnamed-2.webp"
//     alt="DPDC"
//   />
//   <div className="ml-4">
//     <h1 className="text-xl font-semibold">DPDC</h1>
//     <p>Powering Dhaka with innovation.</p>
//   </div>
// </div>
// </SwiperSlide>

// <SwiperSlide>
// <div className="flex gap-10 items-center px-30">
//   <img
//     className="w-60 h-60"
//     src="https://i.ibb.co.com/XrnSG64Y/banglalion.jpg"
//     alt="Banglalion"
//   />
//   <div className="ml-4">
//     <h1 className="text-xl font-semibold">Banglalion</h1>
//     <p>Fast and secure broadband network.</p>
//   </div>
// </div>
// </SwiperSlide>


//     </Swiper>
//   </div>
<div className="w-full bg-amber-200">
  <Swiper navigation={true} modules={[Navigation]} className="mySwiper">
    
    <SwiperSlide>
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 items-center lg:items-center text-center lg:text-left px-4 lg:px-30 py-6">
        <img
          className="h-60 w-60 mx-auto lg:mx-0"
          src="https://i.ibb.co.com/b5J8Y1xK/nesco-logo-png-seeklogo-382775.png"
          alt="NESCO"
        />
        <div>
          <h1 className="text-xl font-semibold">NESCO</h1>
          <p>Reliable power distribution company.</p>
        </div>
      </div>
    </SwiperSlide>

    <SwiperSlide>
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 items-center lg:items-center text-center lg:text-left px-4 lg:px-30 py-6">
        <img
          className="h-60 w-60 mx-auto lg:mx-0"
          src="https://i.ibb.co.com/sJsp8VB6/unnamed.jpg"
          alt="WASA"
        />
        <div>
          <h1 className="text-xl font-semibold">WASA</h1>
          <p>Clean water supply authority.</p>
        </div>
      </div>
    </SwiperSlide>

    <SwiperSlide>
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 items-center lg:items-center text-center lg:text-left px-4 lg:px-30 py-6">
        <img
          className="h-60 w-60 mx-auto lg:mx-0"
          src="https://i.ibb.co.com/fdNxKJhW/unnamed.png"
          alt="Desco"
        />
        <div>
          <h1 className="text-xl font-semibold">Desco</h1>
          <p>Efficient energy distribution system.</p>
        </div>
      </div>
    </SwiperSlide>

    <SwiperSlide>
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 items-center lg:items-center text-center lg:text-left px-4 lg:px-30 py-6">
        <img
          className="h-60 w-60 mx-auto lg:mx-0"
          src="https://i.ibb.co.com/VYsqYQqz/2020-03-13-10-33-f03ab1ae32258b4e01723bd810c85a5b.png"
          alt="Jalalabad Gas"
        />
        <div>
          <h1 className="text-xl font-semibold">জালালাবাদ গ্যাস</h1>
          <p>Serving best gas service in Bangladesh.</p>
        </div>
      </div>
    </SwiperSlide>

    <SwiperSlide>
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 items-center lg:items-center text-center lg:text-left px-4 lg:px-30 py-6">
        <img
          className="h-60 w-60 mx-auto lg:mx-0"
          src="https://i.ibb.co.com/RkSQ7xvn/titas-gas-transmission-and-distribution-company-ltd-600.png"
          alt="Titas Gas"
        />
        <div>
          <h1 className="text-xl font-semibold">Titas Gas</h1>
          <p>Leading gas distributor in Bangladesh.</p>
        </div>
      </div>
    </SwiperSlide>

    <SwiperSlide>
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 items-center lg:items-center text-center lg:text-left px-4 lg:px-30 py-6">
        <img
          className="h-60 w-60 mx-auto lg:mx-0"
          src="https://i.ibb.co.com/6RsVRzdN/hq720-2.jpg"
          alt="Link-3"
        />
        <div>
          <h1 className="text-xl font-semibold">Link-3</h1>
          <p>Providing best internet service.</p>
        </div>
      </div>
    </SwiperSlide>

    <SwiperSlide>
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 items-center lg:items-center text-center lg:text-left px-4 lg:px-30 py-6">
        <img
          className="h-60 w-60 mx-auto lg:mx-0"
          src="https://i.ibb.co.com/Ndg9dXKH/unnamed-2.webp"
          alt="DPDC"
        />
        <div>
          <h1 className="text-xl font-semibold">DPDC</h1>
          <p>Powering Dhaka with innovation.</p>
        </div>
      </div>
    </SwiperSlide>

    <SwiperSlide>
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 items-center lg:items-center text-center lg:text-left px-4 lg:px-30 py-6">
        <img
          className="h-60 w-60 mx-auto lg:mx-0"
          src="https://i.ibb.co.com/XrnSG64Y/banglalion.jpg"
          alt="Banglalion"
        />
        <div>
          <h1 className="text-xl font-semibold">Banglalion</h1>
          <p>Fast and secure broadband network.</p>
        </div>
      </div>
    </SwiperSlide>

  </Swiper>
</div>



  );
};

export default Slider;
