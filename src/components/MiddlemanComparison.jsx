// import React from "react";
// import { assets } from "../assets/assets";
// // Import your icons here
// // Example: import { FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

// const MiddlemanComparison = () => {
//   return (
//     <div className="px-4 sm:px-10 py-10">
//       {/* Heading */}
//       <div className="text-center mb-10">
//         <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
//           Connect <span className="text-orange-500">Directly</span> With Your{" "}
//           <span className="text-orange-500">Sofa Manufacturer</span>
//         </h2>
//         <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
//           Why pay extra for middlemen when you can get premium furniture
//           directly from the source?
//         </p>
//       </div>

//       {/* Comparison Cards */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
//         {/* Traditional Way */}
//         <div className="border rounded-xl shadow-sm p-6 bg-red-50">
//           <div className="flex justify-between items-center mb-4">
//             {/* <h3 className="font-bold text-lg text-gray-800">Traditional Way</h3> */}
//             <span className="flex flex-row text-xs font-semibold bg-red-400 text-white px-3 py-1 rounded-full">
//               <img src={assets.cross} alt="" className="h-4 w-4 mr-2"/>    
//               <p>Traditional Way</p>
//             </span>
//           </div>
//           {/* Icons Row */}
//           <div className="flex justify-between items-center text-sm text-gray-600 mb-4">
//             {/* COMMENT: Add Factory Icon here */}
//             <img src={assets.factory} alt="factory"  className="h-5 w-5"/>
//             <span>Factory</span>
//             <span className="text-red-400 font-semibold">+40-60%</span>
//             {/* COMMENT: Add Retailer Icon here */}
//             <img src={assets.store} alt="store"  className="h-5 w-5"/>
//             <span>Retailer</span>
//             <span className="text-red-400 font-semibold">+30%</span>
//             {/* COMMENT: Add User Icon here */}
//             <img src={assets.user} alt="user"  className="h-5 w-5"/>
//             <span>You</span>
//           </div>
//           <ul className="text-gray-700 text-sm space-y-2">
//             <li>• Higher prices (70-90% markup)</li>
//             <li>• Limited customization options</li>
//             <li>• Longer delivery times</li>
//             <li>• No direct communication with maker</li>
//           </ul>
//         </div>

//         {/* V9 Direct Way */}
//         <div className="border rounded-xl shadow-sm p-6 bg-green-50">
//           <div className="flex justify-between items-center mb-4">
//             {/* <h3 className="font-bold text-lg text-gray-800">V9 Factory</h3> */}
//             <span className=" flex flex-row text-xs font-semibold bg-green-500/80 text-white px-3 py-1 rounded-full">
//               <img src={assets.check} alt="check" className="h-4 w-4 mr-2" />
//               <p>V9 Direct Way</p>
//             </span>
//           </div>
//           <div className="flex justify-between gap-0 items-center text-sm text-gray-600 mb-4">
//             {/* COMMENT: Add Factory Icon here */}
//             <img src={assets.navlogo} alt="v9"  className="h-5 w-5"/>
//             <span>V9 Factory</span> ----------
//             <span className="text-green-500 font-semibold">Direct</span>
//             ----------
//             {/* COMMENT: Add User Icon here */}
//             <img src={assets.user} alt="v9"  className="h-5 w-5"/>
//             <span>Happy You</span>
//           </div>
//           <ul className="text-gray-700 text-sm space-y-2">
//             <li>• Factory prices (Save 40-60%)</li>
//             <li>• Full customization available</li>
//             <li>• Faster direct delivery</li>
//             <li>• Direct communication with craftsmen</li>
//           </ul>
//         </div>
//       </div>

//       {/* Ready to Save Section */}
//       <div className="bg-orange-100 rounded-xl shadow-md p-8 text-center">
//         {/* COMMENT: Change background color here (e.g., bg-blue-100, bg-orange-100) */}
//         <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
//           Ready to Save Big & Get Better Quality?
//         </h3>
//         <p className="text-gray-700 mb-6">
//           Join thousands of smart customers who chose direct manufacturing.
//         </p>

//         <div className="flex flex-col sm:flex-row justify-center gap-6 mb-6">
//           {/* Call Now */}
//           <div className="flex items-center justify-center bg-white rounded-lg px-5 py-3 shadow-sm">
//             {/* COMMENT: Add Phone Icon here */}
//             <span className="text-orange-500 font-semibold text-lg ml-2">
//               +91 9010 24 25 23
//             </span>
//           </div>

//           {/* Visit Factory */}
//           <div className="flex items-center justify-center bg-white rounded-lg px-5 py-3 shadow-sm">
//             {/* COMMENT: Add Map Marker Icon here */}
//             <span className="text-gray-700 text-sm">
//               Pragathi Nagar Lane, Thulasi Nagar, K.P.H.B, Hyderabad 500085
//             </span>
//           </div>
//         </div>

//         {/* Bottom Icons Section */}
//         <div className="flex justify-center items-center gap-6 text-orange-500">
//           {/* COMMENT: Add Customer Icon here */}
//           {/* COMMENT: Add Heart Icon here */}
//           {/* COMMENT: Add Sofa/Factory Icon here */}
//           <p className="text-gray-800 text-sm">
//             Let's build your dream furniture together!
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default MiddlemanComparison;











