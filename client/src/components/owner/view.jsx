"use client";

import { useParams, useRouter } from "next/navigation";
import {
  MapPin,
  BedDouble,
  Bath,
  Square,
  IndianRupee,
  Home,
  Trash2,
  BadgeCheck,
  Star,
} from "lucide-react";
import { da } from "date-fns/locale";

export default function OwnerView({ Property }) {
  const { id } = useParams();
  const router = useRouter();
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

  const otherImages = Array.isArray(Main.other_image)
    ? Main.other_image
    : [];

  const handleDelete = () => {
    if (!confirm("Delete this property?")) return;

    // Call your delete API here


    // router.push("/owner/property");
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 py-10 px-5">
      <div className="max-w-7xl mx-auto">

        {/* Top */}

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Images */}

          <div>

            <div className="overflow-hidden rounded-3xl shadow-xl border bg-white">

              <img
                src={`${ImgUrl}front_image/${Main.front_image}`}
                alt={Main.location}
                className="w-full h-[520px] object-cover hover:scale-110 duration-700"
              />

            </div>

            {otherImages.length > 0 && (
              <div className="grid grid-cols-3 gap-4 mt-5">

                {otherImages.map((img, index) => (
                  <img
                    key={index}
                    src={img.startsWith("http") ? img : `${ImgUrl}front_image/${img}`}
                    alt=""
                    className="rounded-2xl h-32 w-full object-cover border shadow hover:scale-105 duration-300 cursor-pointer"
                  />
                ))}

              </div>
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

                <div>
                  <p className="text-gray-500">Owner</p>
                  <h4 className="font-semibold">{Main.owner}</h4>
                </div>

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

            {/* Delete */}

            <div className="mt-10">

              <button
                onClick={handleDelete}
                className="flex items-center justify-center gap-3 w-full md:w-auto bg-red-600 hover:bg-red-700 text-white px-10 py-4 rounded-2xl text-lg font-semibold shadow-xl duration-300"
              >
                <Trash2 size={22} />

                Delete Property

              </button>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
