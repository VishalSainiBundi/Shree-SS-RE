"use client"

import Link from "next/link"
import { useParams} from "next/navigation"
import EditBtn from "./editbtn"
import { useTranslation } from "@/i18n/useTranslation"
import PropertyCardMedia from "@/components/web/PropertyCardMedia"

export default function PersonalAgent({ agentData ,propertyData }) {
  const { t } = useTranslation()
  const ImgUrl = propertyData.imgUrl || ""


  const params = useParams()
  const decode = params.email

  const email= decodeURIComponent(decode)


  // FIND AGENT
  const agent = agentData.find(
    (item)=> item.email == email
  )
  

  // AGENT PROPERTY LIST
  const agentProperties = propertyData.data.filter(
    (item) =>
      item.agent == agent?.name
  )



  // NOT FOUND
  if (!agent) {
    return (
      <div className="min-h-screen flex items-center justify-center text-4xl font-bold">
        Agent Not Found
      </div>
    )
  }

  return (
    <section className="min-h-screen bg-gradient-to-br from-[#f3f6fb] via-white to-[#eef2ff] py-16 px-4 md:px-8">

      <div className="max-w-7xl mx-auto">

        {/* MAIN CARD */}
        <div className="bg-white rounded-[40px] overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.08)]">

          <div className="grid lg:grid-cols-[420px_1fr]">

            {/* LEFT SIDEBAR */}
            <div className="bg-black text-white p-8 md:p-10">

              {/* AGENT IMAGE */}
              <div className="flex flex-col items-center text-center">

                <img
                  src={agent.image}
                  alt={agent.name}
                  className="w-44 h-44 rounded-full object-cover border-4 border-white/20 shadow-2xl"
                />

                <h1 className="text-4xl font-black mt-6">
                  {agent.name}
                </h1>

                <p className="text-gray-300 mt-2 text-lg">
                  {t("agent.premiumAgent")}
                </p>

                {/* REVIEW */}
                <div className="mt-6 bg-white/10 px-6 py-4 rounded-3xl w-full">

                  <h2 className="text-3xl font-bold">
                    ⭐ {agent.review || 4.9}
                  </h2>

                  <p className="text-gray-300 mt-1">
                    {t("agent.clientReviews")}
                  </p>

                </div>

              </div>

              {/* CONTACT INFO */}
              <div className="mt-10 space-y-5">

                <div className="bg-white/10 rounded-2xl p-5">

                  <p className="text-gray-400 text-sm">
                    {t("agent.contactNumber")}
                  </p>

                  <h3 className="text-xl font-semibold mt-1">
                    {agent.number}
                  </h3>

                </div>

                <div className="bg-white/10 rounded-2xl p-5">

                  <p className="text-gray-400 text-sm">
                    {t("agent.emailAddress")}
                  </p>

                  <h3 className="text-lg font-semibold mt-1 break-all">
                    {agent.email}
                  </h3>

                </div>

                <div className="bg-white/10 rounded-2xl p-5">

                  <p className="text-gray-400 text-sm">
                    {t("agent.locationLabel")}
                  </p>

                  <h3 className="text-xl font-semibold mt-1">
                    {agent.location}, {agent.state}
                  </h3>

                </div>

              </div>

              {/* SOCIAL BUTTONS */}
              <div className="mt-5 w-full p-5">
              <EditBtn id={agent._id} url={"/property_owner/editform"}/>
</div>
            </div>

            {/* RIGHT CONTENT */}
            <div className="p-6 md:p-10">

              {/* TOP */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

                <div>

                  <h2 className="text-5xl font-black text-gray-900">
                    {t("agent.aboutAgent")}
                  </h2>

                  <p className="text-gray-500 mt-3 text-lg">
                    {t("agent.aboutText")}
                  </p>

                </div>

                <div className="bg-[#f5f7fb] rounded-3xl px-8 py-5 text-center">

                  <h3 className="text-4xl font-black text-black">
                    {agentProperties.length}
                  </h3>

                  <p className="text-gray-500 mt-1">
                    {t("agent.propertiesListed")}
                  </p>

                </div>

              </div>

              {/* DESCRIPTION */}
              <div className="mt-10 bg-[#f8fafc] rounded-[30px] p-8 border border-gray-100">

                <h3 className="text-3xl font-bold text-black mb-5">
                  {t("agent.descriptionHeading")}
                </h3>

                <p className="text-gray-600 leading-9 text-lg">
                  {agent.description || t("agent.descriptionFallback")}
                </p>

              </div>

              {/* PROPERTY LIST */}
              <div className="mt-12">

                <div className="flex items-center justify-between mb-8">

                  <h2 className="text-4xl font-black text-black">
                    {t("agent.propertyList")}
                  </h2>

                  <span className="bg-black text-white px-5 py-2 rounded-full text-sm">
                    {t("agent.propertiesCount", { count: agentProperties.length })}
                  </span>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                  {agentProperties.map((item) => (

                    <div
                      key={item._id}
                      className="relative group bg-white border border-gray-200 rounded-[30px] overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                    >

                      {/* IMAGE */}
                      <div className="overflow-hidden">

                        <PropertyCardMedia property={item} baseUrl={ImgUrl} className="aspect-[4/3] w-full" />

                      </div>

                      {/* CONTENT */}
                      <div className="p-2">

                        
                          <h3 className=" text-center text-2xl font-bold text-black">
                            {item.name}
                          </h3>

                      
                        <div className="absolute top-3 left-3 flex items-center gap-3 z-10">

  <span className="bg-black/80 backdrop-blur-sm text-white px-4 py-2 rounded-xl text-sm font-medium">
    {item.type}
  </span>

  <span className="bg-white/90 backdrop-blur-sm text-black px-4 py-2 rounded-xl text-sm font-bold shadow-md">
    ₹ {Number(item.price).toLocaleString("en-IN")}
  </span>

</div>
                        {/* <p className="text-gray-500 mt-4 line-clamp-2">
                          {item.description}
                        </p> */}

                        {/* INFO */}
                        <div className="grid grid-cols-2 gap-4 mt-6">

                          <div className="bg-[#f8fafc] rounded-2xl p-4">

                            <p className="text-gray-500 text-sm">
                              Property Type
                            </p>

                            <h4 className="font-bold mt-1">
                              {item.propertyType}
                            </h4>

                          </div>

                          <div className="bg-[#f8fafc] rounded-2xl p-1">

                            <p className="text-gray-">
                              Location
                            </p>

                            <h4 className="font-bold mt-1">
                              {item.location}
                            </h4>

                          </div>

                        </div>

                        {/* PRICE */}
                        <div className=" flex items-center justify-between mt-1">

                          <span
                            className={`px-5 py-2.5 rounded-xl text-sm font-semibold border ${
                              item.status
                                ? "bg-green-500/10 text-green-600 border-green-500"
                                : "bg-red-500/10 text-red-500 border-red-500/20"
                            }`}
                          >
                            {item.status ? "Active" : "Inactive"}
                          </span>
                          <Link href={`/agent/${item._id}`}>
                          <button className="cursor-pointer bg-black text-white px-6 py-3 rounded-2xl font-semibold hover:bg-gray-800 transition-all duration-300">
                            {t("agent.view")}
                          </button>
                          </Link>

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
  )
}
