import React from "react";
import { assets } from "../assets/assets"; // assuming you have assets

const ContactShowcase = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-center gap-10 px-6 md:px-16 lg:px-24 py-12">
      
      {/* Left: Get in Touch */}
      <div className="bg-white shadow-xl rounded-xl p-6 max-w-md w-full">
        <h2 className="text-xl font-semibold text-gray-800 mb-2 text-center md:text-left">
          Get in Touch
        </h2>
        <p className="text-gray-600 mb-6 text-center md:text-left text-sm sm:text-base">
          Ready to Save Big & Get Better Quality? <br />
          Join thousands of smart customers who chose direct manufacturing.
        </p>

        <div className="space-y-5">
          {/* Phone */}
          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-orange-100 text-orange-500">
              📞
            </div>
            <div>
              <p className="text-gray-600 mt-1">+91 9010242523</p>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-orange-100 text-orange-500">
              ✉️
            </div>
            <div>
              <p className="text-gray-600 mt-1">info@v9furniture.com</p>
            </div>
          </div>

          {/* Address */}


            <div className="flex flex-row items-start space-x-3">
            <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-orange-100 text-orange-500">
              📍
            </div>
            <div>
              <p className="text-gray-600">
                Plot No. T-32, Opp. Bharat Petrol Bunk Lane, <br/> Mahadevapuram, Kailash Hills, Gajularamaram <br />
                K.P.H.B, Hyderabad 500085.
              </p>
            </div>
          </div>
          <a
              href="https://maps.app.goo.gl/35ZJakFtkZHzpUWq5?g_st=aw"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-lg shadow transition duration-200"
            >
              Navigate on Google Maps
            </a>
        </div>
      </div>

      {/* Right: Image Block */}
      <div className="bg-white shadow-xl rounded-xl overflow-hidden max-w-md w-full text-center">
        <img
          src={assets.craftsmanship}
          alt="See The Craftsmanship"
          className="w-full h-85 object-cover"
        />
        <div className="p-4">
          <h3 className="text-lg sm:text-xl font-bold text-orange-700">
            See The Craftsmanship
          </h3>
          <p className="text-gray-600 text-sm sm:text-base mt-1">
            Premium materials meet expert artistry
          </p>
        </div>
      </div>

    </div>
  );
};

export default ContactShowcase;
