// import React from 'react'
// import { assets } from '../assets/assets'

// const Contact = () => {
//   return (
//     <section className="flex flex-col md:flex-row items-center justify-center md:justify-between px-6 md:px-16 lg:px-24 py-12 gap-10">
//       {/* Image */}
//       <div className="w-full md:w-1/2">
//         <img
//           src={assets.contact}
//           alt="Custom Sofa Options"
//           className="w-full h-auto rounded-lg object-cover shadow"
//         />
//       </div>

//       {/* Text Content */}
//       <div className="w-full md:w-1/2 text-center md:text-left">
//         <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
//           Full customisation
//         </h2>

//         <div className="space-y-6 text-gray-700 text-base sm:text-lg">
//           <div>
//             <h3 className="font-bold text-gray-900">10,000+ colors and fabric</h3>
//             <p>Decide from</p>
//           </div>

//           <div>
//             <h3 className="font-bold text-gray-900">Choose any design</h3>
//             <p>You can select any Sofa style, even if it's not in our catalog!</p>
//           </div>

//           <div>
//             <h3 className="font-bold text-gray-900">Custom size</h3>
//             <p>Measurements that fit perfectly at your home</p>
//           </div>
//         </div>

//         {/* WhatsApp Button */}
//         <a
//           href="https://api.whatsapp.com/send/?phone=919010242523&text&type=phone_number&app_absent=0"
//           target="_blank"
//           rel="noopener noreferrer"
//           className="inline-flex items-center gap-2 mt-8 px-5 py-3 border-2 border-green-500 text-green-500 font-medium rounded-lg hover:bg-green-500 hover:text-white transition-all duration-300"
//         >

//           Chat on Whatsapp
//         </a>
//       </div>
//     </section>
//   )
// }

// export default Contact























//2---> with border

// import React from "react";
// import { assets } from "../assets/assets";

// const Contact = () => {
//   return (
//     <>
//     <div id="contact"></div>
//       <div className="mt-10 flex flex-col items-center justify-center w-full px-6 md:px-16 lg:px-20 py-12 text-center">
//         <h2 className="text-3xl sm:text-4xl md:text-[49px] font-bold text-black tracking-tight">
//           Get Your{" "}
//           <span className="bg-gradient-to-r from-orange-500 to-yellow-400 bg-clip-text text-transparent">
//             Custom Quote
//           </span>
//         </h2>
//         <p className="mt-4 max-w-2xl text-base sm:text-lg md:text-xl text-gray-600 leading-snug">
//           Tell us about your dream furniture and we'll provide you with a
//           personalized quotation
//         </p>
//       </div>

//       <div className="flex flex-col md:flex-row items-center justify-center md:justify-between px-4  sm:px-6 md:px-16 lg:px-24 py-10 sm:py-12 gap-10 ">
//         {/* Image */}
//         <div className="w-full md:w-1/2">
//           <img
//             src={assets.contact}
//             alt="Custom Sofa Options"
//             className="w-full h-auto rounded-lg object-cover shadow"
//           />
//         </div>

//         {/* Text Content */}
//         <div className="w-full md:w-1/2 text-center md:text-left">
//           <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-gray-900 mb-4 sm:mb-6 leading-snug sm:leading-tight">
//             Full customisation
//           </h2>

//           <div className="space-y-5 sm:space-y-6 text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed">
//             <div className="border-b border-gray-100 pb-4">
//               <h3 className="font-bold text-gray-900 text-base sm:text-lg">
//                 10,000+ colors and fabric
//               </h3>
//               <p className="mt-1 text-gray-600">
//                 Choose from a wide range of premium options.
//               </p>
//             </div>

//             <div className="border-b border-gray-100 pb-4">
//               <h3 className="font-bold text-gray-900 text-base sm:text-lg">
//                 Choose any design
//               </h3>
//               <p className="mt-1 text-gray-600">
//                 Select any sofa style - even if it's not in our catalog!
//               </p>
//             </div>

//             <div>
//               <h3 className="font-bold text-gray-900 text-base sm:text-lg">
//                 Custom size
//               </h3>
//               <p className="mt-1 text-gray-600">
//                 Measurements that fit perfectly at your home.
//               </p>
//             </div>
//           </div>

//           {/* WhatsApp Button */}
//           <a
//             href="https://api.whatsapp.com/send/?phone=919010242523&text&type=phone_number&app_absent=0"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="inline-flex items-center justify-center gap-2 mt-8 px-4 sm:px-5 py-2.5 sm:py-3 border-2 border-green-500 text-green-500 font-medium rounded-lg hover:bg-green-500 hover:text-white transition-all duration-300 w-full sm:w-auto"
//           >
//             Chat on Whatsapp
//           </a>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Contact;






// 3. by adding Get in touch component


import React from "react";
import { assets } from "../assets/assets";
import ContactShowcase from "./ContactShowcase";

const Contact = () => {
  return (
    <>
      <div id="contact"></div>
      <div className="mt-1 flex flex-col items-center justify-center w-full px-6 md:px-16 lg:px-20 py-12 text-center">
        <h2 className="text-3xl sm:text-4xl md:text-[49px] font-bold text-black tracking-tight">
          Get Your{" "}
          <span className="bg-gradient-to-r from-orange-500 to-yellow-400 bg-clip-text text-transparent">
            Custom Quote
          </span>
        </h2>
        <p className="mt-4 max-w-2xl text-base sm:text-lg md:text-xl text-gray-600 leading-snug">
          Tell us about your dream furniture and we'll provide you with a
          personalized quotation
        </p>
      </div>

      {/* Main Container */}
      <div className="flex flex-col md:flex-row items-stretch justify-center md:justify-between px-4 sm:px-6 md:px-16 lg:px-24 py-10 sm:py-12 gap-10">
        {/* Image */}
        <div className="w-full md:w-1/2 h-full flex">
          <img
            src={assets.contact}
            alt="Custom Sofa Options"
            className="w-full h-full rounded-lg object-cover shadow"
          />
        </div>

        {/* Text Content */}
        <div className="w-full md:w-1/2 h-full flex flex-col justify-between text-center md:text-left">
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-gray-900 mb-4 sm:mb-6 leading-snug sm:leading-tight">
              Full customisation
            </h2>

            <div className="space-y-5 sm:space-y-6 text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed">
              <div className="border-b border-gray-100 pb-4">
                <h3 className="font-bold text-gray-900 text-base sm:text-lg">
                  10,000+ colors and fabric
                </h3>
                <p className="mt-1 text-gray-600">
                  Choose from a wide range of premium options.
                </p>
              </div>

              <div className="border-b border-gray-100 pb-4">
                <h3 className="font-bold text-gray-900 text-base sm:text-lg">
                  Choose any design
                </h3>
                <p className="mt-1 text-gray-600">
                  Select any sofa style - even if it's not in our catalog!
                </p>
              </div>

              <div>
                <h3 className="font-bold text-gray-900 text-base sm:text-lg">
                  Custom size
                </h3>
                <p className="mt-1 text-gray-600">
                  Measurements that fit perfectly at your home.
                </p>
              </div>
            </div>
          </div>

          {/* WhatsApp Button */}
          <a
            href="https://api.whatsapp.com/send/?phone=919010242523&text&type=phone_number&app_absent=0"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 mt-8 px-4 sm:px-5 py-2.5 sm:py-3 border-2 border-green-500 text-green-500 font-medium rounded-lg hover:bg-green-500 hover:text-white transition-all duration-300 w-full sm:w-auto"
          >
            Chat on Whatsapp
          </a>
        </div>


        
      </div>


          <ContactShowcase />

    </>
  );
};

export default Contact;
