"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import {
  MapPin,
  BedDouble,
  Bath,
  Square,
  IndianRupee,
  Home,
  BadgeCheck,
  Star,
} from "lucide-react";
import PropertyMedia from "@/components/web/PropertyMedia";

export default function OwnerView({ Property }) {
  const { id, email } = useParams();
  // console.log(id)

  const data = Property.data || [];
  const ImgUrl = Property.imgUrl;

  const Main = data?.find((d) => d._id === id);
  // console.log(Main,"Main Data")

  if (!Main) {
    return (
      <div className="min-h-screen flex justify-center items-center text-2xl text-gray-500">
        Property Not Found
      </div>
    );
  }

  const mediaPath = (value) => /^https?:\/\//i.test(value || "") ? value : `${ImgUrl}front_image/${value}`;

  const otherImages = Array.isArray(Main.other_image)
    ? Main.other_image
    : [];

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 py-10 px-5">
      <div className="max-w-7xl mx-auto">

        {/* Top */}

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Images */}

          <div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border bg-[#171a1f] shadow-xl sm:aspect-[16/11] lg:aspect-[4/3]">

              <PropertyMedia
                src={mediaPath(Main.front_image)}
                alt={Main.location}
                loading="eager"
                className="absolute inset-0 h-full w-full bg-[#171a1f] object-contain"
              />

            </div>

            {otherImages.length > 0 && (
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">

                {otherImages.map((img, index) => (
                  <div key={`${img}-${index}`} className="aspect-[4/3] overflow-hidden rounded-2xl border bg-[#171a1f] shadow">
                    <PropertyMedia
                      src={mediaPath(img)}
                      alt={`${Main.name} image ${index + 2}`}
                      className="h-full w-full object-contain"
                    />
                  </div>
                ))}

              </div>
            )}

            {Main.property_video && (
              <section className="mt-5 overflow-hidden rounded-2xl border bg-white shadow-xl">
                <h2 className="px-4 pt-4 font-semibold text-gray-900">Property video</h2>
                <video src={Main.property_video} controls playsInline preload="metadata" className="mt-3 aspect-video w-full bg-black object-contain" aria-label={`${Main.name} property video`} />
              </section>
            )}

          </div>

          {/* Right */}

          <div>

            <div className="flex flex-wrap gap-3 mb-5">

              <span className="px-5 py-2 rounded-full bg-black text-white text-sm font-semibold">
                {Main.type}
              </span>

              <span className="px-5 py-2 rounded-full bg-blue-100 text-blue-700 font-semibold">
                {Main.propertyType}
              </span>

              {Main.status && (
                <span className="px-5 py-2 rounded-full bg-green-100 text-green-700 flex items-center gap-2 font-semibold">
                  <BadgeCheck size={18} />
                  Available
                </span>
              )}

              {Main.is_top && (
                <span className="px-5 py-2 rounded-full bg-yellow-100 text-yellow-700 flex items-center gap-2 font-semibold">
                  <Star size={18} />
                  Featured
                </span>
              )}

            </div>

            <h1 className="text-5xl font-black text-gray-900 leading-tight">
              {Main.location}
            </h1>

            <div className="flex items-center gap-2 text-gray-500 mt-4 text-lg">

              <MapPin size={20} />

              {Main.city}, {Main.state}

            </div>

            <p className="mt-8 text-gray-600 leading-8 text-lg">
              {Main.description}
            </p>

            {/* Price */}

            <div className="mt-10 bg-white rounded-3xl shadow-lg border p-8">

              <p className="text-gray-500 mb-2">
                Property Price
              </p>

              <h2 className="text-5xl font-black flex items-center gap-2 text-green-600">

                <IndianRupee size={42} />

                {Number(Main.price).toLocaleString("en-IN")}

              </h2>

            </div>

            {/* Property Details */}

            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-8">

              <div className="bg-white rounded-2xl p-5 shadow border text-center">

                <BedDouble
                  className="mx-auto text-blue-600"
                  size={34}
                />

                <p className="mt-3 text-gray-500">
                  Bedrooms
                </p>

                <h3 className="font-bold text-2xl">
                  {Main.bad}
                </h3>

              </div>

              <div className="bg-white rounded-2xl p-5 shadow border text-center">

                <Bath
                  className="mx-auto text-cyan-600"
                  size={34}
                />

                <p className="mt-3 text-gray-500">
                  Bathrooms
                </p>

                <h3 className="font-bold text-2xl">
                  {Main.bath}
                </h3>

              </div>

              <div className="bg-white rounded-2xl p-5 shadow border text-center">

                <Square
                  className="mx-auto text-green-600"
                  size={34}
                />

                <p className="mt-3 text-gray-500">
                  Area
                </p>

                <h3 className="font-bold text-2xl">
                  {Main.area}
                </h3>

              </div>

              <div className="bg-white rounded-2xl p-5 shadow border text-center">

                <Home
                  className="mx-auto text-orange-600"
                  size={34}
                />

                <p className="mt-3 text-gray-500">
                  Type
                </p>

                <h3 className="font-bold">
                  {Main.propertyType}
                </h3>

              </div>

            </div>

            {/* Owner */}

            <div className="bg-white shadow-lg border rounded-3xl p-6 mt-8">

              <h3 className="text-xl font-bold mb-5">
                Property Information
              </h3>

              <div className="grid md:grid-cols-2 gap-5">

                {/* <div>
                  <p className="text-gray-500">Agent</p>
                  <h4 className="font-semibold">{Main.agent}</h4>
                </div> */}

                <div>
                  <p className="text-gray-500">State</p>
                  <h4>{Main.state}</h4>
                </div>

                <div>
                  <p className="text-gray-500">City</p>
                  <h4>{Main.city}</h4>
                </div>

              </div>

            </div>

            <div className="mt-10">
              <Link
                href={`/property_owner/main/${encodeURIComponent(decodeURIComponent(email || ""))}`}
                className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#b99a5a] px-6 py-3 font-bold text-slate-950 transition hover:bg-[#dfc98f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8f7138]"
              >
                Back to my dashboard
              </Link>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
