"use client";

import Link from "next/link";
import { useState } from "react";
import formatIndianPrice from "@/app/aap";

const PropertiesPage = ({ properties }) => {

  const ImgUrl= properties.imgUrl

  const [show, setShow] = useState(10);

  const dataAdd = () => {
    setShow(show + 10);
  };

 return (
  <>
    {/* PROPERTY GRID */}
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8 items-stretch">

      {properties.data.slice(0, show).map((item) => (

        <div
          key={item._id}
          className="group h-full flex flex-col bg-[#fcfbf8] rounded-[28px] overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-[#e5e0d5]"
        >

          {/* IMAGE */}
          <div className="relative overflow-hidden">

            <img
              src={`${ImgUrl}front_image/${item.front_image}`}
              alt={item.name}
              className="w-full h-64 sm:h-72 object-cover group-hover:scale-110 transition duration-700"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>

            {/* Badge */}
            <div className="absolute top-4 left-4">

              <span className="bg-[#24231e]/50 backdrop-blur-md text-white px-4 py-2 rounded-full text-xs font-semibold border border-white/20 shadow-lg">
                {item.type}
              </span>

            </div>

          </div>

          {/* CONTENT */}
          <div className="p-6 flex flex-col flex-1">

            {/* Top */}
            <div className="flex items-start justify-between gap-4 mb-4">

              <h3 className="text-2xl font-bold text-gray-900 leading-tight">
                {item.name}
              </h3>

              <span className="text-xl font-bold text-black">
 ₹ {item?.price ? formatIndianPrice(item.price) : "Price Not Available"}
</span>

            </div>

            {/* Description */}
            <p className="text-gray-500 leading-7 flex-1">
              {item.description}
            </p>

            {/* Details */}
            <div className="flex items-center justify-between text-sm text-gray-700 mt-6 mb-6 border-t pt-4">

              <span className="bg-gray-100 px-3 py-1 rounded-full">
                {item.propertyType}
              </span>

              <span>
                {item.location}
              </span>

              <span>
                {item.state}
              </span>

            </div>

            {/* Button */}
            <Link href={`/view/${item._id}`}>

              <button className="group/btn relative overflow-hidden w-full bg-[#24231e] text-white py-3.5 rounded-2xl font-semibold text-base shadow-xl hover:scale-[1.02] transition-all duration-300">

                <span className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 opacity-0 group-hover/btn:opacity-100 transition duration-500"></span>

                <span className="relative z-10 flex items-center justify-center gap-2">

                  View Details

                  <span className="group-hover/btn:translate-x-1 transition duration-300">
                    →
                  </span>

                </span>

              </button>

            </Link>

          </div>

        </div>

      ))}

    </div>

    {/* SHOW MORE BUTTON */}
    {
      show < properties.data.length && (

        <div className="flex justify-center items-center py-14">

          <button
            onClick={dataAdd}
            className="group relative overflow-hidden px-8 py-4 rounded-2xl bg-[#24231e] text-white font-semibold text-lg shadow-2xl transition-all duration-500 hover:scale-105"
          >

            <span className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-all duration-500"></span>

            <span className="relative z-10 flex items-center gap-3">

              Show More

              <span className="text-xl group-hover:translate-x-1 transition-all duration-300">
                →
              </span>

            </span>

          </button>

        </div>

      )
    }
  </>
)
};

export default PropertiesPage;