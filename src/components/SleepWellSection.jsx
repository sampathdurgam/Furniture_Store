import React from "react";
import { assets } from "../assets/assets";

const SleepWellSection = () => {
  const features = [
    {
      icon: <img src={assets.layer} alt="density" />,
      title: "High-Density Foam",
      desc: "Maintains shape and comfort for years.",
    },
    {
      icon: <img src={assets.Breathable} alt="breathable" />,
      title: "Breathable Tech",
      desc: "Keeps you cool and comfortable.",
    },
    {
      icon: <img src={assets.comfort} alt="antimicrobial" />,
      title: "Anti-Microbial Shield",
      desc: "Protects against bacteria & allergens.",
    },
    
  ];

  return (
    <section id="sleepwell" className="py-10 bg-white relative">
      <div className="max-w-6xl mx-auto text-center px-6 relative">
        {/* Warranty Stamp */}
        <img
          src={assets.warranty} // your warranty image here
          alt="10 Years Warranty"
          className="mt-[-30px]  md:mt-0 absolute top-2 right-3 md:top-6 md:right-6 w-20 h-20 md:w-32 md:h-32 object-contain rotate-15"
        />

        {/* Title   SleepWell Partnership */}
        <div className="mt-1 flex flex-col items-center justify-center w-full px-6 md:px-16 lg:px-20 py-12 text-center">
          <h2 className="tracking-tight text-3xl sm:text-4xl md:text-[49px] font-bold ">
            <span className="bg-gradient-to-r  from-orange-500 to-yellow-400 bg-clip-text text-transparent">
              SleepWell{" "}
            </span>
            Partnership
          </h2>
          <p className="mt-4 max-w-2xl text-base sm:text-lg md:text-xl text-gray-600 leading-snug">
            Premium SleepWell® technology ensures durability, comfort & luxury
            in every sofa.
          </p>
        </div>

        {/* Features Grid */}
        {/* <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition duration-300"
            >
              <div className="mb-4 h-12 flex justify-center">{feature.icon}</div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              {/* <p className="text-gray-500 text-sm">{feature.desc}</p> 
            </div>
          ))}
        </div> 
        */}

        <div className="flex flex-row justify-center gap-12">
          {features.map((feature, idx) => (
            <div key={idx} className="">
              <div className=" h-12 flex justify-center">
                {feature.icon}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SleepWellSection;
