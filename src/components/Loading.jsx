
// import React from "react";
// import { assets } from "../assets/assets";

// const Loading = () => {
//   const dotCount = 3; // 4 orbiting dots
//   const radius = 4; // distance in rem from the center

//   return (
//     <div className="flex items-center justify-center h-screen bg-white">
//       <div className="relative flex flex-col items-center">
//         {/* Orbiting dots container */}
//         <div className="absolute top-1/2 left-1/2 w-0 h-0 animate-spin ">
//           {[...Array(dotCount)].map((_, i) => {
//             const angle = (i * 180) / dotCount;
//             return (
//               <div
//                 key={i}
//                 className="absolute w-4 h-4 bg-orange-500 rounded-full"
//                 style={{
//                   transform: `rotate(${angle}deg) translate(${radius}rem)`,
//                 }}
//               ></div>
//             );
//           })}
//         </div>

//         {/* Logo */}
//         <img
//           src={assets.navlogo}
//           alt="Logo"
//           className="w-20 h-20 mt-45"
//           style={{
//             filter:
//               "invert(48%) sepia(96%) saturate(7471%) hue-rotate(10deg) brightness(97%) contrast(101%)",
//           }}
//         />

//         {/* Loading Text */}
//         <p className="mt-40 text-orange-500 text-lg font-semibold animate-pulse">
//           Loading...
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Loading;






import React from "react";
import { assets } from "../assets/assets";

const Loading = () => {
  const dotCount = 4; // number of orbiting dots
  const radius = 4; // distance in rem from the center

  return (
    <div className="flex items-center justify-center h-screen bg-white">
      <div className="relative flex flex-col items-center">
        {/* Orbiting dots container */}
        <div className="absolute top-1/2 left-1/2 w-0 h-0 orbit">
          {[...Array(dotCount)].map((_, i) => {
            const angle = (i * 180) / dotCount;
            return (
              <div
                key={i}
                className="absolute w-4 h-4 bg-orange-500 rounded-full"
                style={{
                  transform: `rotate(${angle}deg) translate(${radius}rem)`,
                }}
              ></div>
            );
          })}
        </div>

        {/* Logo */}
        <img
          src={assets.navlogo}
          alt="Logo"
          className="w-20 h-20 mt-45"
          style={{
            filter:
              "invert(48%) sepia(96%) saturate(7471%) hue-rotate(10deg) brightness(97%) contrast(101%)",
          }}
        />

        {/* Loading Text */}
        <p className="mt-40 text-orange-500 text-lg font-semibold animate-pulse">
          Loading...
        </p>
      </div>

      {/* Custom slower spin animation */}
      <style jsx>{`
        @keyframes orbit-spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
        .orbit {
          animation: orbit-spin 2s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Loading;
