import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';

const Slider = () => {
  return (
    <div className="w-full">
      <Swiper
        navigation={true}
        modules={[Navigation]}
        className="mySwiper w-full max-w-full"
      >
        <SwiperSlide>
          <img
            className="w-full max-h-60 object-contain mx-auto"
            src="https://i.ibb.co.com/b5J8Y1xK/nesco-logo-png-seeklogo-382775.png"
            alt="NESCO"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            className="w-full max-h-60 object-contain mx-auto"
            src="https://i.ibb.co.com/sJsp8VB6/unnamed.jpg"
            alt="Image 2"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            className="w-full max-h-60 object-contain mx-auto"
            src="https://i.ibb.co.com/fdNxKJhW/unnamed.png"
            alt="Image 3"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            className="w-full max-h-60 object-contain mx-auto"
            src="https://i.ibb.co.com/BKrTb7Lj/1200x600wa.png"
            alt="Image 4"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            className="w-full max-h-60 object-contain mx-auto"
            src="https://i.ibb.co.com/RkSQ7xvn/titas-gas-transmission-and-distribution-company-ltd-600.png"
            alt="Titas Gas"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            className="w-full max-h-60 object-contain mx-auto"
            src="https://i.ibb.co.com/6RsVRzdN/hq720-2.jpg"
            alt="Image 6"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            className="w-full max-h-60 object-contain mx-auto"
            src="https://i.ibb.co.com/rGMSJ2RT/dpdc-logo.jpg"
            alt="DPDC"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            className="w-full max-h-60 object-contain mx-auto"
            src="https://i.ibb.co.com/XrnSG64Y/banglalion.jpg"
            alt="Banglalion"
          />
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Slider;
