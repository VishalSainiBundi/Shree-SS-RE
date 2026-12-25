import Link from "next/link";
import StatusBtn from "@/components/statusBtn";
import DeleteBtn from "@/components/deleteBtn";
import getProperty from "@/api_calls/getproperty";
import { Search, Plus, Home, Star, Users } from "lucide-react";

export default async function AdminPropertiesPage() {
  const propertiesData = await getProperty();
  const properties = propertiesData?.data || [];
  const ImgUrl = propertiesData?.imgUrl || propertiesData?.ImgUrl || "";

  const totalProperties = properties.length;

  const activeProperties = properties.filter(
    (item) => item.status
  ).length;

  const topProperties = properties.filter(
    (item) => item.is_top
  ).length;

  const totalOwners = [
    ...new Set(properties.map((item) => item.owner)),
  ].length;

  const stats = [
    {
      title: "Total Properties",
      value: totalProperties,
      icon: <Home size={28} />,
      bg: "bg-blue-50",
      text: "text-blue-600",
    },
    {
      title: "Active Listings",
      value: activeProperties,
      icon: <Star size={28} />,
      bg: "bg-green-50",
      text: "text-green-600",
    },
    {
      title: "Top Properties",
      value: topProperties,
      icon: <Star size={28} />,
      bg: "bg-purple-50",
      text: "text-purple-600",
    },
    {
      title: "Property Owners",
      value: totalOwners,
      icon: <Users size={28} />,
      bg: "bg-orange-50",
      text: "text-orange-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Header */}
      <div className="sticky top-0 z-20 backdrop-blur-xl bg-white/80 border-b border-slate-200">
        <div className="max-w-[1600px] mx-auto px-4 md:px-8 py-5">
          <div className="flex flex-col lg:flex-row justify-between gap-5">
            <div>
              <h1 className="text-4xl md:text-5xl font-black text-slate-900">
                Property Dashboard
              </h1>

              <p className="text-slate-500 mt-2 text-lg">
                Manage all listed properties, owners and agents
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative">
                <Search
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  placeholder="Search properties..."
                  className="pl-12 pr-5 py-4 w-full sm:w-80 rounded-2xl bg-white border border-slate-200 shadow-sm outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <button className="flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition">
                <Plus size={18} />
                Add Property
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-4 md:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-5 mb-10">
          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-6 shadow-lg border border-slate-100 hover:shadow-xl transition-all"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-slate-500 text-sm">
                    {item.title}
                  </p>

                  <h2 className="text-4xl font-black text-slate-900 mt-3">
                    {item.value}
                  </h2>
                </div>

                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center ${item.bg} ${item.text}`}
                >
                  {item.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Properties */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
          {properties.map((property) => (
            <div
              key={property._id}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={`${ImgUrl}front_image/${property.front_image}`}
                  alt={property.name}
                  className="w-full h-60 object-cover group-hover:scale-105 transition-transform duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                {/* Type & Price */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-white text-slate-800 text-xs font-semibold shadow">
                    {property.propertyType}
                  </span>

                  <span className="px-3 py-1 rounded-full bg-blue-600 text-white text-sm font-semibold shadow">
                    ₹ {property.price}
                  </span>
                </div>

                {/* Property Name */}
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-lg font-bold text-white">
                    {property.name}
                  </h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 flex flex-col flex-1">
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-slate-50 rounded-2xl p-3">
                    <p className="text-xs text-slate-400">Agent</p>
                    <p className="font-semibold text-slate-800 truncate">
                      {property.agent}
                    </p>
                  </div>

                  <div className="bg-slate-50 rounded-2xl p-3">
                    <p className="text-xs text-slate-400">Owner</p>
                    <p className="font-semibold text-slate-800 truncate">
                      {property.owner}
                    </p>
                  </div>
                </div>

                <div className="mt-3">
                  <div className="bg-slate-50 rounded-2xl p-3">
                    <p className="text-xs text-slate-400">Location</p>
                    <p className="font-semibold text-slate-800 truncate">
                      {property.location}, {property.city}, {property.state}
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="grid grid-cols-2 gap-2">
                    <StatusBtn
                      status={property.status}
                      id={property._id}
                      flag="0"
                      lable="status"
                      url="property/"
                    />

                    <StatusBtn
                      status={property.is_top}
                      id={property._id}
                      flag="1"
                      lable="is_top"
                      url="property/"
                    />
                  </div>

                  {/* View, edit and delete actions */}
                  <div className="grid grid-cols-3 gap-2 mt-3">
                    <Link
                      href={`/view/${property._id}`}
                      className="h-11 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium transition flex items-center justify-center"
                    >
                      View
                    </Link>

                    <Link href={`/admin/edit/property/${property._id}`} className="h-11 rounded-xl bg-blue-50 text-blue-700 font-medium transition flex items-center justify-center hover:bg-blue-100">
                      Edit
                    </Link>

                    <DeleteBtn
                      id={property._id}
                      url="property/"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {properties.length === 0 && (
          <div className="bg-white rounded-3xl p-16 text-center shadow-md border border-slate-200">
            <div className="text-6xl mb-4">🏠</div>

            <h2 className="text-3xl font-bold text-slate-800">
              No Properties Found
            </h2>

            <p className="text-slate-500 mt-3">
              Start by adding your first property.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
