// import React from "react";
// import Collections from "../components/Collections";
// import Title from "../components/Title";
// import Sofas from "../components/Sofas";
// import { assets, lshape } from "../assets/assets";

// const Lshape = () => {
//   return (
//     <div className="px-4 sm:px-10 mt-6">
//       {/* Breadcrumb */}
//       <Title title='L - Shape Sofa' />

//       {/* Heading */}

//       <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-10 px-6 md:px-10">
//       {lshape.map((item) =>(
//         <Sofas key={item._id} item={item} />
//       ))}
//     </div>

//     </div>
//   );
// };

// export default Lshape;










// 2. added pop


// import React, { useState } from "react";
// import Title from "../components/Title";
// import Sofas from "../components/Sofas";
// import { lshape } from "../assets/assets";
// import { assets } from "../assets/assets";

// const Lshape = () => {
//   const [selectedSofa, setSelectedSofa] = useState(null); // ← ADDED state for popup

//   // CLOSE popup handler
//   const closePopup = () => setSelectedSofa(null);

//   // SEND WhatsApp message
//   const orderOnWhatsApp = (item) => {
//     const model = "L Shape Sofa";
//     const phone = "919848586365"; // ← OWNER PHONE
//     const text = `Hello, I want to order this sofa: ${item.name[0]} - ${model} price: ${item.discountprice}.`;
//     const url = `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(
//       text
//     )}`;
//     window.open(url, "_blank");
//   };

//   return (
//     <div className="px-4 sm:px-10 mt-6 mb-10">
//       <div className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-lg font-medium text-sm text-white text-center bg-gradient-to-r mb-10 border-b-2 border-orange-500">
//         <img
//           src={assets.logo}
//           alt="logo"
//           className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-110"
//         />
//       </div>

//       <Title title="L - Shape Sofa" />

//       {/* Sofa grid */}
//       <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-10 px-6 md:px-10">
//         {lshape.map((item) => (
//           <Sofas key={item._id} item={item} onSelect={setSelectedSofa} /> // ← PASSED handler
//         ))}
//       </div>

//       {/* POPUP MODAL */}
//       {selectedSofa && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
//           <div className="bg-white rounded-lg shadow-lg w-11/12 sm:w-[450px] p-6 relative">
//             {/* CLOSE BUTTON */}
//             <button
//               onClick={closePopup}
//               className="absolute top-3 right-3 text-gray-400 hover:text-gray-700 cursor-pointer"
//             >
//               ✕
//             </button>

//             {/* Image */}
//             <img
//               src={selectedSofa.image[0]}
//               alt={selectedSofa.name[0]}
//               className="w-full h-52 sm:h-64 object-cover rounded mb-4"
//             />

//             {/* Details */}
//             <h2 className="text-lg font-bold text-gray-800">
//               {selectedSofa.name[0]} - L Shape Sofa
//             </h2>
//             <p className="text-gray-400 line-through text-sm">
//               {selectedSofa.originalprice}
//             </p>
//             <p className="text-xl font-semibold text-gray-900 mb-6">
//               {selectedSofa.discountprice}
//             </p>

//             {/* WhatsApp Button */}
//             <button
//               onClick={() => orderOnWhatsApp(selectedSofa)} // ← SEND image info to WhatsApp
//               className="w-full py-3 bg-green-500 text-white rounded-md hover:bg-green-600 transition-all"
//             >
//               Order on WhatsApp
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Lshape;









// 3. added pagination





import React, { useState } from "react";
import Title from "../components/Title";
import Sofas from "../components/Sofas";
import { lshape, assets } from "../assets/assets";

const ITEMS_PER_PAGE = 24; // ← ADDED: max items per page

const Lshape = () => {
  const [selectedSofa, setSelectedSofa] = useState(null); // popup state
  const [currentPage, setCurrentPage] = useState(1); // ← ADDED: track active page

  // PAGINATION: calculate pages
  const totalPages = Math.ceil(lshape.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentItems = lshape.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const closePopup = () => setSelectedSofa(null);

  const orderOnWhatsApp = (item) => {
    const phone = "919010242523";
    const text = `Hello, I want to order this sofa: ${item.color} - ${item.name[0]} price: ${item.discountprice}.`;
    const url = `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="px-4 sm:px-10 mt-6 mb-10">
      {/* Logo with underline */}
      <div className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-lg font-medium text-sm text-white text-center bg-gradient-to-r mb-10 border-b-2 border-orange-500">
        <img
          src={assets.v9logo}
          alt="logo"
          className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-110"
        />
      </div>

      <Title title="L - Shape Sofa" />

      {/* Sofa grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-10 px-6 md:px-10">
        {currentItems.map((item) => (
          <Sofas key={item._id} item={item} onSelect={setSelectedSofa} />
        ))}
      </div>

      {/* PAGINATION CONTROLS */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center space-x-3 mt-8">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            className={`px-3 py-1 rounded-md ${
              currentPage === 1
                ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                : "bg-orange-500 text-white hover:bg-orange-600"
            }`}
          >
            Prev
          </button>

          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-3 py-1 rounded-md ${
                currentPage === i + 1
                  ? "bg-orange-600 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            className={`px-3 py-1 rounded-md ${
              currentPage === totalPages
                ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                : "bg-orange-500 text-white hover:bg-orange-600"
            }`}
          >
            Next
          </button>
        </div>
      )}

      {/* POPUP MODAL */}
      {selectedSofa && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-lg shadow-lg w-11/12 sm:w-[450px] p-5 relative">
            <button
              onClick={closePopup}
              className="absolute top-5 right-5 flex items-center justify-center w-10 h-10 rounded-full font-bold bg-gray-100/80 text-gray-700 hover:bg-gray-900/80 hover:text-white shadow-md transition-all duration-200"
            >
              ✕
            </button>
            <img
              src={selectedSofa.image[0]}
              alt={selectedSofa.name[0]}
              className="w-full h-52 sm:h-64 object-cover rounded mb-4 border"
            />
            <h2 className="text-lg font-bold text-gray-800">
             {selectedSofa.color} - {selectedSofa.name[0]}
            </h2>
            <p className="text-gray-400 line-through text-sm">
              {selectedSofa.originalprice}
            </p>
            <p className="text-xl font-semibold text-gray-900 mb-6">
              {selectedSofa.discountprice}
            </p>
            <button
              onClick={() => orderOnWhatsApp(selectedSofa)}
              className="w-full py-3 bg-green-500 text-white rounded-md hover:bg-green-600 transition-all"
            >
              Order on WhatsApp
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Lshape;