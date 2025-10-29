// import React from 'react'

// const Hero = () => {
//   return (
//     <div className='flex flex-col items-start justify-center px-10 md:px-16 lg:px-24 xl:px-32 text-black bg-[url("/src/assets/Hero.jpg")] bg-no-repeat bg-cover bg-center min-h-[100vh] h-[120vh]'>

//     </div>
//   )
// }

// export default Hero

import React from "react";
import { assets } from "../assets/assets";

const Hero = () => {
  return (
    <div className="relative z-0 bg-[url('/src/assets/Hero.jpg')] bg-cover bg-center bg-no-repeat min-h-screen flex flex-col justify-center px-6 md:px-16 lg:px-24 text-white pt-[70px]">
      {/* Overlay for better contrast */}
      {/* <div className="absolute inset-0 bg-black bg-opacity-50"></div> */}

      {/* Content */}
      <div className="relative max-w-3xl">
        {/* Badge */}
        <div className="flex items-center gap-2 mb-4 bg-white/20 px-4 py-2 rounded-full w-fit text-sm font-medium backdrop-blur-md">
          <span className="text-white">Premium Quality Since 2010</span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-4">
          Transform Your{" "}
          <span className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-[#e47208] to-[#fdd700] bg-clip-text text-transparent">
            Living Space
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg mb-30 md:mb-6 bg-white/10 p-4 rounded-lg backdrop-blur-md">
          Discover our exquisite collection of premium sofas and furniture.
          Custom-crafted with the finest materials, designed for comfort and
          elegance.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4 mb-10 ">
          <a href="#collections">
            <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-22 md:px-16 py-3 rounded-lg transition-all cursor-pointer">
            Explore Collection  →
          </button>
          </a>

          <div className="flex items-center justify-center md:justify-start md:gap-8">
            <a href="https://api.whatsapp.com/send/?phone=919010242523&text&type=phone_number&app_absent=0">
              <button className="md:hidden flex flex-row bg-white gap-3 text-gray-800 font-semibold px-17 py-3 rounded-lg hover:bg-gray-100 transition-all ">
                <img src={assets.whatsapp} alt="chat icon" class="h-5" />
                <b>Chat With Us to Order</b>
              </button>
            </a>
          </div>
        </div>

        {/* Stats */}
        <div className="flex flex-row  gap-4 sm:gap-10 ">
          <div className="flex items-center gap-3">
            <img src={assets.star} alt="star" className="h-6 w-6" />
            <div>
              <p className="text-1sm  md:text-2xl font-bold">4.9</p>
              <p className="text-sm text-white">Customer Rating</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <img src={assets.team} alt="star" className="h-7 w-7 " />
            <div>
              <p className="text-1sm md:text-2xl font-bold">5K+</p>
              <p className="text-sm text-white">Happy Customers</p>
            </div>
          </div>

          <div className="flex items-center gap-0 ">
            <img src={assets.badge} alt="star" className="h-10 w-10" />
            <div>
              <p className="text-1sm md:text-2xl font-bold">15+</p>
              <p className="text-sm text-white">Years Experience</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
