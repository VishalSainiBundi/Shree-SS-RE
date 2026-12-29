"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import PropertyNotAvailable from "@/components/web/PropertyNotAvailable";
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
import { useTranslation } from "@/i18n/useTranslation";
import PropertyMedia from "@/components/web/PropertyMedia";

export default function OwnerView({ Property, agent }) {
  const { t } = useTranslation();
  // console.log(agent,"AgentCon")
  const { property_id } = useParams();



  const data = Property?.data || [];
  const imgUrl = Property?.imgUrl || "";

  const property = data.find((item) => item._id === property_id);

  // Inactive properties are filtered out by the backend, so they land here.
  if (!property) {
    return <PropertyNotAvailable />;
  }

  // Find agent details from agent array
  const agentData = agent?.find((item) => item.name === property.agent);

  const isVideo = (media) => /\.(mp4|webm|ogg|mov|m4v)(?:$|[?#])/i.test(media || "");
  const images = [property.front_image, ...(property.other_image || [])]
    .filter((media) => media && !isVideo(media))
    .slice(0, 4);
  const mainImage = images[0] || "";
  const additionalImages = images.slice(1, 4);
  const propertyVideo = property.property_video || (isVideo(property.front_image) ? property.front_image : "");

  const imagePath = (img) => {
    if (!img) return "";
    return img.startsWith("http") ? img : `${imgUrl}front_image/${img}`;
  };

  const [selectedImage, setSelectedImage] = useState(mainImage);
  const [isLiked, setIsLiked] = useState(false);

  // All property data in one place
  const propertyInfo = {
    specifications: [
      { icon: BedDouble, label: t("detail.bedrooms"), value: property.bad || 0 },
      { icon: Bath, label: t("detail.bathrooms"), value: property.bath || 0 },
      { icon: Square, label: t("detail.area"), value: `${property.area} ${t("common.sqft")}` },
      { icon: Building2, label: t("detail.type"), value: property.propertyType },
    ],
    details: [
      { label: t("detail.propertyType"), value: property.type },
      { label: t("detail.listingType"), value: property.propertyType },
      { label: t("detail.location"), value: property.location },
      { label: t("detail.city"), value: property.city },
      { label: t("detail.state"), value: property.state },
      { label: t("detail.area"), value: `${property.area} ${t("common.sqft")}` },
      { label: t("detail.bedrooms"), value: property.bad },
      { label: t("detail.bathrooms"), value: property.bath },
    ],
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          {["detail.bcHome", "detail.bcProperties"].map((key, index) => (
            <span key={key} className="flex items-center gap-2">
              <Link href={index === 0 ? "/" : "/properties"} className="hover:text-[#a1844f] transition">
                {t(key)}
              </Link>
              <span>›</span>
            </span>
          ))}
          <span className="text-gray-900 font-medium truncate max-w-xs">{property.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* LEFT - Image Gallery */}
          <div className="space-y-4">
            {selectedImage && <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] border border-[#c9ad6b]/25 bg-[#171611] shadow-[0_24px_70px_rgba(23,22,17,0.18)] sm:aspect-[16/11] lg:aspect-[4/3]">
              <PropertyMedia
                src={imagePath(selectedImage)}
                alt={property.name}
                loading="eager"
                className="absolute inset-0 h-full w-full bg-[#171611] object-contain"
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



              <div className="absolute bottom-5 left-5 rounded-full border border-white/20 bg-[#171611]/70 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#f8f4e9] backdrop-blur-md">
                Main view
              </div>
            </div>}

            {(additionalImages.length > 0 || propertyVideo) && (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
                {additionalImages.map((img, index) => (
                  <button
                    key={`${img}-${index}`}
                    onClick={() => setSelectedImage(img)}
                    className={`group relative overflow-hidden rounded-2xl border bg-[#171611] text-left shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                      selectedImage === img
                        ? "border-[#c9ad6b] ring-2 ring-[#c9ad6b]/35"
                        : "border-[#c9ad6b]/20 hover:border-[#c9ad6b]/70"
                    }`}
                  >
                    <PropertyMedia src={imagePath(img)} alt={`${property.name} image ${index + 1}`} className="aspect-[4/3] w-full bg-[#e8e4db] object-contain transition duration-300" />
                    <span className="absolute bottom-2 left-2 rounded-full bg-[#171611]/75 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#f8f4e9] backdrop-blur-sm">
                      View 0{index + 1}
                    </span>
                  </button>
                ))}

                {propertyVideo && (
                  <div className="relative overflow-hidden rounded-2xl border border-[#c9ad6b]/35 bg-[#171611] shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                    <video
                      src={imagePath(propertyVideo)}
                      controls
                      playsInline
                      preload="metadata"
                      className="aspect-[4/3] w-full bg-black object-contain"
                      aria-label={`${property.name} property video`}
                    />
                    <span className="pointer-events-none absolute left-2 top-2 rounded-full border border-white/20 bg-[#171611]/75 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#f8f4e9] backdrop-blur-sm">
                      Property film
                    </span>
                  </div>
                )}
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
                  <h4 className="text-sm font-semibold text-gray-700">{t("detail.owner")}</h4>
                </div>
                <p className="text-sm font-semibold text-gray-700">Verified property owner</p>
                <div className="flex items-center gap-1 mt-1">
                  <BadgeCheck className="w-4 h-4 text-[#a1844f]" />
                  <span className="text-xs text-gray-500">{t("detail.verifiedOwner")}</span>
                </div>
              </div>

              {/* Agent Card */}
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-5 border border-emerald-100 shadow-lg">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-emerald-100 rounded-xl">
                    <Users className="w-5 h-5 text-emerald-600" />
                  </div>
                  <h4 className="text-sm font-semibold text-gray-700">{t("detail.agent")}</h4>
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
                {t("detail.description")}
              </h3>
              <p className="text-gray-600 leading-relaxed">{property.description}</p>
            </div>


           {/* Action Buttons */}
<div className="grid grid-cols-2 gap-4">
  <Link href={agentData?._id ? `/view/${property._id}/${agentData._id}?agentId=${agentData._id}` : "/contect-dropdown"} className="flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-gray-800 to-gray-900 py-4 font-semibold text-white shadow-lg transition-all hover:scale-[1.02] hover:from-gray-900 hover:to-black hover:shadow-xl">
      <Phone className="w-5 h-5" />
      {t("detail.contactAgent")}
  </Link>

  <Link href={`/view/${property._id}/visite`} className="flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-600 py-4 font-semibold text-white shadow-lg transition-all hover:scale-[1.02] hover:from-blue-700 hover:to-cyan-700 hover:shadow-xl">
      {t("detail.bookVisit")}
  </Link>
</div>
          </div>
        </div>
      </div>
    </section>
  );
}
