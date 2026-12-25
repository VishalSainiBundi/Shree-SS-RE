"use client";

import { Bell, Search, Eye, Pencil, Trash2, Plus } from "lucide-react";

export default function PropertyOwnerDashboard() {
  const properties = [
    {
      id: 1,
      title: "Luxury Villa",
      location: "Jaipur, Rajasthan",
      price: "₹1.2 Cr",
      area: "2500 Sq.ft",
      bhk: "4 BHK",
      status: "Active",
      image:
        "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800",
    },
    {
      id: 2,
      title: "Modern Apartment",
      location: "Delhi",
      price: "₹75 Lac",
      area: "1400 Sq.ft",
      bhk: "3 BHK",
      status: "Pending",
      image:
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
    },
    {
      id: 3,
      title: "Premium Penthouse",
      location: "Gurgaon",
      price: "₹2.4 Cr",
      area: "3200 Sq.ft",
      bhk: "5 BHK",
      status: "Active",
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-30">
        <div className="max-w-7xl mx-auto h-20 px-4 md:px-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-800">
              My Properties
            </h1>
            <p className="text-gray-500 text-sm">
              Manage your property listings
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center bg-slate-100 rounded-xl px-4 py-2">
              <Search size={18} className="text-gray-500" />
              <input
                type="text"
                placeholder="Search property..."
                className="bg-transparent outline-none ml-2"
              />
            </div>

            <button className="relative p-2 rounded-xl hover:bg-slate-100">
              <Bell size={22} />
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500"></span>
            </button>

            <img
              src="https://i.pravatar.cc/100"
              alt="Profile"
              className="w-10 h-10 rounded-full object-cover"
            />
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-7xl mx-auto p-4 md:p-8">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <div className="bg-white rounded-3xl p-6 border border-slate-200">
            <p className="text-gray-500 text-sm">Total Properties</p>
            <h2 className="text-3xl font-bold text-blue-600 mt-2">128</h2>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200">
            <p className="text-gray-500 text-sm">Active Listings</p>
            <h2 className="text-3xl font-bold text-green-600 mt-2">94</h2>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200">
            <p className="text-gray-500 text-sm">Pending</p>
            <h2 className="text-3xl font-bold text-yellow-500 mt-2">12</h2>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200">
            <p className="text-gray-500 text-sm">Sold / Rented</p>
            <h2 className="text-3xl font-bold text-purple-600 mt-2">22</h2>
          </div>
        </div>

        {/* Top Action */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">
              Property Listings
            </h2>
            <p className="text-gray-500 text-sm">
              View and manage all your properties
            </p>
          </div>

          <button className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-medium transition">
            <Plus size={18} />
            Add Property
          </button>
        </div>

        {/* Property Cards */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {properties.map((property) => (
            <div
              key={property.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200 hover:shadow-xl transition-all duration-300"
            >
              <div className="relative">
                <img
                  src={property.image}
                  alt={property.title}
                  className="h-60 w-full object-cover"
                />

                <span
                  className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold ${
                    property.status === "Active"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {property.status}
                </span>
              </div>

              <div className="p-5">
                <h3 className="text-xl font-bold text-slate-800">
                  {property.title}
                </h3>

                <p className="text-gray-500 mt-1">
                  {property.location}
                </p>

                <h4 className="text-2xl font-bold text-blue-600 mt-4">
                  {property.price}
                </h4>

                <p className="text-gray-500 mt-1">
                  {property.area} • {property.bhk}
                </p>

                {/* Action Buttons */}
               <div className="flex gap-2 mt-5">
  {/* View Button */}
  <button className="flex-1 flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 py-3 rounded-xl font-medium transition-all duration-300">
    <Eye size={18} />
    <span>View</span>
  </button>

  {/* Edit Button */}
  <button className="flex-1 flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-xl font-medium transition-all duration-300">
    <Pencil size={18} />
    <span>Edit</span>
  </button>

  {/* Delete Button */}
  <button
    type="button"
    className="flex-1 flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-medium transition-all duration-300 shadow-sm hover:shadow-md"
  >
    <Trash2 size={18} className="text-gray-800" />
    <span className="text-gray-800">Delete</span>
  </button>
</div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}