import React from "react";
import { assets } from "../assets/assets";
const Choose = () => {
       const features = [
      {
    
        icon:<img src={assets.trophy} alt="trophy"  />,
        title: "Premium Quality",
        desc: "Handcrafted with the finest materials and attention to detail."
      },
      {
        icon:<img src={assets.customise} alt="customise"  />,
        title: "Custom Design",
        desc: "Personalized furniture solutions tailored to your space."
      },
      
      {
        icon:<img src={assets.eco} alt="eco"  />,
        title: "Eco-Friendly",
        desc: "Sustainably sourced wood and non-toxic finishes."
      },
      {
        icon:<img src={assets.chat} alt="chat"  />,
        title: "Virtual Consultation",
        desc: "Get expert design advice online before making a purchase."
      }
    ];

  return (
    <section id="about" className="py-10">
      <div className="max-w-6xl mx-auto text-center px-6">

        {/* Title Section */}
        <div className="mt-10 flex flex-col items-center justify-center w-full px-6 md:px-16 lg:px-20 py-12 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-[49px] font-bold text-black tracking-tight">
            Why Choose{" "}
            
          </h2>
          <h2 className="tracking-tight text-3xl sm:text-4xl md:text-[49px] font-bold bg-gradient-to-r from-orange-500 to-yellow-400 bg-clip-text text-transparent">
              V9 HomeFurniture?
            </h2>
          <p className="mt-4 max-w-2xl text-base sm:text-lg md:text-xl text-gray-600 leading-snug">
            Experience the difference of premium craftsmanship and personalized service
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition duration-300">
              <div className="mb-4 h-10 flex justify-center">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-500 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Choose;
