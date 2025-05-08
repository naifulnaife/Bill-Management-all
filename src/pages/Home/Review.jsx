import React from 'react';
import { FaStar, FaStarHalfAlt } from 'react-icons/fa';

const Review = () => {
  return (
    <div className="bg-white py-8 px-4 md:py-10 md:px-6 lg:py-12 lg:px-8 text-center h-[250px] flex flex-col justify-center">
      <h2 className="text-2xl md:text-3xl font-bold mb-3 md:mb-4">What Our Users Say</h2>

     
      <div className="flex justify-center items-center text-yellow-500 text-3xl md:text-4xl mb-2">
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStarHalfAlt />
      </div>
      <p className="text-xl md:text-2xl font-semibold text-gray-800 mb-2">4.8 / 5.0</p>

      
      <p className="text-sm md:text-base text-blue-800 max-w-md mx-auto">
        Trusted by thousands of users for fast, secure, and hassle-free bill payments across Bangladesh.
      </p>
    </div>
  );
};

export default Review;
