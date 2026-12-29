import Link from "next/link";
import StatusBtn from "@/components/statusBtn";
import DeleteBtn from "@/components/deleteBtn";
import getAdminProperty from "@/api_calls/getAdminProperty";
import { Search, Plus, Home, Star, Users, MapPin, BedDouble, Bath, Ruler, ArrowUpRight } from "lucide-react";
import PropertyCardMedia from "@/components/web/PropertyCardMedia";

const statusFilters = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "inactive", label: "Inactive" },
];

export default async function AdminPropertiesPage({ searchParams }) {
  const query = (await searchParams) || {};
  const statusFilter = query.status || "all";

  // Admin endpoint: returns every property, Active and Inactive.
  const propertiesData = await getAdminProperty();
  const properties = propertiesData?.data || [];
  const ImgUrl = propertiesData?.imgUrl || propertiesData?.ImgUrl || "";

  const totalProperties = properties.length;

  const activeProperties = properties.filter(
    (item) => item.status
  ).length;

  const inactiveProperties = totalProperties - activeProperties;

  const topProperties = properties.filter(
    (item) => item.is_top
  ).length;

  const totalOwners = [
    ...new Set(properties.map((item) => item.owner)),
  ].length;

  const visibleProperties = properties.filter((item) =>
    statusFilter === "active"
      ? item.status
      : statusFilter === "inactive"
      ? !item.status
      : true
  );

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
      title: "Inactive Listings",
      value: inactiveProperties,
      icon: <Star size={28} />,
      bg: "bg-red-50",
      text: "text-red-600",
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

              <Link
                href="/add_property"
                className="flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition"
              >
                <Plus size={18} />
                Add Property
              </Link>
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

        {/* Admin session notice */}
        {propertiesData?.unauthorized && (
          <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-amber-300 bg-amber-50 px-5 py-4">
            <p className="text-sm text-amber-800">
              Admin session expired. Sign in again to load every property, including Inactive listings.
            </p>
            <Link
              href="/admin-login"
              className="text-sm font-semibold text-amber-900 underline whitespace-nowrap"
            >
              Sign in again
            </Link>
          </div>
        )}

        {/* Status filter */}
        <div className="flex flex-wrap items-center gap-3 mb-8">
          <span className="text-sm font-semibold text-slate-500">
            Filter by status:
          </span>

          {statusFilters.map((filter) => (
            <Link
              key={filter.key}
              href={filter.key === "all" ? "/admin/property" : `/admin/property?status=${filter.key}`}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all ${
                statusFilter === filter.key
                  ? "bg-blue-600 text-white border-blue-600 shadow"
                  : "bg-white text-slate-600 border-slate-200 hover:border-blue-400"
              }`}
            >
              {filter.label}
            </Link>
          ))}

          <span className="text-sm text-slate-400">
            Showing {visibleProperties.length} of {totalProperties} properties
          </span>
        </div>

        {/* Properties */}
        <div className="grid items-stretch gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {visibleProperties.map((property) => (
            <div
              key={property._id}
              className="group flex min-w-0 flex-col overflow-hidden rounded-[1.6rem] border border-[#ded8c9] bg-white shadow-[0_12px_36px_rgba(35,31,24,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#b99a5a]/70 hover:shadow-[0_20px_48px_rgba(35,31,24,0.15)]"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <PropertyCardMedia property={property} baseUrl={ImgUrl} className="aspect-[16/10] w-full transition-transform duration-500 group-hover:scale-[1.025]" />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                {/* Status badge */}
                <div className="pointer-events-none absolute bottom-4 right-4 z-30">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold shadow ${
                      property.status
                        ? "bg-green-500 text-white"
                        : "bg-red-500 text-white"
                    }`}
                  >
                    {property.status ? "Active" : "Inactive"}
                  </span>
                </div>

                {/* Type & Price */}
                <div className="pointer-events-none absolute left-4 right-4 top-4 z-30 flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-white text-slate-800 text-xs font-semibold shadow">
                    {property.propertyType}
                  </span>

                  {property.is_top && (
                    <span className="px-3 py-1 rounded-full bg-amber-400 text-slate-900 text-xs font-semibold shadow">
                      Top
                    </span>
                  )}

                  <span className="shrink-0 rounded-xl border border-[#dfc98f]/55 bg-[#24231f] px-3 py-2 text-xs font-semibold text-white shadow-lg">
                    ₹ {property.price}
                  </span>
                </div>

              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-5">
                <div className="min-h-[5.25rem] border-b border-[#e9e3d8] pb-4">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="line-clamp-2 min-w-0 font-serif text-xl font-bold leading-tight text-[#24231f]">{property.name || "Untitled property"}</h3>
                    <span className="shrink-0 rounded-full border border-[#dfd1b2] bg-[#f8f4e9] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.11em] text-[#806533]">{property.type || "Listing"}</span>
                  </div>
                  <p className="mt-2 flex min-w-0 items-center gap-1.5 text-xs text-slate-500">
                    <MapPin size={13} className="shrink-0 text-[#a1844f]" />
                    <span className="truncate">{[property.location, property.city, property.state].filter(Boolean).join(", ") || "Location not provided"}</span>
                  </p>
                </div>

                <div className="hidden grid min-h-[3.5rem] grid-cols-3 items-center gap-2 border-b border-[#e9e3d8] py-3 text-[11px] text-slate-500">
                  <span className="flex min-w-0 items-center gap-1.5 truncate"><BedDouble size={14} className="shrink-0 text-[#a1844f]" />{property.bad ? `${property.bad} bed` : "Beds —"}</span>
                  <span className="flex min-w-0 items-center gap-1.5 truncate"><Bath size={14} className="shrink-0 text-[#a1844f]" />{property.bath ? `${property.bath} bath` : "Baths —"}</span>
                  <span className="flex min-w-0 items-center gap-1.5 truncate"><Ruler size={14} className="shrink-0 text-[#a1844f]" />{property.area ? `${property.area} sq ft` : "Area —"}</span>
                </div>

                <div className="hidden mt-3 grid grid-cols-2 gap-2.5">
                  <div className="min-w-0 rounded-xl border border-[#ebe6dd] bg-[#faf9f6] px-3 py-2.5">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.13em] text-slate-400">Agent</p>
                    <p className="mt-1 truncate text-xs font-semibold text-slate-700">{property.agent || "Unassigned"}</p>
                  </div>
                  <div className="min-w-0 rounded-xl border border-[#ebe6dd] bg-[#faf9f6] px-3 py-2.5">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.13em] text-slate-400">Owner</p>
                    <p className="mt-1 truncate text-xs font-semibold text-slate-700">{property.owner || "Not provided"}</p>
                  </div>
                </div>

                <div className="mt-auto pt-4">
                  <div className="grid grid-cols-2 gap-2">
                    <StatusBtn
                      status={property.status}
                      id={property._id}
                      flag="0"
                      lable="status"
                      url="property/"
                      tableCell={false}
                    />

                    <StatusBtn
                      status={property.is_top}
                      id={property._id}
                      flag="1"
                      lable="is_top"
                      url="property/"
                      tableCell={false}
                    />
                  </div>

                  {/* View, edit and delete actions */}
                  <div className="mt-3 grid grid-cols-3 gap-2 [&_button]:h-10 [&_button]:w-full [&_button]:rounded-xl [&_button]:px-2 [&_button]:py-0 [&_button]:text-xs">
                    <Link
                      href={`/view/${property._id}`}
                      className="flex h-10 items-center justify-center gap-1 rounded-xl bg-[#24231f] px-2 text-xs font-semibold text-white transition hover:bg-[#403a2b]"
                    >
                      View <ArrowUpRight size={14} />
                    </Link>

                    <Link href={`/admin/edit/property/${property._id}`} className="flex h-10 items-center justify-center rounded-xl border border-[#dfd1b2] bg-[#f8f4e9] px-2 text-xs font-semibold text-[#806533] transition hover:bg-[#efe5cf]">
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
        {visibleProperties.length === 0 && (
          <div className="bg-white rounded-3xl p-16 text-center shadow-md border border-slate-200">
            <div className="text-6xl mb-4">🏠</div>

            <h2 className="text-3xl font-bold text-slate-800">
              No Properties Found
            </h2>

            <p className="text-slate-500 mt-3">
              {statusFilter === "all"
                ? "Start by adding your first property."
                : `No ${statusFilter} properties right now.`}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
