"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

export default function AdminSingle_Agent({ agentData, propertyData }) {

  const params = useParams();
  const id = params.id;

const ImgUrl= propertyData.ImgUrl

  /* FIND AGENT */
  const agent = agentData.find(
    (item) => item._id == id
  );

  /* AGENT PROPERTY LIST */
  const agentProperties = propertyData.data.filter(
    (item) => item.agent == agent?.name
  );

  /* NOT FOUND */
  if (!agent) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f5f7fb]">
        <h1 className="text-5xl font-black text-black">
          Agent Not Found
        </h1>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-gradient-to-br from-[#f3f6fb] via-white to-[#eef2ff] py-10 md:py-16 px-4 md:px-8 overflow-hidden">

  <div className="max-w-7xl mx-auto">

    {/* MAIN CARD */}
    <div className="bg-white rounded-[40px] overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.08)] border border-gray-100">

      <div className="grid lg:grid-cols-[380px_1fr]">

        {/* LEFT SIDEBAR */}
        <div className="relative bg-black text-white p-6 md:p-8 overflow-hidden">

          {/* Glow */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-cyan-500/20 blur-[120px] rounded-full"></div>

          {/* AGENT */}
          <div className="relative z-10 flex flex-col items-center text-center">

            <div className="relative">

              <img
                src={agent.image}
                alt={agent.name}
                className="w-36 h-36 md:w-44 md:h-44 rounded-full object-cover border-4 border-white/20 shadow-2xl"
              />

              <div className="absolute bottom-2 right-2 w-5 h-5 rounded-full bg-green-500 border-4 border-black"></div>

            </div>

            <h1 className="text-3xl md:text-4xl font-black mt-5">
              {agent.name}
            </h1>

            <p className="text-gray-300 mt-2 text-base md:text-lg">
              Premium Property Agent
            </p>

            {/* REVIEW */}
            <div className="mt-7 bg-white/10 backdrop-blur-xl border border-white/10 px-6 py-5 rounded-[28px] w-full">

              <h2 className="text-4xl md:text-5xl font-black">
                ⭐ {agent.review || 4.9}
              </h2>

              <p className="text-gray-300 mt-2 text-sm">
                Client Reviews
              </p>

            </div>

          </div>

          {/* CONTACT */}
          <div className="relative z-10 mt-8 space-y-4">

            <div className="bg-white/10 border border-white/10 rounded-3xl p-5">

              <p className="text-gray-400 text-sm">
                Contact Number
              </p>

              <h3 className="text-lg md:text-xl font-bold mt-2 break-all">
                {agent.number}
              </h3>

            </div>

            <div className="bg-white/10 border border-white/10 rounded-3xl p-5">

              <p className="text-gray-400 text-sm">
                Email Address
              </p>

              <h3 className="text-sm md:text-base font-semibold mt-2 break-all">
                {agent.email}
              </h3>

            </div>

            <div className="bg-white/10 border border-white/10 rounded-3xl p-5">

              <p className="text-gray-400 text-sm">
                ID Proof
              </p>

              <h3 className="text-sm md:text-base font-semibold mt-2 break-all">
                {agent.Id_proof}
              </h3>

            </div>

            <div className="bg-white/10 border border-white/10 rounded-3xl p-5">

              <p className="text-gray-400 text-sm">
                Location
              </p>

              <h3 className="text-lg md:text-xl font-bold mt-2 break-words">
                {agent.location}, {agent.state}
              </h3>

            </div>

          </div>

          {/* SOCIAL */}
          <div className="relative z-10 grid grid-cols-2 gap-4 mt-8">

            <button className="bg-green-500 hover:bg-green-600 py-3 md:py-4 rounded-2xl font-bold transition-all duration-300 hover:scale-105">
              WhatsApp
            </button>

            <button className="bg-blue-500 hover:bg-blue-600 py-3 md:py-4 rounded-2xl font-bold transition-all duration-300 hover:scale-105">
              Twitter
            </button>

          </div>

        </div>

        {/* RIGHT CONTENT */}
        <div className="p-5 md:p-8 lg:p-10">

          {/* TOP */}
          <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">

            <div>

              <p className="text-cyan-500 uppercase tracking-[4px] text-xs md:text-sm font-bold">
                Agent Profile
              </p>

              <h2 className="text-4xl md:text-5xl font-black text-black mt-3 leading-tight">
                About Agent
              </h2>

            </div>

            {/* PROPERTY COUNT */}
            <div className="bg-[#f8fafc] border border-gray-200 rounded-[28px] px-8 py-6 text-center min-w-[220px] w-fit">

              <h3 className="text-4xl md:text-5xl font-black text-black">
                {agentProperties.length}
              </h3>

              <p className="text-gray-500 mt-2 text-sm">
                Properties Listed
              </p>

            </div>

          </div>

          {/* PROPERTY LIST */}
          <div className="mt-12">

            <div className="mb-10">

              <h2 className="text-4xl md:text-5xl font-black text-black">
                Property List
              </h2>

              <p className="text-gray-500 mt-3 text-base">
                Explore premium listed properties
              </p>

            </div>

            {/* GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-7">

              {agentProperties.map((item) => (

                <div
                  key={item._id}
                  className="group relative mt-4 gap-2 bg-gray-950 rounded-[32px] overflow-hidden border border-gray-200 hover:border-cyan-400/30 hover:shadow-[0_20px_70px_rgba(0,0,0,0.12)] transition-all duration-500 hover:-translate-y-2"
                >

                  {/* IMAGE */}
                  <div className="relative overflow-hidden">

                    <img
                      src={`${ImgUrl}img/property/front_image`}
                      alt={item.name}
                      className="w-full h-64 md:h-72 object-cover group-hover:scale-110 transition-all duration-700"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"></div>

                    {/* TYPE */}
                    <div className="absolute top-5 left-5 bg-white/15 backdrop-blur-xl border border-white/20 text-white px-4 py-2 rounded-full text-xs md:text-sm font-semibold shadow-lg">
                      {item.type}
                    </div>

                    {/* PRICE */}
                    <div className="absolute bottom-5 left-5 bg-black/70 backdrop-blur-xl px-5 py-3 rounded-2xl border border-white/10">

                      <p className="text-gray-300 text-[11px] uppercase tracking-wider">
                        Starting Price
                      </p>

                      <h2 className="text-xl md:text-2xl font-black text-white mt-1">
                        ₹ {Number(item.price).toLocaleString("en-IN")}
                      </h2>

                    </div>

                  </div>

                  {/* CONTENT */}
                  <div className="p-6">

                    {/* TITLE */}
                    <div>

                      <h3 className="text-2xl font-black text-gray-900 group-hover:text-cyan-600 transition-all duration-300 line-clamp-1">
                        {item.name}
                      </h3>

                      <p className="text-gray-500 mt-3 text-sm leading-7 line-clamp-2 min-h-[56px]">
                        {item.description}
                      </p>

                    </div>

                    {/* INFO BOX */}
                    <div className="grid grid-cols-2 gap-4 mt-7">

                      {/* PROPERTY TYPE */}
                      <div className="bg-[#f8fafc] rounded-2xl p-4 border border-gray-100 hover:border-cyan-200 transition-all">

                        <p className="text-gray-500 text-[11px] uppercase tracking-wider">
                          Property Type
                        </p>

                        <h4 className="font-black text-sm md:text-base text-black mt-2 line-clamp-1">
                          {item.propertyType}
                        </h4>

                      </div>

                      {/* LOCATION */}
                      <div className="bg-[#f8fafc] rounded-2xl p-4 border border-gray-100 hover:border-cyan-200 transition-all">

                        <p className="text-gray-500 text-[11px] uppercase tracking-wider">
                          Location
                        </p>

                        <h4 className="font-black text-sm md:text-base text-black mt-2 truncate">
                          {item.location}
                        </h4>

                      </div>

                    </div>

                    {/* BOTTOM */}
                    <div className="flex items-center justify-between mt-8">

                      {/* STATUS */}
                      <div className="flex items-center gap-2">

                        <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>

                        <span className="text-sm font-semibold text-gray-600">
                          Available
                        </span>

                      </div>

                      {/* BUTTON */}
                      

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