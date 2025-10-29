// import React, { useState } from "react";
// import { assets } from "../assets/assets";

// const Navbar = () => {
//   const [menuOpen, setMenuOpen] = useState(false);

//   return (
//     <div className="text-sm text-white w-full">

//       {/* Main navbar */}
//       <nav className="relative h-[70px] flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 bg-white text-gray-900 shadow transition-all">
//         {/* Logo */}

//         <a href="/" className="flex items-center group">
//           <img
//             src={assets.logo}
//             alt="logo"
//             className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-110 drop-shadow-md"/>

//         </a>

//         {/* Desktop links */}
//         <ul className="hidden md:flex items-center space-x-8 md:pl-28">
//           <li>
//             <a href="#">Home</a>
//           </li>
//           <li>
//             <a href="#">Services</a>
//           </li>
//           <li>
//             <a href="#">Portfolio</a>
//           </li>
//           <li>
//             <a href="#">Pricing</a>
//           </li>
//         </ul>

//         {/* Desktop button */}
//         <button className="md:inline hidden bg-white hover:bg-gray-50 border border-gray-300 ml-20 px-9 py-2 rounded-full active:scale-95 transition-all">
//           Get Quote
//         </button>

//         {/* Mobile menu button */}
//         <button
//           aria-label="menu-btn"
//           type="button"
//           className="menu-btn inline-block md:hidden active:scale-90 transition"
//           onClick={() => setMenuOpen(!menuOpen)}
//         >
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             width="30"
//             height="30"
//             viewBox="0 0 30 30"
//           >
//             <path d="M3 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2zm0 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2zm0 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2z" />
//           </svg>
//         </button>

//         {/* Mobile dropdown menu */}
//         <div
//           className={`mobile-menu absolute top-[70px] left-0 w-full bg-white shadow-sm p-6 md:hidden transition-all ${
//             menuOpen ? "" : "hidden"
//           }`}
//         >
//           <ul className="flex flex-col space-y-4 text-lg text-gray-900">
//             <li>
//               <a href="#" className="text-sm">
//                 Home
//               </a>
//             </li>
//             <li>
//               <a href="#" className="text-sm">
//                 Services
//               </a>
//             </li>
//             <li>
//               <a href="#" className="text-sm">
//                 Portfolio
//               </a>
//             </li>
//             <li>
//               <a href="#" className="text-sm">
//                 Pricing
//               </a>
//             </li>
//           </ul>

//           <button
//             type="button"
//             className="bg-white text-gray-600 border border-gray-300 mt-6 text-sm hover:bg-gray-50 active:scale-95 transition-all w-40 h-11 rounded-full"
//           >
//             Get Quote
//           </button>
//         </div>
//       </nav>
//     </div>
//   );
// };

// export default Navbar;

// import React, { useState } from "react";
// import { assets } from "../assets/assets";

// const Navbar = () => {
//   const [menuOpen, setMenuOpen] = useState(false);

//   return (
//     <header className="relative z-50">
//       <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between h-[70px] px-6 md:px-16 lg:px-24 xl:px-32 bg-white text-gray-900 shadow">
//         {/* Logo */}
//         <a href="/" className="flex items-center group">
//           <img
//             src={assets.logo}
//             alt="logo"
//             className="h-10 w-auto object-contain transition-transform duration-300"
//           />
//         </a>

//         {/* Desktop Links */}
//         <ul className="hidden md:flex items-center space-x-8 md:pl-28">
//           <li><a href="#" className="hover:text-orange-500">Home</a></li>
//           <li><a href="#collections"  className="hover:text-orange-500">Products</a></li>
//           <li><a href="#"  className="hover:text-orange-500">About</a></li>
//           <li><a href="#"  className="hover:text-orange-500">Contact</a></li>
//         </ul>

//         {/* Desktop Button */}
//         <button className="hidden md:inline bg-white hover:bg-gray-50 border border-gray-300 ml-20 px-9 py-2 rounded-full active:scale-95 transition-all hover:text-orange-500">
//           Get Quote
//         </button>

//         {/* Mobile Menu Button */}
//         <button
//           aria-label="menu-btn"
//           type="button"
//           className="md:hidden active:scale-90 transition"
//           onClick={() => setMenuOpen(!menuOpen)}
//         >
//           {/* Hamburger Icon */}
//           <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 30 30">
//             <path d="M3 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2zm0 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2zm0 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2z" />
//           </svg>
//         </button>
//       </nav>

