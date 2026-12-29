// "use client"

// import { useSearchParams } from "next/navigation"

// export default function SingleAgentPage({ agentData = [], propertyData = [] }) {

//   const searchParams = useSearchParams()

//   const location = searchParams.get("location")
//   const name = searchParams.get("name")
//   const state = searchParams.get("state")


//   // FIND AGENT
//   const agent = agentData.find(
//     (d) =>
//       d.location == location &&
//       d.name == name &&
//       d.state == state
//   )

//   // AGENT PROPERTY LIST
//   const agentProperties = propertyData.filter(
//     (item) =>
//       item.location == location &&
//       item.state == state
//   )

//   // NOT FOUND
//   if (!agent) {
//     return (
//       <div className="min-h-screen flex items-center justify-center text-4xl font-bold">
//         Agent Not Found
//       </div>
//     )
//   }

//   return (
//     <section className="min-h-screen bg-gradient-to-br from-[#f7f5f0] via-[#fcfbf8] to-[#eeeae0] py-16 px-4 md:px-8">

//       <div className="max-w-7xl mx-auto">

//         {/* MAIN CARD */}
//         <div className="bg-[#fcfbf8] rounded-[40px] overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.08)]">

//           <div className="grid lg:grid-cols-[420px_1fr]">

//             {/* LEFT SIDEBAR */}
//             <div className="bg-[#24231e] text-white p-8 md:p-10">

//               {/* AGENT IMAGE */}
//               <div className="flex flex-col items-center text-center">

//                 <img
//                   src={agent.image}
//                   alt={agent.name}
//                   className="w-44 h-44 rounded-full object-cover border-4 border-white/20 shadow-2xl"
//                 />

//                 <h1 className="text-4xl font-black mt-6">
//                   {agent.name}
//                 </h1>

//                 <p className="text-gray-300 mt-2 text-lg">
//                   Premium Property Agent
//                 </p>

//                 {/* REVIEW */}
//                 <div className="mt-6 bg-[#fcfbf8]/10 px-6 py-4 rounded-3xl w-full">

//                   <h2 className="text-3xl font-bold">
//                     ⭐ {agent.review || 4.9}
//                   </h2>

//                   <p className="text-gray-300 mt-1">
//                     Client Reviews
//                   </p>

//                 </div>

//               </div>

//               {/* CONTACT INFO */}
//               <div className="mt-10 space-y-5">

//                 <div className="bg-[#fcfbf8]/10 rounded-2xl p-5">

//                   <p className="text-gray-400 text-sm">
//                     Contact Number
//                   </p>

//                   <h3 className="text-xl font-semibold mt-1">
//                     {agent.number}
//                   </h3>

//                 </div>

//                 <div className="bg-[#fcfbf8]/10 rounded-2xl p-5">

//                   <p className="text-gray-400 text-sm">
//                     Email Address
//                   </p>

//                   <h3 className="text-lg font-semibold mt-1 break-all">
//                     {agent.email}
//                   </h3>

//                 </div>

//                 <div className="bg-[#fcfbf8]/10 rounded-2xl p-5">

//                   <p className="text-gray-400 text-sm">
//                     Location
//                   </p>

//                   <h3 className="text-xl font-semibold mt-1">
//                     {agent.location}, {agent.state}
//                   </h3>

//                 </div>

//               </div>

//               {/* SOCIAL BUTTONS */}
//               <div className="grid grid-cols-2 gap-4 mt-8">

//                 <button className="bg-green-500 hover:bg-green-600 py-4 rounded-2xl font-semibold transition-all duration-300">
//                   WhatsApp
//                 </button>

//                 <button className="bg-[#a1844f] hover:bg-[#8b7040] py-4 rounded-2xl font-semibold transition-all duration-300">
//                   Twitter
//                 </button>

//               </div>

//             </div>

//             {/* RIGHT CONTENT */}
//             <div className="p-6 md:p-10">

//               {/* TOP */}
//               <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

//                 <div>

