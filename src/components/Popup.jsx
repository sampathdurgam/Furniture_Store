import React from 'react'
import { assets, collections } from '../assets/assets'

const Popup = ({onClose}) => {
  return (
     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 mt-10">
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg animate-[fadeIn_0.3s_ease-out]">
        {/* Close Button */}
        <button
          aria-label="Close"
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 cursor-pointer" 
        >
          ✕
        </button>

        {/* Header */}
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 p-6">
          {/* Left Content */}
          <div className="flex-1">
            <h2 className="text-2xl font-extrabold text-gray-900 mb-4">
              Customize <span className="text-orange-500">your sofa</span>
            </h2>

            {/* Options */}
            <div className="grid grid-cols-2 gap-3 mb-1">
              {["Size", "Color", "Fabric", "Style"].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-lg shadow-sm"
                >
                  <span className="text-green-500 text-lg">✔</span>
                  <span className="text-gray-800 font-medium">{item}</span>
                </div>
              ))}
            </div>

            {/* Swatches */}
            {/* <div className="flex flex-wrap gap-2">
              {[
                "#d1d5db",
                "#e5e7eb",
                "#facc15",
                "#a3e635",
                "#4ade80",
                "#0ea5e9",
                "#6b7280",
              ].map((color) => (
                <div
                  key={color}
                  className="w-10 h-10 rounded-lg border cursor-pointer hover:scale-110 transition-transform"
                  style={{ backgroundColor: color }}
                ></div>
              ))}
            </div> */}
          </div>

          {/* Right Preview */}
          <div className="flex flex-col items-center sm:w-40 mt-5">
            <img
              src={assets.ls11}
              alt="Sofa Preview"
              className="w-full rounded-lg shadow-md h-60 md:h-auto"
            />
            <div className="flex gap-2 mt-3">
              {/* <div className="w-10 h-10 bg-gray-300 rounded"></div> */}
              <img src={assets.popup_brown} alt="l" className="w-10 h-10 rounded" />
              <img src={assets.popup_white} alt="l" className="w-10 h-10 rounded" />
              <img src={assets.popup_green} alt="l" className="w-10 h-10 rounded" />
             
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 px-6 pb-6">
          <a
            href="https://api.whatsapp.com/send/?phone=919010242523&text&type=phone_number&app_absent=0"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition"
          >
            💬 Chat on WhatsApp
          </a>
          <button
            onClick={onClose}
            className="flex-1 px-4 py-3  text-gray-500 hover:text-gray-700 transition cursor-pointer"
          >
            No, thanks
          </button>
        </div>
      </div>
    </div>
  )
}

export default Popup