//       {/* Mobile Dropdown */}
//       <div
//         className={` fixed  left-0 top-[70px] w-full bg-white shadow-sm p-6 md:hidden transition-all duration-300 ${
//           menuOpen ? "block" : "hidden"
//         }`}
//       >
//         <ul className="flex flex-col space-y-4 text-lg text-gray-900">
//           <li><a href="#" className="hover:text-orange-500">Home</a></li>
//           <li><a href="#collections" className="hover:text-orange-500">Products</a></li>
//           <li><a href="#" className="hover:text-orange-500">About</a></li>
//           <li><a href="#" className="hover:text-orange-500">Contact</a></li>
//         </ul>

//         <button
//           type="button"
//           className="bg-white text-gray-600 border border-gray-300 mt-6 text-sm hover:bg-gray-50 active:scale-95 transition-all w-40 h-11 rounded-full"
//         >
//           Get Quote
//         </button>
//       </div>
//     </header>
//   );
// };

// export default Navbar;

// 3. for smooth transition

import React, { useState, useEffect } from "react";
import { assets } from "../assets/assets";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  
  // Enable smooth scrolling globally
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  return (
    <header className="relative z-50">
      <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between h-[70px] px-6 md:px-16 lg:px-24 xl:px-32 bg-white text-gray-900 shadow">
        {/* Logo */}
        <a href="/" className="flex items-center group">
          <img
            src={assets.v9logo}
            alt="logo"
            className="h-12 w-auto object-contain transition-transform duration-300"
          />
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center space-x-8 md:pl-28">
          <li>
            <a href="/" className="hover:text-orange-500">
              Home
            </a>
          </li>
          <li>
            <a href="#collections" className="hover:text-orange-500">
              Products
            </a>
          </li>
          <li>
            <a href="#about" className="hover:text-orange-500">
              About
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:text-orange-500">
              Contact
            </a>
          </li>
        </ul>

        {/* Desktop Button */}
        {/* <button className="hidden md:inline bg-white hover:bg-gray-50 border border-gray-300 ml-20 px-9 py-2 rounded-full active:scale-95 transition-all hover:text-orange-500">
          Get Quote
        </button> */}

        <div class="flex items-center justify-center md:justify-start gap-4 md:gap-8 ">
          <a
            href="https://api.whatsapp.com/send/?phone=919010242523&text&type=phone_number&app_absent=0"
            target="_blank"
          >
            <button class="hidden md:flex items-center gap-2 bg-white hover:bg-gray-50 border border-gray-300 px-6 py-2 rounded-full shadow-sm active:scale-95 transition-all hover:text-orange-500 cursor-pointer">
              <img src={assets.whatsapp} alt="chat icon" class="h-5" />
              <b>Chat With Us to Order</b>
            </button>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          aria-label="menu-btn"
          type="button"
          className="md:hidden active:scale-90 transition"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {/* Hamburger Icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="30"
            height="30"
            viewBox="0 0 30 30"
          >
            <path d="M3 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2zm0 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2zm0 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2z" />
          </svg>
        </button>
      </nav>

      {/* Mobile Dropdown */}
      <div
        className={`fixed left-0 top-[70px] w-full bg-white shadow-sm p-6 md:hidden transition-all duration-300 ${
          menuOpen ? "block" : "hidden"
        }`}
      >
        <ul className="flex flex-col space-y-4 text-lg text-gray-900">
          <li>
            <a
              href="#"
              className="hover:text-orange-500"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#collections"
              className="hover:text-orange-500"
              onClick={() => setMenuOpen(false)}
            >
              Products
            </a>
          </li>
          <li>
            <a
              href="#about"
              className="hover:text-orange-500"
              onClick={() => setMenuOpen(false)}
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="hover:text-orange-500"
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </a>
          </li>
        </ul>

        {/* <button
          type="button"
          className="bg-white text-gray-600 border border-gray-300 mt-6 text-sm hover:bg-gray-50 active:scale-95 transition-all w-40 h-11 rounded-full"
        >
          Get Quote
        </button> */}
      </div>
    </header>
  );
};

export default Navbar;
