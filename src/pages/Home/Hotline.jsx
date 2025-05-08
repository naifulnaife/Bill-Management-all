import React from 'react';
import { FaPhoneAlt } from 'react-icons/fa';

const Hotline = () => {
  return (
    <div className="bg-white text-black py-8 px-4 md:py-10 md:px-6 lg:py-12 lg:px-8 text-center lg:h-[250px] flex flex-col justify-center">
      <h2 className="text-2xl md:text-3xl font-bold mb-3 md:mb-4">24/7 Hotline Support</h2>

      <div className="flex justify-center items-center gap-2 md:gap-3 text-xl md:text-2xl font-semibold">
        <FaPhoneAlt className="animate-pulse" />
        <span>+880 1234-567890</span>
      </div>

      <p className="mt-3 md:mt-4 text-base md:text-lg text-blue-800 max-w-md mx-auto">
        Reach out to our support team anytime for help with payments, account issues, or general inquiries.
      </p>
    </div>
  );
};

export default Hotline;
