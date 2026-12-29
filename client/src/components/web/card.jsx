"use client"
import formatIndianPrice from "@/app/aap"
import { useState } from "react"
import Link from "next/link"
import { useTranslation } from "@/i18n/useTranslation"
import PropertyCardMedia from "@/components/web/PropertyCardMedia"

const Card=({properties})=>{
const { t } = useTranslation()
const data= properties.data
const ImgUrl=properties.imgUrl || ""
let [show,setShow] = useState(3)
let [view,setview] = useState(0)

const View=()=>{

setShow(view+data.length)


}

const dataAdd=()=>{

setShow(show+10)
}





return(

<section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          
          <div className="mb-12 flex items-end justify-between md:mb-16">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#a1844f]">
                {t("home.collectionEyebrow")}
              </p>

              <h2 className="mt-3 font-serif text-4xl font-normal tracking-[-0.025em] md:text-5xl">
                {t("home.collectionTitle")}
              </h2>
            </div>

            <button onClick={View} className="border border-[#b8a77e] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.18em] transition hover:bg-[#24231e] hover:text-white md:px-7">
              {t("common.viewAll")}
            </button>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            
            {data.slice(0,show).map((item) => (
              
              <div
                key={item._id}
                className="group overflow-hidden border border-[#e7e2d8] bg-[#fbfaf7] transition duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(35,31,23,0.13)]"
              >
                <PropertyCardMedia property={item} baseUrl={ImgUrl} className="h-72 w-full" />

                <div className="p-6 md:p-7">
                  <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                    <h3 className="font-serif text-2xl font-medium">
                      {item.name}
                    </h3>

                   <span className="text-sm font-semibold tracking-wide text-[#a1844f]">
  {item?.price ? formatIndianPrice(item.price) : t("common.priceNotAvailable")}
</span>
                  </div>

                  <p className="mb-6 text-sm leading-6 text-[#777267]">
                    {t("home.cardBlurb")}
                  </p>

                  <div className="mb-6 flex items-center justify-between border-y border-[#e8e3d9] py-4 text-xs text-[#6f6b61]">
                    <span>4 Bedroom</span>
                    <span>3 Baths</span>
                    <span>3200 sqft</span>
                  </div>
<Link href={`/view/${item._id}`}>
<button className="w-full bg-[#24231e] py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#a1844f]">
                    {t("common.viewDetails")} <span aria-hidden="true">↗</span>
                  </button>
</Link>
                  
                </div>
              </div>
            ))}

<div className={`${show <= data.length ? "block" : "hidden"} flex justify-center items-center py-10`}>
  <button onClick={dataAdd} className="group relative overflow-hidden bg-[#24231e] px-8 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white shadow-lg transition-all duration-500 hover:bg-[#a1844f]">
    
    <span className="absolute inset-0 bg-[#a1844f] opacity-0 transition-all duration-500 group-hover:opacity-100"></span>

    <span className="relative z-10 flex items-center gap-2">
      {t("common.showMore")}
      <span className="text-xl group-hover:translate-x-1 transition-all duration-300">
        →
      </span>
    </span>

  </button>
</div>

          </div>
        </div>
      </section>

)

}
export default Card
