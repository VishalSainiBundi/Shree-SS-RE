"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  MapPin,
  BedDouble,
  Bath,
  Square,
  Building2,
  Home,
  Heart,
  Share2,
  Phone,
  Mail,
  Award,
  MessageCircle,
  User,
  Users,
  Star,
  BadgeCheck,
  Tag,
  Layers,
} from "lucide-react";

export default function OwnerView({ Property, agent }) {
  // console.log(agent,"AgentCon")
  const { property_id } = useParams();



  const data = Property?.data || [];
  const imgUrl = Property?.imgUrl || "";
console.log(data,"proprrtty")
  const property = data.find((item) => item._id === property_id);
  console.log(property,"ata")

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="text-center">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-r from-red-500 to-red-600 flex items-center justify-center">
            <Home className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-4xl font-bold text-gray-800">Property Not Found</h2>
          <p className="text-gray-500 mt-2">The property you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  // Find agent details from agent array
  const agentData = agent?.find((item) => item.name === property.agent);

  const images = [property.front_image, ...(property.other_image || [])].filter(Boolean);

  const imagePath = (img) => {
    if (!img) return "";
    return img.startsWith("http") ? img : `${imgUrl}front_image/${img}`;
  };

  const [selectedImage, setSelectedImage] = useState(images[0]);
  const [isLiked, setIsLiked] = useState(false);

  // All property data in one place
  const propertyInfo = {
    specifications: [
      { icon: BedDouble, label: "Bedrooms", value: property.bad || 0 },
      { icon: Bath, label: "Bathrooms", value: property.bath || 0 },
      { icon: Square, label: "Area", value: `${property.area} Sq.ft` },
      { icon: Building2, label: "Type", value: property.propertyType },
    ],
    details: [
      { label: "Property Type", value: property.type },
      { label: "Listing Type", value: property.propertyType },
      { label: "Location", value: property.location },
      { label: "City", value: property.city },
      { label: "State", value: property.state },
      { label: "Area", value: `${property.area} Sq.ft` },
      { label: "Bedrooms", value: property.bad },
      { label: "Bathrooms", value: property.bath },
    ],
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          {["Home", "Properties"].map((item, index) => (
            <span key={index} className="flex items-center gap-2">
              <Link href={index === 0 ? "/" : "/properties"} className="hover:text-[#a1844f] transition">
                {item}
              </Link>
              <span>›</span>
            </span>
          ))}
          <span className="text-gray-900 font-medium truncate max-w-xs">{property.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* LEFT - Image Gallery */}
          <div className="space-y-4">
            <div className="relative group overflow-hidden rounded-3xl shadow-2xl bg-[#fcfbf8]">
              <img
                src={imagePath(selectedImage)}
                alt={property.name}
                className="w-full h-[500px] lg:h-[600px] object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Type & Listing Type Badges */}
             <div className="absolute top-6 left-6 flex flex-col gap-2">
  {property.type && (
    <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#a1844f]/90 backdrop-blur-sm text-white text-sm font-semibold rounded-full shadow-lg">
      <Tag className="w-3.5 h-3.5" />
      {property.type}
    </span>
  )}
  {property.propertyType && (
    <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600/90 backdrop-blur-sm text-white text-sm font-semibold rounded-full shadow-lg">
      <Layers className="w-3.5 h-3.5" />
      {property.propertyType}
    </span>
  )}
</div>



              {/* Image Counter */}
              {images.length > 1 && (
                <div className="absolute bottom-6 left-6 bg-[#24231e]/60 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium">
                  {images.indexOf(selectedImage) + 1} / {images.length}
                </div>
              )}
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="grid grid-cols-5 gap-3">
                {images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(img)}
                    className={`relative rounded-2xl overflow-hidden transition-all duration-300 ${
                      selectedImage === img
                        ? "ring-4 ring-blue-600 shadow-xl scale-95"
                        : "hover:ring-2 hover:ring-blue-400 hover:scale-105"
                    }`}
                  >
                    <img src={imagePath(img)} alt="" className="w-full h-24 object-cover" />
                    {selectedImage === img && <div className="absolute inset-0 bg-[#a1844f]/10" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT - Property Details */}
          <div className="space-y-6">
            {/* Title & Price */}
            <div className="bg-[#fcfbf8] rounded-3xl p-8 shadow-xl border border-[#e5e0d5]">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2 flex-1">
                  <h1 className="text-3xl font-bold text-gray-900 leading-tight">{property.name}</h1>
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin className="w-5 h-5 text-[#a1844f] flex-shrink-0" />
                    <span>{property.location}, {property.city}, {property.state}</span>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-sm text-gray-500 uppercase tracking-wider">Price</p>
                  <h2 className="text-4xl font-bold text-emerald-600">
                    ₹ {Number(property.price).toLocaleString("en-IN")}
                  </h2>
                </div>
              </div>
            </div>

            {/* Quick Specifications */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {propertyInfo.specifications.map((spec, index) => {
                const Icon = spec.icon;
                return (
                  <div key={index} className="bg-[#fcfbf8] rounded-2xl p-4 text-center shadow-lg border border-[#e5e0d5] hover:shadow-xl transition-shadow">
                    <Icon className="w-6 h-6 text-[#a1844f] mx-auto mb-1" />
                    <p className="text-xs text-gray-500 uppercase tracking-wider">{spec.label}</p>
                    <p className="font-semibold text-gray-900">{spec.value}</p>
                  </div>
                );
              })}
            </div>

            {/* Owner & Agent Cards */}
            <div className="grid grid-cols-2 gap-4">
              {/* Owner Card */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-5 border border-blue-100 shadow-lg">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-[#eeeae0] rounded-xl">
                    <User className="w-5 h-5 text-[#a1844f]" />
                  </div>
                  <h4 className="text-sm font-semibold text-gray-700">Owner</h4>
                </div>
                <p className="text-lg font-bold text-gray-900">{property.owner || "—"}</p>
                <div className="flex items-center gap-1 mt-1">
                  <BadgeCheck className="w-4 h-4 text-[#a1844f]" />
                  <span className="text-xs text-gray-500">Verified Owner</span>
                </div>
              </div>

              {/* Agent Card */}
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-5 border border-emerald-100 shadow-lg">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-emerald-100 rounded-xl">
                    <Users className="w-5 h-5 text-emerald-600" />
                  </div>
                  <h4 className="text-sm font-semibold text-gray-700">Agent</h4>
                </div>
                <p className="text-lg font-bold text-gray-900">{property.agent || "—"}</p>
                {agentData && (
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-xs text-gray-500">
                      {agentData.rating || "4.9"} ★ ({agentData.experience || "5+ yrs"})
                    </span>
                  </div>
                )}
              </div>
            </div>


            {/* Description */}
            <div className="bg-[#fcfbf8] rounded-3xl p-8 shadow-xl border border-[#e5e0d5]">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-[#a1844f]" />
                Description
              </h3>
              <p className="text-gray-600 leading-relaxed">{property.description}</p>
            </div>


           {/* Action Buttons */}
<div className="grid grid-cols-2 gap-4">
  <Link href={agentData?._id ? `/view/${property._id}/${agentData._id}?agentId=${agentData._id}` : "#"} className="w-full">
    <button className="flex items-center justify-center gap-3 w-full bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-900 hover:to-black text-white font-semibold py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-[1.02]">
      <Phone className="w-5 h-5" />
      Contact Agent
    </button>
  </Link>

  <Link href={`/view/${property._id}/visite`} className="w-full">
    <button className="flex items-center justify-center gap-3 w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-[1.02]">

      Book Visit
    </button>
  </Link>
</div>
          </div>
        </div>
      </div>
    </section>
  );
}