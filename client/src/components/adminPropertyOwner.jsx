// "use client"

// import { useParams,  } from "next/navigation"
//  const Adminpropertyowner=({Property, owner} )=>{
  
//   const params = useParams()
//     const decode = params.email
//     const email= decodeURIComponent(decode)
    
//   const agent = owner.find(
//     (d)=> d.email===email
    
//   )


"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  Home,
  IndianRupee,
  MapPin,
  User,
  Phone,
  Mail,
  BadgeCheck,
  Building2,
  HousePlus,
  CircleDollarSign,
  TrendingUp,
  CalendarDays,
} from "lucide-react";
import PropertyCardMedia from "@/components/web/PropertyCardMedia";
import { axiosApiInstance } from "@/helper/helper";

const Adminpropertyowner = ({ Property, owner }) => {
  const [visits, setVisits] = useState([]);
  const [visitsError, setVisitsError] = useState("");
  const [agentProperties, setAgentProperties] = useState([]);
  const [propertiesLoading, setPropertiesLoading] = useState(true);
  const ImgUrl = Property.imgUrl || Property.ImgUrl || "";
  const { email } = useParams();
  const decodedEmail = decodeURIComponent(email);

  useEffect(() => {
    let active = true;
    axiosApiInstance.get(`/user/owner-visits/${encodeURIComponent(decodedEmail)}`)
      .then(({ data }) => { if (active) setVisits(data.visits || []); })
      .catch((error) => { if (active) setVisitsError(error?.response?.data?.message || "Could not load visit bookings."); });
    axiosApiInstance.get("/property/mine")
      .then(({ data }) => { if (active) setAgentProperties(data?.data || []); })
      .catch(() => { if (active) setAgentProperties([]); })
      .finally(() => { if (active) setPropertiesLoading(false); });
    return () => { active = false; };
  }, [decodedEmail]);

  const agent = owner.find((item) => String(item.email || "").toLowerCase() === decodedEmail.toLowerCase());
  // Inactive owners are hidden from public data, so their portal shows a clear state.
  if (!agent) {
    return (
      <div className="min-h-screen bg-[#050816] text-white flex items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-4xl font-black">Owner Not Available</h1>
          <p className="text-gray-400 mt-3">
            This owner account is currently not available.
          </p>
        </div>
      </div>
    );
  }

  const totalValue = agentProperties.reduce(
    (sum, item) => sum + Number(item.price || 0),
    0
  );

  const available = agentProperties.filter(
    (item) => item.status === true || item.status === "true"
  );

  const inactive = agentProperties.filter(
    (item) => !(item.status === true || item.status === "true")
  );

  return (
    <div className="owner-dashboard min-h-screen bg-[#050816] text-white">

      <section className="mx-auto max-w-7xl px-6 pt-10">
        <div className="owner-visits-panel rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 md:p-8">
          <div className="mb-6 flex items-center gap-3">
            <CalendarDays className="text-amber-300" size={24} />
            <div>
              <h2 className="text-2xl font-semibold">Property Visit Bookings</h2>
              <p className="mt-1 text-sm text-[var(--muted)]">Visits scheduled for your listed properties</p>
            </div>
          </div>
          {visitsError ? <p className="text-sm text-rose-300">{visitsError}</p> : visits.length ? (
            <div className="grid gap-4 md:grid-cols-2">
              {visits.map((visit) => (
                <article key={visit._id} className="owner-visit-card rounded-2xl border border-[var(--line)] bg-[var(--surface-raised)] p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="owner-visit-accent font-semibold">{visit.propertyName || visit.propertyType || "Property visit"}</h3>
                      <p className="mt-1 text-sm text-[var(--foreground)]">{[visit.location, visit.city, visit.state].filter(Boolean).join(", ")}</p>
                    </div>
                    <time className="owner-visit-accent text-sm font-semibold">{new Date(visit.visitDate).toLocaleString()}</time>
                  </div>
                  <div className="mt-4 border-t border-[var(--line)] pt-4 text-sm text-[var(--foreground)]">
                    <p><span className="text-[var(--muted)]">Client:</span> {visit.name} · {visit.email}</p>
                    {visit.contact && <p className="mt-1"><span className="text-[var(--muted)]">Contact:</span> {visit.contact}</p>}
                    {visit.agentName && <p className="mt-1"><span className="text-[var(--muted)]">Agent:</span> {visit.agentName}</p>}
                  </div>
                </article>
              ))}
            </div>
          ) : <p className="text-sm text-white/55">No property visits booked yet.</p>}
        </div>
      </section>

      {/* HERO */}

      <div className="relative overflow-hidden">

        <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 via-blue-700 to-indigo-900"></div>

        <div className="absolute inset-0 bg-black/40"></div>

        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-cyan-500/20 blur-[120px]" />

        <div className="absolute -bottom-20 right-0 h-72 w-72 rounded-full bg-blue-500/20 blur-[120px]" />

        <div className="relative max-w-7xl mx-auto px-6 py-16">

          <div className="flex flex-col lg:flex-row items-center justify-between gap-10">

            {/* LEFT */}

            <div className="flex flex-col md:flex-row items-center gap-8">

              <div className="relative">

                <img
                  src={agent?.image || "/user.png"}
                  className="w-40 h-40 rounded-full border-[5px] border-white object-cover shadow-2xl"
                />

                <div className="absolute bottom-2 right-2 h-7 w-7 rounded-full bg-green-500 border-4 border-black"></div>

              </div>

              <div>

                <h1 className="text-5xl font-black tracking-wide">
                  {agent?.name}
                </h1>

                <p className="text-white/80 mt-3 flex items-center gap-2">

                  <Mail size={18} />

                  {agent?.email}

                </p>

                <div className="mt-5 inline-flex items-center gap-2 bg-yellow-400 text-black px-5 py-2 rounded-full font-bold">

                  <BadgeCheck size={18} />

                  Property Owner

                </div>

              </div>

            </div>

            {/* RIGHT */}

            <div className="grid grid-cols-2 gap-5">

              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 w-40">

                <Home className="text-cyan-400" size={30} />

                <h2 className="text-4xl font-black mt-4">

                  {agentProperties.length}

                </h2>

                <p className="text-gray-300 mt-2">
                  Properties
                </p>

              </div>

              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 w-40">

                <TrendingUp className="text-green-400" size={30} />

                <h2 className="text-4xl font-black mt-4">

                  {available.length}

                </h2>

                <p className="text-gray-300 mt-2">
                  Active
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* DASHBOARD */}

      <div className="max-w-7xl mx-auto px-6 py-10">

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">

          {/* CARD */}

          <div className="rounded-3xl bg-white/5 border border-white/10 p-7 hover:bg-white/10 duration-300">

            <div className="flex justify-between">

              <HousePlus className="text-cyan-400" size={38} />

              <span className="text-green-400 font-semibold">
                +12%
              </span>

            </div>

            <h2 className="text-5xl font-black mt-6">

              {agentProperties.length}

            </h2>

            <p className="text-gray-400 mt-2">
              Total Properties
            </p>

          </div>

          {/* CARD */}

          <div className="rounded-3xl bg-white/5 border border-white/10 p-7 hover:bg-white/10 duration-300">

            <div className="flex justify-between">

              <Building2 className="text-green-400" size={38} />

              <span className="text-green-400">
                Live
              </span>

            </div>

            <h2 className="text-5xl font-black mt-6">

              {available.length}

            </h2>

            <p className="text-gray-400 mt-2">
              Available
            </p>

          </div>

          {/* CARD */}

          <div className="rounded-3xl bg-white/5 border border-white/10 p-7 hover:bg-white/10 duration-300">

            <div className="flex justify-between">

              <CircleDollarSign
                className="text-red-400"
                size={38}
              />

              <span className="text-red-400">
                Hidden
              </span>

            </div>

            <h2 className="text-5xl font-black mt-6">

              {inactive.length}

            </h2>

            <p className="text-gray-400 mt-2">
              Inactive
            </p>

          </div>

          {/* CARD */}

          <div className="rounded-3xl bg-gradient-to-r from-cyan-500 to-blue-600 p-7 shadow-2xl">

            <IndianRupee size={40} />

            <h2 className="text-3xl font-black mt-5">

              ₹ {totalValue.toLocaleString()}

            </h2>

            <p className="mt-2 text-white/80">

              Portfolio Value

            </p>

          </div>

        </div>

                {/* ================= PERSONAL INFORMATION ================= */}

        <div className="grid lg:grid-cols-3 gap-8 mt-12">

          {/* LEFT */}

          <div className="lg:col-span-2 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8">

            <div className="flex items-center justify-between mb-8">

              <h2 className="text-3xl font-bold">
                Personal Information
              </h2>

<Link href={`/property_owner/editform/${agent._id}`}>
 <button className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-600 duration-300 font-semibold">
                Edit Profile
              </button>
</Link>
             

            </div>

            <div className="grid md:grid-cols-2 gap-6">

              {/* NAME */}

              <div className="bg-white/5 rounded-2xl p-5 border border-white/10">

                <div className="flex items-center gap-3 text-cyan-400">

                  <User size={20} />

                  <span className="text-sm uppercase tracking-wider">
                    Full Name
                  </span>

                </div>

                <h3 className="mt-4 text-xl font-semibold">
                  {agent?.name || "Not Available"}
                </h3>

              </div>

              {/* EMAIL */}

              <div className="bg-white/5 rounded-2xl p-5 border border-white/10">

                <div className="flex items-center gap-3 text-cyan-400">

                  <Mail size={20} />

                  <span className="text-sm uppercase tracking-wider">
                    Email
                  </span>

                </div>

                <h3 className="mt-4 break-all text-lg">
                  {agent?.email || "Not Available"}
                </h3>

              </div>

              {/* PHONE */}

              <div className="bg-white/5 rounded-2xl p-5 border border-white/10">

                <div className="flex items-center gap-3 text-cyan-400">

                  <Phone size={20} />

                  <span className="text-sm uppercase tracking-wider">
                    Contact Number
                  </span>

                </div>

                <h3 className="mt-4 text-xl">
                  {agent?.number || "Not Available"}
                </h3>

              </div>

              {/* ADDRESS */}

              <div className="bg-white/5 rounded-2xl p-5 border border-white/10">

                <div className="flex items-center gap-3 text-cyan-400">

                  <MapPin size={20} />

                  <span className="text-sm uppercase tracking-wider">
                    Address
                  </span>

                </div>

                <h3 className="mt-4 leading-7">
                  {agent?.address || "Not Available"}
                </h3>

              </div>

            </div>

          </div>

          {/* ================= RIGHT SIDEBAR ================= */}

          <div className="space-y-6">

            {/* Quick Actions */}

            <div className="rounded-3xl border border-white/10 bg-white/5 p-7">

              <h2 className="text-2xl font-bold mb-6">
                Quick Actions
              </h2>

              <div className="space-y-4">

                <Link href="/add_property" className="block w-full rounded-2xl bg-cyan-500 py-4 text-center font-bold transition duration-300 hover:bg-cyan-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300">
                  Add Property
                </Link>

                <Link href="/contect-dropdown" className="block w-full rounded-2xl bg-green-500 py-4 text-center font-bold transition duration-300 hover:bg-green-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-300">
                  Contact Support
                </Link>

                <button
                  type="button"
                  onClick={async () => {
                    const shareData = {
                      title: `${agent?.name || "Property owner"} | Shree SS Real Estate`,
                      text: `View ${agent?.name || "this property owner"}'s profile`,
                      url: window.location.href,
                    };

                    try {
                      if (navigator.share) {
                        await navigator.share(shareData);
                      } else if (navigator.clipboard?.writeText) {
                        await navigator.clipboard.writeText(shareData.url);
                        window.alert("Profile link copied to clipboard.");
                      } else {
                        window.prompt("Copy this profile link:", shareData.url);
                      }
                    } catch (error) {
                      if (error?.name !== "AbortError") {
                        window.alert("Unable to share this profile right now.");
                      }
                    }
                  }}
                  className="w-full rounded-2xl bg-blue-500 py-4 font-bold transition duration-300 hover:bg-blue-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300"
                >
                  Share Profile
                </button>

              </div>

            </div>

            {/* Account Summary */}

            <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500 to-blue-700 p-7">

              <h2 className="text-2xl font-bold">
                Account Summary
              </h2>

              <div className="mt-8 space-y-5">

                <div className="flex justify-between">

                  <span>Total Properties</span>

                  <span className="font-bold">
                    {agentProperties.length}
                  </span>

                </div>

                <div className="flex justify-between">

                  <span>Available</span>

                  <span className="font-bold text-green-300">
                    {available.length}
                  </span>

                </div>

                <div className="flex justify-between">

                  <span>Inactive</span>

                  <span className="font-bold text-red-300">
                    {inactive.length}
                  </span>

                </div>

                <div className="border-t border-white/20 pt-5 flex justify-between text-lg">

                  <span>Portfolio</span>

                  <span className="font-black">
                    ₹ {totalValue.toLocaleString()}
                  </span>

                </div>

              </div>

            </div>

          </div>

        </div>

              {/* ================= MY PROPERTIES ================= */}

      <div className="mt-16">

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-8">

          <div>

            <h2 className="text-4xl font-black">
              My Properties
            </h2>

            <p className="text-gray-400 mt-2">
              Manage all your listed premium properties.
            </p>

          </div>

         
        </div>

        {
          propertiesLoading ? (
            <div className="rounded-3xl border border-dashed border-white/20 bg-white/5 p-20 text-center text-gray-400">Loading your properties...</div>
          ) : agentProperties.length === 0 ?

          (
            <div className="rounded-3xl border border-dashed border-white/20 bg-white/5 p-20 text-center">

              <HousePlus size={70} className="mx-auto text-cyan-400"/>

              <h2 className="text-3xl font-bold mt-8">
                No Property Found
              </h2>

              <p className="text-gray-400 mt-4">
                Start by adding your first property.
              </p>

            </div>
          )

          :

          (

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

              {agentProperties.map((property) => (

                <div
                  key={property._id}
                  className="group rounded-3xl overflow-hidden bg-white/5 border border-white/10 hover:border-cyan-400 transition-all duration-500 hover:-translate-y-2"
                >

                  {/* IMAGE */}

                  <div className="relative overflow-hidden">

                    <PropertyCardMedia property={property} baseUrl={ImgUrl} className="aspect-[4/3] w-full" />

                    {/* STATUS */}

                    <span className={`pointer-events-none absolute left-5 top-5 z-30 rounded-full px-4 py-2 text-sm font-bold ${property.status ? "bg-green-500" : "bg-red-500"}`}>

                      {property.status ? "Active" : "Inactive"}

                    </span>

                    {/* PRICE */}

                    <div className="pointer-events-none absolute bottom-5 left-5 z-30 rounded-2xl bg-black/70 px-5 py-3 backdrop-blur-lg">

                      <p className="text-cyan-400 text-2xl font-black">

                        ₹ {Number(property.price).toLocaleString()}

                      </p>

                    </div>

                  </div>

                  {/* CONTENT */}

                  <div className="p-6">

                    <h2 className="text-2xl font-bold">

                      {property.name}

                    </h2>

                    <div className="flex items-center gap-2 mt-3 text-gray-400">

                      <MapPin size={18}/>

                      {property.location} <br/>
                      {property.city} {property.state}

                    </div>

                    {/* DETAILS */}

                    <div className="grid grid-cols-3 gap-4 mt-8">

                      <div className="rounded-2xl bg-white/5 p-4 text-center">

                        <p className="text-cyan-400 font-bold text-xl">

                          {property.bad}

                        </p>

                        <span className="text-gray-400 text-sm">

                          Bedroom

                        </span>

                      </div>

                      <div className="rounded-2xl bg-white/5 p-4 text-center">

                        <p className="text-cyan-400 font-bold text-xl">

                          {property.bath}

                        </p>

                        <span className="text-gray-400 text-sm">

                          Baths

                        </span>

                      </div>

                      <div className="rounded-2xl bg-white/5 p-4 text-center">

                        <p className="text-cyan-400 font-bold text-xl">

                          {property.area}

                        </p>

                        <span className="text-gray-400 text-sm">

                          Sqft

                        </span>

                      </div>

                    </div>

                    {/* BUTTONS */}

                    <div className="mt-8 grid grid-cols-2 gap-3">
                      <Link
                        href={`/property_owner/main/${encodeURIComponent(agent.email)}/${property._id}`}
                        className="owner-view-action inline-flex min-h-12 items-center justify-center rounded-xl border border-[#8f7138]/60 bg-transparent px-4 py-3 text-center font-semibold text-slate-900 transition hover:bg-amber-300 hover:text-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                      >
                        View
                      </Link>
                      <Link
                        href={`/property_owner/property/edit/${property._id}`}
                        className="inline-flex min-h-12 items-center justify-center rounded-xl bg-amber-300 px-4 py-3 text-center font-bold text-slate-950 transition hover:bg-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                      >
                        Edit
                      </Link>
                    </div>

                  </div>

                </div>

              ))}

            </div>

          )

        }

      </div>


            {/* ================= DASHBOARD FOOTER ================= */}

      <div className="grid xl:grid-cols-3 gap-8 mt-16">

        {/* Recent Activity */}

        <div className="xl:col-span-2 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8">

          <div className="flex items-center justify-between">

            <h2 className="text-3xl font-bold">
              Recent Activity
            </h2>

            <button className="text-cyan-400 hover:text-cyan-300">
              View All
            </button>

          </div>

          <div className="mt-8 space-y-6">

            {agentProperties.slice(0,5).map((property,index)=>(
              <div
                key={property._id}
                className="flex items-center gap-5 p-5 rounded-2xl bg-white/5 hover:bg-white/10 duration-300"
              >

                <div className="w-14 h-14 rounded-2xl bg-cyan-500 flex items-center justify-center text-xl font-bold">
                  {index+1}
                </div>

                <div className="flex-1">

                  <h3 className="font-bold text-lg">
                    {property.name}
                  </h3>

                  <p className="text-gray-400 text-sm mt-1">
                    {property.location}
                  </p>

                </div>

                <span className={`px-4 py-2 rounded-full text-sm font-semibold ${property.status ? "bg-green-500" : "bg-red-500"}`}>
                  {property.status ? "Active" : "Inactive"}
                </span>

              </div>
            ))}

          </div>

        </div>

        {/* Quick Summary */}

        <div className="rounded-3xl bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-700 p-8 shadow-2xl">

          <h2 className="text-3xl font-black">
            Dashboard Summary
          </h2>

          <p className="text-white/80 mt-3 leading-7">
            Monitor your property portfolio and account performance in one place.
          </p>

          <div className="mt-10 space-y-6">

            <div className="flex justify-between">

              <span>Total Properties</span>

              <span className="font-black">
                {agentProperties.length}
              </span>

            </div>

            <div className="flex justify-between">

              <span>Available</span>

              <span className="font-black">
                {available.length}
              </span>

            </div>

            <div className="flex justify-between">

              <span>Inactive</span>

              <span className="font-black">
                {inactive.length}
              </span>

            </div>

            <hr className="border-white/20"/>

            <div className="flex justify-between text-xl">

              <span>Portfolio Value</span>

              <span className="font-black">

                ₹ {totalValue.toLocaleString()}

              </span>

            </div>

          </div>

        </div>

      </div>

      {/* ================= FOOTER ================= */}

      <div className="mt-20 border-t border-white/10 pt-10 pb-10">

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          <div>

            <h2 className="text-3xl font-black">
              Shree SS Real Estate
            </h2>

            <p className="text-gray-400 mt-3">
              Premium Property Management Dashboard
            </p>

          </div>

          {/* <div className="flex gap-4">

            <button className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-600 duration-300 font-semibold">
              Add Property
            </button>

            <button className="px-6 py-3 rounded-xl border border-white/20 hover:bg-white/10 duration-300 font-semibold">
              Edit Profile
            </button>

          </div> */}

        </div>

      </div>

    </div>
    </div>
  )
}

export default Adminpropertyowner
