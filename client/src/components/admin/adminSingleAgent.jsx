"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import PropertyCardMedia from "@/components/web/PropertyCardMedia";
import PropertyMedia from "@/components/web/PropertyMedia";
import UserAvatar from "@/components/web/UserAvatar";
import StatusBtn from "@/components/statusBtn";

export default function AdminSingle_Agent({ agentData, propertyData }) {
  const ImgUrl = propertyData.imgUrl || propertyData.ImgUrl || "";

  const params = useParams();
  const id = params.id;
  const [selectedIndex, setSelectedIndex] = useState(-1);


  /* FIND AGENT */
  const agent = agentData.find(
    (item) => item._id == id
  );

  /* AGENT PROPERTY LIST */
  const agentProperties = propertyData.data.filter(
    (item) => item.agent == agent?.name
  );
  const selectedProperty = selectedIndex >= 0 ? agentProperties[selectedIndex] : null;
  const selectedImageUrl = (value) => {
    if (!value) return "";
    if (/^https?:\/\//i.test(value)) return value;
    return `${ImgUrl}${String(ImgUrl).endsWith("/") ? "" : "/"}front_image/${value}`;
  };

  useEffect(() => {
    if (!selectedProperty) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setSelectedIndex(-1);
      if (event.key === "ArrowLeft") setSelectedIndex((index) => Math.max(0, index - 1));
      if (event.key === "ArrowRight") setSelectedIndex((index) => Math.min(agentProperties.length - 1, index + 1));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProperty, agentProperties.length]);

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

              <UserAvatar
                src={agent.image}
                name={agent.name}
                className="h-36 w-36 rounded-full border-4 border-white/20 shadow-2xl md:h-44 md:w-44"
                imageClassName="rounded-full"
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
                  className="group relative mt-4 flex h-full flex-col overflow-hidden rounded-[32px] border border-[#e5e0d5] bg-[#fcfbf8] text-slate-900 shadow-md transition-all duration-500 hover:-translate-y-2 hover:border-[#b99a5a]/45 hover:shadow-[0_20px_70px_rgba(0,0,0,0.12)]"
                >

                  {/* IMAGE */}
                  <div className="relative overflow-hidden">

                    <PropertyCardMedia property={item} baseUrl={ImgUrl} fit="contain" className="aspect-[4/3] w-full" />

                    {/* TYPE */}
                    <div className="pointer-events-none absolute left-5 top-5 z-30 rounded-full border border-white/25 bg-[#171a1e]/80 px-4 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-xl md:text-sm">
                      {item.type}
                    </div>

                    {/* PRICE */}
                    <div className="pointer-events-none absolute bottom-5 left-5 z-30 flex h-24 w-[210px] max-w-[calc(100%-2.5rem)] flex-col items-start justify-center rounded-2xl border border-white/15 bg-[#11100e]/90 px-5 py-3 shadow-xl backdrop-blur-xl">

                      <p className="text-white/75 text-[11px] uppercase tracking-wider">
                        Starting Price
                      </p>

                      <h2 className="mt-1 w-full truncate whitespace-nowrap text-xl font-black text-[#fff] md:text-2xl">
                        ₹ {Number(item.price).toLocaleString("en-IN")}
                      </h2>

                    </div>

                  </div>

                  {/* CONTENT */}
                  <div className="flex flex-1 flex-col p-5">

                    {/* TITLE */}
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="line-clamp-2 font-serif text-2xl font-bold text-gray-900 transition-all duration-300 group-hover:text-[#8f7138]">
                        {item.name}
                      </h3>
                      <span className="shrink-0 rounded-full border border-[#b99a5a]/35 bg-[#f5f0e4] px-3 py-1.5 text-xs font-semibold text-[#765c2c]">
                        {item.type || "Listing"}
                      </span>
                    </div>

                    <p className="mt-3 line-clamp-3 min-h-[4.5rem] text-sm leading-6 text-gray-600">
                      {item.description || "No property description provided."}
                    </p>

                    <div className="mt-auto flex w-full flex-nowrap items-center justify-between gap-2 pt-6">
                      <button
                        type="button"
                        onClick={() => setSelectedIndex(agentProperties.findIndex((property) => property._id === item._id))}
                        className="inline-flex h-10 min-w-0 flex-1 items-center justify-center whitespace-nowrap rounded-xl bg-[#24231e] px-2 text-[9px] font-semibold uppercase tracking-[0.04em] text-white transition hover:bg-[#8f7138] sm:text-[10px]"
                      >
                        View details
                      </button>
                      <StatusBtn status={item.status} id={item._id} flag="0" lable="status" url="property/" tableCell={false} />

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

      {selectedProperty && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-[#11110f]/80 p-3 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedProperty.name} property details`}
          onClick={() => setSelectedIndex(-1)}
        >
          <div className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-3xl bg-[#fcfbf8] text-slate-900 shadow-2xl" onClick={(event) => event.stopPropagation()}>
            <button type="button" onClick={() => setSelectedIndex(-1)} aria-label="Close property details" className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-[#171611]/75 text-white backdrop-blur transition hover:bg-[#8f7138]">
              <X size={19} />
            </button>

            <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
              <div className="bg-[#171611]">
                <PropertyMedia src={selectedImageUrl(selectedProperty.front_image)} alt={selectedProperty.name || "Property"} loading="eager" className="aspect-[4/3] w-full bg-[#171611] object-contain lg:aspect-auto lg:h-full lg:min-h-[460px]" />
              </div>

              <div className="p-5 sm:p-8">
                <div className="flex items-start justify-between gap-4 pr-10">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8f7138]">Property {selectedIndex + 1} of {agentProperties.length}</p>
                    <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight">{selectedProperty.name}</h2>
                  </div>
                  <span className="shrink-0 rounded-full border border-[#b99a5a]/35 bg-[#f5f0e4] px-3 py-1.5 text-xs font-semibold text-[#765c2c]">{selectedProperty.type || "Listing"}</span>
                </div>

                <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-gray-600">{selectedProperty.description || "No property description provided."}</p>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {[
                    ["Price", selectedProperty.price ? `${String.fromCharCode(8377)} ${Number(selectedProperty.price).toLocaleString("en-IN")}` : "Not listed"],
                    ["Property type", selectedProperty.propertyType || "—"],
                    ["Owner", selectedProperty.owner || "—"],
                    ["Locality", selectedProperty.location || "—"],
                    ["City", selectedProperty.city || "—"],
                    ["State", selectedProperty.state || "—"],
                    ["Bedrooms", selectedProperty.bad ?? "—"],
                    ["Bathrooms", selectedProperty.bath ?? "—"],
                    ["Area", selectedProperty.area ? `${selectedProperty.area} sq ft` : "—"],
                    ["Status", selectedProperty.status ? "Active" : "Inactive"],
                  ].map(([label, value]) => (
                    <div key={label} className="min-w-0 rounded-xl border border-[#e8e2d6] bg-[#f7f6f2] px-3.5 py-3">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-gray-500">{label}</p>
                      <p className="mt-1.5 break-words text-sm font-semibold text-gray-900">{value}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex items-center justify-between gap-3 border-t border-[#e8e2d6] pt-5">
                  <button type="button" onClick={() => setSelectedIndex((index) => Math.max(0, index - 1))} disabled={selectedIndex === 0} className="inline-flex items-center gap-1 rounded-xl border border-[#d9d1c1] px-4 py-2.5 text-sm font-semibold text-[#554d3c] transition hover:bg-[#f2ecdd] disabled:cursor-not-allowed disabled:opacity-40">
                    <ChevronLeft size={17} /> Previous
                  </button>
                  <span className="text-xs font-medium text-gray-500">{selectedIndex + 1} / {agentProperties.length}</span>
                  <button type="button" onClick={() => setSelectedIndex((index) => Math.min(agentProperties.length - 1, index + 1))} disabled={selectedIndex === agentProperties.length - 1} className="inline-flex items-center gap-1 rounded-xl bg-[#24231e] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#8f7138] disabled:cursor-not-allowed disabled:opacity-40">
                    Next <ChevronRight size={17} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
</section>
  );
}
