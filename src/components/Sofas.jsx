// import React from 'react'
// import { Link } from 'react-router-dom'
// import { assets } from '../assets/assets'

// const Sofas = ({item}) => {
//   return (
  
//      <Link
//       to={item.link || "#"}
//       onClick={() => window.scrollTo(0, 0)}
//       className="group bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
//     >
//       {/* Image */}
//       <div className="overflow-hidden">
//         <img
//           src={item.image[0]}
//           alt={item.name[0]}
//           loading="lazy"
//           className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300"
//         />
//       </div>

//       {/* Content */}
//       <div className="p-4">
//         <h3 className="text-lg font-medium text-gray-800 group-hover:text-orange-500 transition-colors">
//           {item.name[0]} - L Shape Sofa
//         </h3>
//         <div className="mt-1">
//           <p className="text-gray-400 line-through text-sm">
//             {item.originalprice}
//           </p>
//           <p className="text-lg font-semibold text-gray-900">
//             {item.discountprice}
//           </p>
//         </div>
//       </div>
//     </Link>
//   )
// }

// export default Sofas






import React from "react";
import { Link } from "react-router-dom";

const Sofas = ({ item, onSelect }) => { // ← ADDED onSelect prop
  return (
    <div
      onClick={() => onSelect(item)} // ← ADDED: trigger popup when clicked
      className="group bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 cursor-pointer m-[-10px]"
    >
      {/* Image */}
      <div className="overflow-hidden">
        <img
          src={item.image[0]}
          alt={item.name[0]}
          loading="lazy"
          className="w-full h-30 sm:h-52 object-cover  group-hover:scale-102 transition-transform duration-300" 
          // ↑ CHANGED: Reduced height on mobile (h-44 for mobile, sm:h-52 for bigger)
        />
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-base sm:text-lg font-medium text-gray-800 group-hover:text-orange-500 transition-colors">
         {item.color} - {item.name[0]}
        </h3>
        <div className="mt-1">
          <p className="text-gray-400 line-through text-xs sm:text-sm">
            {item.originalprice}
          </p>
          <p className="text-[14px] sm:text-lg font-semibold text-gray-900">
            {item.discountprice}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Sofas;
