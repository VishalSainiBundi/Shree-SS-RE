// "use client"


// import formatIndianPrice from "@/app/aap"
// import { useSearchParams } from "next/navigation"

// export default function ViewSearchPage({properties}) {

//   const searchParams = useSearchParams()
//   const ImgUrl= properties.imgUrl

//   const location = searchParams.get("location")
//   const state = searchParams.get("state")
//   const propertyType = searchParams.get("propertyType")
//   const type = searchParams.get("type")

//   // console.log("data hi kede", state,location,propertyType,type )

//   const Main = properties.data.find(
//     (d)=> d.location == location &&
//           d.state == state &&
//           d.propertyType == propertyType &&
//           d.type == type
    
//   )
// // console.log(Main)
//   if (!Main) {
//     return (
//       <div className="min-h-screen flex items-center justify-center text-4xl font-bold">
//         Property Not Found
//       </div>
//     )
//   }

//   return (
//     <section className="min-h-screen bg-[#f7f5f0] py-20 px-6">

//       <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-start">

//         <div>

//           <div className="overflow-hidden rounded-3xl shadow-2xl">
//             <img
//               src={`${ImgUrl}img/property/front_image/${Main.front_image}`}
//               alt="property"
//               className="w-full h-[500px] object-cover"
//             />
//           </div>

//           <div className="grid grid-cols-3 gap-4 mt-5">

//             <img
//               src={Main.other_image}
//               alt=""
//               className="rounded-2xl h-32 w-full object-cover"
//             />

//             <img
//               src={Main.other_image}
//               alt=""
//               className="rounded-2xl h-32 w-full object-cover"
//             />

//             <img
//               src={Main.other_image}
//               alt=""
//               className="rounded-2xl h-32 w-full object-cover"
//             />

//           </div>

//         </div>

//         <div>

//           <span className="bg-[#24231e] text-white px-5 py-2 rounded-full text-sm uppercase">
//             {Main.name}
//           </span>

//           <h1 className="text-5xl font-bold mt-6">
//             {Main.location}
//             <br />
//             {Main.state}
//           </h1>

//           <p className="text-gray-500 text-lg mt-6">
//             {Main.description}
//           </p>

//           <div className="flex items-center gap-10 mt-10 border-y py-6">

//             <div>
//               <p className="text-gray-500">Bedrooms</p>
//               <h3 className="text-2xl font-bold">
//                 {Main.beds}
//               </h3>
//             </div>

//             <div>
//               <p className="text-gray-500">Bathrooms</p>
//               <h3 className="text-2xl font-bold">
//                 {Main.baths}
//               </h3>
//             </div>

//             <div>
//               <p className="text-gray-500">Area</p>
//               <h3 className="text-2xl font-bold">
//                 {Main.sqft} sqft
//               </h3>
//             </div>

//           </div>

//           <div className="mt-10">

//             <h2 className="text-4xl font-bold">
//               {formatIndianPrice(Main.price)}
//             </h2>

//             <p className="text-gray-500 mt-2">
//               {Main.type}
//             </p>

//           </div>

//         </div>

//       </div>

//     </section>
//   )
// }



"use client";

import { Suspense } from "react";
import formatIndianPrice from "@/app/aap";
import { useSearchParams } from "next/navigation";

function PropertyContent({ properties }) {
  const searchParams = useSearchParams();
  const ImgUrl = properties.imgUrl;

  const location = searchParams.get("location");
  const state = searchParams.get("state");
  const propertyType = searchParams.get("propertyType");
  const type = searchParams.get("type");

  const Main = properties.data.find(
    (d) =>
      d.location == location &&
      d.state == state &&
      d.propertyType == propertyType &&
      d.type == type
  );

  if (!Main) {
    return (
      <div className="min-h-screen flex items-center justify-center text-4xl font-bold">
        Property Not Found
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-[#f7f5f0] py-20 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-start">

        <div>
          <div className="overflow-hidden rounded-3xl shadow-2xl">
            <img
              src={`${ImgUrl}img/property/front_image/${Main.front_image}`}
              alt="property"
              className="w-full h-[500px] object-cover"
            />
          </div>

          <div className="grid grid-cols-3 gap-4 mt-5">
            <img
              src={Main.other_image}
              alt=""
              className="rounded-2xl h-32 w-full object-cover"
            />

            <img
              src={Main.other_image}
              alt=""
              className="rounded-2xl h-32 w-full object-cover"
            />

            <img
              src={Main.other_image}
              alt=""
              className="rounded-2xl h-32 w-full object-cover"
            />
          </div>
        </div>

        <div>
          <span className="bg-[#24231e] text-white px-5 py-2 rounded-full text-sm uppercase">
            {Main.name}
          </span>

          <h1 className="text-5xl font-bold mt-6">
            {Main.location}
            <br />
            {Main.state}
          </h1>

          <p className="text-gray-500 text-lg mt-6">
            {Main.description}
          </p>

          <div className="flex items-center gap-10 mt-10 border-y py-6">
            <div>
              <p className="text-gray-500">Bedrooms</p>
              <h3 className="text-2xl font-bold">{Main.beds}</h3>
            </div>

            <div>
              <p className="text-gray-500">Bathrooms</p>
              <h3 className="text-2xl font-bold">{Main.baths}</h3>
            </div>

            <div>
              <p className="text-gray-500">Area</p>
              <h3 className="text-2xl font-bold">{Main.sqft} sqft</h3>
            </div>
          </div>

          <div className="mt-10">
            <h2 className="text-4xl font-bold">
              {formatIndianPrice(Main.price)}
            </h2>

            <p className="text-gray-500 mt-2">
              {Main.type}
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default function ViewSearchPage({ properties }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-xl">
          Loading...
        </div>
      }
    >
      <PropertyContent properties={properties} />
    </Suspense>
  );
}