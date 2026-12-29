// "use client"

// import { useRouter } from "next/navigation"
// import { useState } from "react"

// export default function SearchSection({properties}) {

//   const State = properties.filter(
//   (item, index, self) => {
//     return (
//       index === self.findIndex(
//         (d) =>
        
//           d.state === item.state 
//       )
//     )
//   }
// )

//  const Location = State.filter(
//   (item, index, self) => {
//     return (
//       index === self.findIndex(
//         (d) =>
        
//           d.location === item.location
//       )
//     )
//   }
// )
//  const Property_type = Location.filter(
//   (item, index, self) => {
//     // console.log(item,"PropertyTYpe")
//     return (
//       index === self.findIndex(
//         (d) =>
        
//           d.propertyType === item.propertyType
//       )
//     )
//   }
// )

//   const router = useRouter()

//   const [location, setLocation] = useState("")
//   const [propertyType, setPropertyType] = useState("")
//   const [state, setState] = useState("")
//   const [type, settype] = useState("")

//   const handleSearch = () => {

//     // Validation
//     if (!location || !type || !state || !propertyType) {
//       alert("Please fill all fields")
//       return
//     }

    

//     router.push(
//       `/view?location=${encodeURIComponent(location)}&propertyType=${encodeURIComponent(propertyType)}&state=${encodeURIComponent(state)}&type=${encodeURIComponent(type)}`
//     )
//   }

//   return (

//     <section className="-mt-16 relative z-20">

//       <div className="max-w-6xl mx-auto px-6">

//         <div className="bg-[#fcfbf8] rounded-3xl shadow-2xl p-6 grid grid-cols-1 md:grid-cols-5 gap-4">


// {/* State */}
        
// <select
//             value={state}
//             onChange={(e) => setState(e.target.value)}
//             className="border border-[#e5e0d5] rounded-xl px-4 py-4 outline-none focus:border-black"
//           >
//             <option value="">{t("search.state")}</option>
// {State.map(
//   (d)=>{
//     return <option  key={d.id} value={d.state}>{d.state}</option>
//   }
// )}
            
//           </select>

//           {/* Location */}
//           <select
//             value={location}
//             onChange={(e) => setLocation(e.target.value)}
//             className="border border-[#e5e0d5] rounded-xl px-4 py-4 outline-none focus:border-black"
//           >
//             <option value="">{t("search.location")}</option>
// {State.map(
//   (d)=>{
//     return <option key={d.id} value={d.location}>{d.location}</option>
//   }
// )}
            
//           </select>

//           {/* Property Type */}
//           <select
//             value={propertyType}
//             onChange={(e) => setPropertyType(e.target.value)}
//             className="border border-[#e5e0d5] rounded-xl px-4 py-4 outline-none focus:border-black"
//           >
//             <option value="">{t("search.propertyType")}</option>
// {State.map(
//   (d)=>{
    
//     return <option key={d.id} value={d.propertyType}>{d.propertyType}</option>
//   }
// )}
            
//           </select>

          

//           {/* Purchase Type */}
//           <select
//             value={type}
//             onChange={(e) => settype(e.target.value)}
//             className="border border-[#e5e0d5] rounded-xl px-4 py-4 outline-none focus:border-black"
//           >
//             <option value="">Purchase Type</option>
//             <option value="Sale">Buy</option>
//             <option value="Rent">Rent</option>
//           </select>

//           {/* Search Button */}
//           <button
//             onClick={handleSearch}
//             className="  bg-[#24231e] text-white py-2 rounded-xl font-semibold hover:bg-gray-800 transition"
//           >
//             Search Property
//           </button>

//         </div>

//       </div>

//     </section>
//   )
// }



"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { useTranslation } from "@/i18n/useTranslation";

export default function SearchSection({ properties = [] }) {
  const { t } = useTranslation();
  const router = useRouter();

  const [state, setState] = useState("");
  const [location, setLocation] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [type, setType] = useState("");

  // Unique States
  const states = useMemo(() => {
    return [...new Set(properties.map((item) => item.state))];
  }, [properties]);

  // Locations based on selected State
  const locations = useMemo(() => {
    const filtered = state
      ? properties.filter((item) => item.state === state)
      : properties;

    return [...new Set(filtered.map((item) => item.location))];
  }, [properties, state]);

  // Property Types based on selected State & Location
  const propertyTypes = useMemo(() => {
    const filtered = properties.filter((item) => {
      return (
        (!state || item.state === state) &&
        (!location || item.location === location)
      );
    });

    return [...new Set(filtered.map((item) => item.propertyType))];
  }, [properties, state, location]);

  const handleSearch = () => {
    if (!state || !location || !propertyType || !type) {
      alert(t("common.fillAllFields"));
      return;
    }

    router.push(
      `/view?state=${encodeURIComponent(
        state
      )}&location=${encodeURIComponent(
        location
      )}&propertyType=${encodeURIComponent(
        propertyType
      )}&type=${encodeURIComponent(type)}`
    );
  };

  return (
    <section className="relative z-20 -mt-12 md:-mt-14">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <div className="grid grid-cols-1 gap-3 border border-[#e5e0d5] bg-[#fbfaf7] p-4 shadow-[0_20px_60px_rgba(30,27,20,0.12)] sm:grid-cols-2 md:grid-cols-5 md:gap-0 md:p-3">

          {/* State */}
          <select
            value={state}
            onChange={(e) => {
              setState(e.target.value);
              setLocation("");
              setPropertyType("");
            }}
            className="min-h-14 border border-[#e5e0d5] bg-transparent px-4 text-sm text-[#343127] outline-none transition focus:border-[#ae9158] md:border-y-0 md:border-l-0"
          >
            <option value="">{t("search.state")}</option>

            {states.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          {/* Location */}
          <select
            value={location}
            onChange={(e) => {
              setLocation(e.target.value);
              setPropertyType("");
            }}
            className="min-h-14 border border-[#e5e0d5] bg-transparent px-4 text-sm text-[#343127] outline-none transition focus:border-[#ae9158] md:border-y-0 md:border-l-0"
          >
            <option value="">{t("search.location")}</option>

            {locations.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          {/* Property Type */}
          <select
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            className="min-h-14 border border-[#e5e0d5] bg-transparent px-4 text-sm text-[#343127] outline-none transition focus:border-[#ae9158] md:border-y-0 md:border-l-0"
          >
            <option value="">{t("search.propertyType")}</option>

            {propertyTypes.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          {/* Purchase Type */}
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="min-h-14 border border-[#e5e0d5] bg-transparent px-4 text-sm text-[#343127] outline-none transition focus:border-[#ae9158] md:border-y-0 md:border-l-0"
          >
            <option value="">{t("search.purchaseType")}</option>
            <option value="Sale">{t("search.optionBuy")}</option>
            <option value="Rent">{t("search.optionRent")}</option>
          </select>

          {/* Search */}
          <button
            onClick={handleSearch}
            className="min-h-14 bg-[#24231e] px-5 text-[10px] font-semibold uppercase tracking-[0.19em] text-white transition hover:bg-[#a1844f]"
          >
            {t("search.searchBtn")}
          </button>

        </div>
      </div>
    </section>
  );
}
