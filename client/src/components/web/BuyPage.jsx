"use client"

import formatIndianPrice from "@/app/aap"
import Link from "next/link"
import { useState } from "react"
import { useTranslation } from "@/i18n/useTranslation"
import PropertyCardMedia from "@/components/web/PropertyCardMedia"

const BuyPropertyPage = ({properties}) => {
  const { t } = useTranslation()
  const ImgUrl = properties.imgUrl || ""
  const [show, setShow] = useState(6)

  const dataAdd = () => {
    setShow(show + 10)
  }

  const buyProperties = properties.data.filter(
    (item) => item.type === "Sale"
  )

  return (

    <main className="min-h-screen bg-[#f7f5f0] py-20 px-6">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="mb-14 text-center">

          <p className="uppercase tracking-[5px] text-gray-400 text-sm">
            {t("list.buyEyebrow")}
          </p>

          <h1 className="text-5xl md:text-6xl font-bold mt-4">
            {t("list.buyTitle")}
          </h1>

          <p className="text-gray-500 text-lg mt-5 max-w-2xl mx-auto">
            {t("list.buySub")}
          </p>

        </div>


        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {buyProperties.slice(0, show).map((item) => (

           <div
          key={item._id}
          className="group h-full flex flex-col bg-[#fcfbf8] rounded-[28px] overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-[#e5e0d5]"
        >

          {/* IMAGE */}
          <div className="relative overflow-hidden">

            <PropertyCardMedia property={item} baseUrl={ImgUrl} className="aspect-[4/3] w-full" />

            {/* Overlay */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>

            {/* Badge */}
            <div className="pointer-events-none absolute left-4 top-4 z-30">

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

              <span className="text-xl font-extrabold text-black whitespace-nowrap">
                ₹ {item?.price ? formatIndianPrice(item.price) : t("common.priceNotAvailable")}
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

                  {t("common.viewDetails")}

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


        {/* Show More Button */}
        {show < buyProperties.length && (

          <div className="flex justify-center items-center py-12">

            <button
              onClick={dataAdd}
              className="group relative overflow-hidden px-8 py-4 rounded-2xl bg-[#24231e] text-white font-semibold text-lg shadow-2xl transition-all duration-500 hover:scale-105"
            >

              <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-all duration-500"></span>

              <span className="relative z-10 flex items-center gap-2">

                {t("common.showMore")}

                <span className="text-xl group-hover:translate-x-1 transition-all duration-300">
                  →
                </span>

              </span>

            </button>

          </div>

        )}

      </div>

    </main>
  )
}

export default BuyPropertyPage
