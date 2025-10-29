import React from "react";
import CollectionCard from "./CollectionCard";
import { collections } from "../assets/assets";

const Collections = () => {
  return (
    <div id="collections" className="scroll-mt-[40px] md:px-20">
      <div className="mt-2 flex flex-col items-center justify-center w-full px-6 md:px-16 lg:px-20 py-12 text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black tracking-tight">
          Our{" "}
          <span className="bg-gradient-to-r from-orange-500 to-yellow-400 bg-clip-text text-transparent">
            Premium
          </span>{" "}
          Collection
        </h2>
        <p className="mt-4 max-w-2xl text-base sm:text-lg md:text-xl text-gray-600 leading-snug">
          Discover handcrafted furniture pieces that combine comfort, style, and
          durability
        </p>
      </div>

      {/* Cards for sofa */}
      <div className="grid grid-cols-2 md:grid-cols lg:grid-cols-4 gap-6 mt-10 px-10 ">
        {collections.map((item) => (
          <CollectionCard item={item} />
        ))}
      </div>
    </div>
  );
};

export default Collections;