//                   <h2 className="text-5xl font-black text-gray-900">
//                     About Agent
//                   </h2>

//                   <p className="text-gray-500 mt-3 text-lg">
//                     Trusted real estate consultant with premium property listings.
//                   </p>

//                 </div>

//                 <div className="bg-[#f7f5f0] rounded-3xl px-8 py-5 text-center">

//                   <h3 className="text-4xl font-black text-black">
//                     {agentProperties.length}
//                   </h3>

//                   <p className="text-gray-500 mt-1">
//                     Properties Listed
//                   </p>

//                 </div>

//               </div>

//               {/* DESCRIPTION */}
//               <div className="mt-10 bg-[#f8fafc] rounded-[30px] p-8 border border-[#e5e0d5]">

//                 <h3 className="text-3xl font-bold text-black mb-5">
//                   Agent Description
//                 </h3>

//                 <p className="text-gray-600 leading-9 text-lg">
//                   {agent.description || "Professional real estate agent specializing in luxury villas, apartments, rental homes, and commercial properties. Helping clients find premium properties with trusted guidance and expert consultation."}
//                 </p>

//               </div>

//               {/* PROPERTY LIST */}
//               <div className="mt-12">

//                 <div className="flex items-center justify-between mb-8">

//                   <h2 className="text-4xl font-black text-black">
//                     Property List
//                   </h2>

//                   <span className="bg-[#24231e] text-white px-5 py-2 rounded-full text-sm">
//                     {agentProperties.length} Properties
//                   </span>

//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

//                   {agentProperties.map((item) => (

//                     <div
//                       key={item._id}
//                       className="group bg-[#fcfbf8] border border-[#e5e0d5] rounded-[30px] overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
//                     >

//                       {/* IMAGE */}
//                       <div className="overflow-hidden">

//                         <img
//                           src={item.front_image}
//                           alt={item.name}
//                           className="w-full h-64 object-cover group-hover:scale-110 transition-all duration-700"
//                         />

//                       </div>

//                       {/* CONTENT */}
//                       <div className="p-6">

//                         <div className="flex items-center justify-between">

//                           <h3 className="text-2xl font-bold text-black">
//                             {item.name}
//                           </h3>

//                           <span className="bg-[#24231e] text-white px-4 py-2 rounded-xl text-sm">
//                             {item.type}
//                           </span>

//                         </div>

//                         <p className="text-gray-500 mt-4 line-clamp-2">
//                           {item.description}
//                         </p>

//                         {/* INFO */}
//                         <div className="grid grid-cols-2 gap-4 mt-6">

//                           <div className="bg-[#f8fafc] rounded-2xl p-4">

//                             <p className="text-gray-500 text-sm">
//                               Property Type
//                             </p>

//                             <h4 className="font-bold mt-1">
//                               {item.propertyType}
//                             </h4>

//                           </div>

//                           <div className="bg-[#f8fafc] rounded-2xl p-4">

//                             <p className="text-gray-500 text-sm">
//                               Location
//                             </p>

//                             <h4 className="font-bold mt-1">
//                               {item.location}
//                             </h4>

//                           </div>

//                         </div>

//                         {/* PRICE */}
//                         <div className="flex items-center justify-between mt-8">

//                           <h2 className="text-3xl font-black text-black">
//                             ₹ {Number(item.price).toLocaleString("en-IN")}
//                           </h2>

//                           <button className="bg-[#24231e] text-white px-6 py-3 rounded-2xl font-semibold hover:bg-gray-800 transition-all duration-300">
//                             View
//                           </button>

//                         </div>

//                       </div>

//                     </div>

//                   ))}

//                 </div>

//               </div>

//             </div>

//           </div>

//         </div>

//       </div>

//     </section>
//   )
// }




"use client";

import { useTranslation } from "@/i18n/useTranslation";
import PropertyCardMedia from "@/components/web/PropertyCardMedia";