import React from "react";
import { assets } from "../assets/assets";
// Example for react-icons usage: import { FaPhoneAlt, FaMapMarkerAlt, FaUsers, FaHeart } from "react-icons/fa";

const MiddlemanComparison = () => {
  return (
    <div className="px-4 sm:px-10 py-10">


      {/* Heading */}
      <div className="mt-1 flex flex-col items-center justify-center w-full px-6 md:px-16 lg:px-20 py-12 text-center">
  <h2 className="text-3xl sm:text-4xl md:text-[49px] font-bold text-black tracking-tight">
    Connect{" "}
    <span className="bg-gradient-to-r from-orange-500 to-yellow-400 bg-clip-text text-transparent">
      Directly
    </span>{" "}
    With Your{" "}
    <span className="bg-gradient-to-r from-orange-500 to-yellow-400 bg-clip-text text-transparent">
      Sofa Manufacturer
    </span>
  </h2>
  <p className="mt-4 max-w-2xl text-base sm:text-lg md:text-xl text-gray-600 leading-snug">
    Why pay extra for middlemen when you can get premium furniture directly from the source?
  </p>
</div>



{/* Top Banner Image */}
      <div className="flex items-center justify-center mb-6">
      <div className="flex items-center bg-red-100 border border-red-200 rounded-full px-8 py-4 md:px-20 md:py-4 shadow-sm">
        {/* COMMENT: Add main circular icon image here */}
        <div className="relative flex items-center justify-center bg-red-200 rounded-full h-12 w-12  md:h-20 md:w-20 mr-3">
          {/* COMMENT: Add optional X icon image here (absolute positioned) */}
          <span className="absolute top-1 right-1 bg-red-500 text-white rounded-full text-xs h-3 w-3 md:h-6 md:w-6 flex items-center justify-center">
            <img src={assets.cross} alt="cross" />
          </span>
          <span className="text-red-500 text-3xl md:text-5xl font-bold">⦸</span>
        </div>

        <span className="text-red-600 font-bold text-lg  sm:text-3xl">
          Skip The Middlemen Forever!
        </span>
      </div>
    </div>


      {/* Comparison Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
        {/* Traditional Way */}
        <div className="border rounded-xl shadow-sm p-6 bg-red-50">
          <span className="flex items-center text-xs font-bold bg-red-400 text-white px-3 py-1 rounded-full mb-4 w-fit">
            <img src={assets.cross} alt="" className="h-4 w-4 mr-2" />
            Traditional Way
          </span>
          <div className="flex items-center sm:justify-center text-xs sm:text-sm text-gray-700 font-medium mb-4 sm:mb-4 ">
  {/* Factory */}
  <img src={assets.factory} alt="factory" className="h-5 w-5 sm:h-6 sm:w-6 mr-1" />
  <span className="mr-1 sm:mr-2">Factory</span>
  <span className="text-red-500 font-semibold mr-1 sm:mr-2">+40-60%</span>

  <span className=" sm:mx-2 font-bold text-gray-500">-----</span>

  {/* Retailer */}
  <img src={assets.store} alt="retailer" className="h-5 w-5 sm:h-6 sm:w-6 mr-1" />
  <span className="mr-1 sm:mr-2">Retailer</span>
  <span className="text-red-500 font-semibold mr-1 sm:mr-2">+30%</span>

  <span className=" sm:mx-2 font-bold text-gray-500">-----</span>

  {/* User */}
  <img src={assets.user} alt="user" className="h-5 w-5 sm:h-6 sm:w-6 mr-1" />
  <span className="mr-1 sm:mr-2">You</span>
</div>

          <h4 className="font-bold text-gray-800 mb-2">What You Get:</h4>
          <ul className="text-gray-700 text-sm space-y-2">
            <li>• Higher prices (70-90% markup)</li>
            <li>• Limited customization options</li>
            <li>• Longer delivery times</li>
            <li>• No direct communication with maker</li>
          </ul>
        </div>

        {/* V9 Direct Way */}
        <div className="border rounded-xl shadow-sm p-6 bg-green-50">
          <span className="flex items-center text-xs font-bold bg-green-500 text-white px-3 py-1 rounded-full mb-4 w-fit">
            <img src={assets.check} alt="" className="h-4 w-4 mr-2" />
            V9 Direct Way
          </span>
          <div className="flex flex-wrap items-center justify-center text-sm text-gray-700 font-medium mb-4">
            {/* COMMENT: Add Factory Icon */}
            <img src={assets.navlogo} alt="v9" className="h-6 w-6 mr-1" />
            <span className="mr-2">V9 Factory</span>
            <span className="mx-2 font-bold text-gray-500">-----</span>
            <span className="text-green-500 font-semibold">Direct</span>
            <span className="mx-2 font-bold text-gray-500">-----</span>
            {/* COMMENT: Add User Icon */}
            <img src={assets.user} alt="you" className="h-6 w-6 mr-1" />
            <span>Happy You</span>
          </div>
          <h4 className="font-bold text-gray-800 mb-2">What You Get:</h4>
          <ul className="text-gray-700 text-sm space-y-2">
            <li>• Factory prices (Save 40-60%)</li>
            <li>• Full customization available</li>
            <li>• Faster direct delivery</li>
            <li>• Direct communication with craftsmen</li>
          </ul>
        </div>
      </div>

      {/* Ready to Save Section */}
      
    </div>
  );
};

export default MiddlemanComparison;
