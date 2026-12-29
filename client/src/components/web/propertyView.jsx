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
import { useTranslation } from "@/i18n/useTranslation";
import PropertyMedia from "@/components/web/PropertyMedia";

function PropertyContent({ properties }) {
  const searchParams = useSearchParams();
  const { t } = useTranslation();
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

  const imagePath = (image) => {
    if (!image) return "";
    if (/^https?:\/\//i.test(image)) return image;
    return `${ImgUrl}${String(ImgUrl).endsWith("/") ? "" : "/"}front_image/${image}`;
  };

  if (!Main) {
    return (
      <div className="min-h-screen flex items-center justify-center text-4xl font-bold">
        {t("viewSearch.notFound")}
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-[#f7f5f0] py-20 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-start">

        <div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-[#171a1f] shadow-2xl sm:aspect-[16/11] lg:aspect-[4/3]">
            <PropertyMedia
              src={imagePath(Main.front_image)}
              alt={`${Main.name} property`}
              loading="eager"
              className="absolute inset-0 h-full w-full object-contain"
            />
          </div>

          {Array.isArray(Main.other_image) && Main.other_image.filter(Boolean).length > 0 && (
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
              {Main.other_image.filter(Boolean).map((image, index) => (
                <div key={`${image}-${index}`} className="aspect-[4/3] overflow-hidden rounded-2xl bg-[#171a1f]">
                  <PropertyMedia
                    src={imagePath(image)}
                    alt={`${Main.name} image ${index + 1}`}
                    className="h-full w-full object-contain"
                  />
                </div>
              ))}
            </div>
          )}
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
              <p className="text-gray-500">{t("detail.bedrooms")}</p>
              <h3 className="text-2xl font-bold">{Main.beds}</h3>
            </div>

            <div>
              <p className="text-gray-500">{t("detail.bathrooms")}</p>
              <h3 className="text-2xl font-bold">{Main.baths}</h3>
            </div>

            <div>
              <p className="text-gray-500">{t("detail.area")}</p>
              <h3 className="text-2xl font-bold">{Main.sqft} {t("common.sqft")}</h3>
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
  const { t } = useTranslation();
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-xl">
          {t("common.loading")}
        </div>
      }
    >
      <PropertyContent properties={properties} />
    </Suspense>
  );
}