export default function SingleAgentPage({
  agentData = [],
  propertyData = [],
  imageBaseUrl = "",
  location,
  name,
  state,
}) {
  const { t } = useTranslation();
  const agent = agentData.find(
    (d) =>
      d.location === location &&
      d.name === name &&
      d.state === state
  );

  const agentProperties = propertyData.filter(
    (item) =>
      item.location === location &&
      item.state === state
  );

  if (!agent) {
    return (
      <div className="min-h-screen flex items-center justify-center text-4xl font-bold">
        Agent Not Found
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-gradient-to-br from-[#f7f5f0] via-[#fcfbf8] to-[#eeeae0] py-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-[#fcfbf8] rounded-[40px] overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.08)]">
          <div className="grid lg:grid-cols-[420px_1fr]">

            {/* LEFT */}
            <div className="bg-[#24231e] text-white p-8 md:p-10">
              <div className="flex flex-col items-center text-center">
                <img
                  src={agent.image}
                  alt={agent.name}
                  className="w-44 h-44 rounded-full object-cover border-4 border-white/20"
                />

                <h1 className="text-4xl font-black mt-6">
                  {agent.name}
                </h1>

                <p className="text-gray-300 mt-2">
                  {t("agent.premiumAgent")}
                </p>

                <div className="mt-6 bg-[#fcfbf8]/10 rounded-3xl w-full p-5">
                  <h2 className="text-3xl font-bold">
                    ⭐ {agent.review || 4.9}
                  </h2>

                  <p className="text-gray-300">
                    {t("agent.clientReviews")}
                  </p>
                </div>
              </div>

              <div className="space-y-5 mt-10">
                <div className="bg-[#fcfbf8]/10 rounded-2xl p-5">
                  <p className="text-gray-400 text-sm">{t("agent.contactNumber")}</p>
                  <h3>{agent.number}</h3>
                </div>

                <div className="bg-[#fcfbf8]/10 rounded-2xl p-5">
                  <p className="text-gray-400 text-sm">{t("agent.emailAddress")}</p>
                  <h3>{agent.email}</h3>
                </div>

                <div className="bg-[#fcfbf8]/10 rounded-2xl p-5">
                  <p className="text-gray-400 text-sm">{t("agent.locationLabel")}</p>
                  <h3>
                    {agent.location}, {agent.state}
                  </h3>
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div className="p-8">

              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-5xl font-black">
                    {t("agent.aboutAgent")}
                  </h2>

                  <p className="text-gray-500 mt-2">
                    {t("agent.aboutText")}
                  </p>
                </div>

                <div className="bg-gray-100 rounded-3xl p-6 text-center">
                  <h3 className="text-4xl font-black">
                    {agentProperties.length}
                  </h3>

                  <p>{t("agent.propertiesListed")}</p>
                </div>
              </div>

              <div className="bg-[#f7f5f0] rounded-3xl p-8 mt-10">
                <h2 className="text-3xl font-bold mb-4">
                  Description
                </h2>

                <p className="leading-8 text-gray-600">
                  {agent.description || t("agent.descriptionFallback")}
                </p>
              </div>

              <div className="mt-12">

                <h2 className="text-4xl font-black mb-8">
                  {t("agent.propertyList")}
                </h2>

                <div className="grid md:grid-cols-2 gap-6">

                  {agentProperties.map((item) => (
                    <div
                      key={item._id}
                      className="border rounded-3xl overflow-hidden shadow"
                    >
                      <PropertyCardMedia property={item} baseUrl={imageBaseUrl} className="aspect-[4/3] w-full" />

                      <div className="p-6">

                        <h3 className="text-2xl font-bold">
                          {item.name}
                        </h3>

                        <p className="mt-3 text-gray-600">
                          {item.description}
                        </p>

                        <div className="mt-5">
                          <h4 className="text-3xl font-black">
                            ₹ {Number(item.price).toLocaleString("en-IN")}
                          </h4>
                        </div>

                      </div>
                    </div>
                  ))}

                </div>

              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
