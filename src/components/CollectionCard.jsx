
import React from "react";
import { Link } from "react-router-dom";
import { assets } from "../assets/assets";

const CollectionCard = ({ item }) => {
  return (
    <Link
      to={item.link}
      key={item._id}
      className="group bg-white rounded-xl border border-amber-300 overflow-hidden shadow hover:shadow-lg transition-shadow"
      onClick={() => window.scrollTo(0, 0)}
    >
      {/* Image */}
      <div className="overflow-hidden">
        <img
          src={item.image[0]}
          alt={item.name[0]}
          loading="lazy"
          className="w-full h-30 sm:h-48 md:h-56 object-fill md:object-fill group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 text-center">
        <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-1 sm:mb-2 group-hover:text-orange-500 transition-colors">
          {item.name[0]}
        </h3>
        {/* <p className="text-gray-500 text-xs sm:text-sm leading-snug">
      Explore {item.name.slice(1).join(", ")} and more in our premium collection.
    </p> */}
        <img src={assets.arrow} alt="arrow" className="h-7 mx-auto"/>
      </div>
    </Link>
  );
};

export default CollectionCard;
