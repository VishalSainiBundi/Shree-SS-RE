"use client";

import Link from "next/link";
import { useState } from "react";
import formatIndianPrice from "@/app/aap";
import { useTranslation } from "@/i18n/useTranslation";
import PropertyCardMedia from "@/components/web/PropertyCardMedia";
import { ArrowUpRight, Bath, BedDouble, MapPin, Maximize2, Sparkles } from "lucide-react";

const isVideo = (src) => /\.(mp4|webm|ogg|ogv|mov|m4v)(?:$|[?#])/i.test(src || "");

function PropertyGallery({ property, baseUrl }) {
  const otherImages = Array.isArray(property?.other_image) ? property.other_image : [];
  const photos = [...new Set([property?.front_image, ...otherImages].filter((src) => src && !isVideo(src)))];
  const selected = photos[0] || "";
  const displayProperty = {
    ...property,
    front_image: selected,
    other_image: photos.filter((src) => src !== selected),
    property_video: "",
  };

  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden bg-[#202b35]">
        <PropertyCardMedia property={displayProperty} baseUrl={baseUrl} className="absolute inset-0 h-full w-full" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d1218]/60 via-transparent to-[#0d1218]/10" />
        <div className="pointer-events-none absolute left-4 top-4 flex flex-wrap gap-2">
          {property?.type && (
            <span className="border border-white/25 bg-[#111a24]/80 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
              {property.type}
            </span>
          )}
          {property?.is_top && (
            <span className="inline-flex items-center gap-1.5 border border-[#d9bd7a]/50 bg-[#111a24]/85 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#ecd594] backdrop-blur-sm">
              <Sparkles size={11} aria-hidden="true" /> Featured
            </span>
          )}
        </div>
        {[property?.location, property?.city, property?.state].filter(Boolean).length > 0 && (
          <p className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center gap-2 text-xs font-medium text-white drop-shadow">
            <MapPin size={14} aria-hidden="true" className="shrink-0 text-[#e2c47f]" />
            <span className="truncate">{[property.location, property.city, property.state].filter(Boolean).join(", ")}</span>
          </p>
        )}
      </div>

    </div>
  );
}

const PropertiesPage = ({ properties }) => {
  const { t } = useTranslation();
  const data = Array.isArray(properties?.data) ? properties.data : [];
  const imageBaseUrl = properties?.imgUrl || properties?.ImgUrl || "";
  const [show, setShow] = useState(9);
  const visibleProperties = data.slice(0, show);

  return (
    <main className="min-h-screen bg-[#f5f3ee]">
      <section className="relative overflow-hidden bg-[#111a24]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-28 -top-48 h-[440px] w-[440px] rounded-full bg-[#c2a15e]/10 blur-[120px]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#c2a15e]/60 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-5 pb-14 pt-12 md:px-8 md:pb-20 md:pt-16 lg:px-10">
          <div className="max-w-3xl">
            <div className="mb-5 flex items-center gap-3">
              <Sparkles size={15} aria-hidden="true" className="text-[#d9bd7a]" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#d9bd7a]">
                Shree SS Private Collection
              </p>
            </div>
            <h1 className="font-serif text-4xl font-normal leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
              Find a place <span className="italic text-[#d9bd7a]">to belong.</span>
            </h1>
            <p className="mt-5 w-full min-w-0 max-w-2xl break-words text-sm leading-7 text-white/65 md:text-base">
              Thoughtfully selected homes and exceptional opportunities across India.
            </p>
            <div className="mt-8 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.2em] text-white/55">
              <span className="h-px w-8 bg-[#c2a15e]" />
              {data.length} {data.length === 1 ? "residence" : "residences"} available
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16 lg:px-10">
        <div className="mb-8 flex flex-col gap-3 border-b border-[#dedbd2] pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#a1844f]">The collection</p>
            <h2 className="mt-2 font-serif text-3xl font-normal text-[#20242a] md:text-4xl">Featured properties</h2>
          </div>
          {data.length > 0 && (
            <p className="text-xs tracking-wide text-[#77766f]">
              Showing {Math.min(show, data.length)} of {data.length}
            </p>
          )}
        </div>

        {data.length === 0 ? (
          <div className="flex min-h-64 flex-col items-center justify-center border border-[#dedbd2] bg-[#fffefa] px-6 text-center shadow-sm">
            <Sparkles size={22} aria-hidden="true" className="text-[#b99a5a]" />
            <h3 className="mt-4 font-serif text-2xl text-[#20242a]">No properties to show yet</h3>
            <p className="mt-2 max-w-md text-sm leading-6 text-[#77766f]">Please check back soon for new residences in our collection.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3 xl:gap-7">
            {visibleProperties.map((item) => {
              const location = [item.location, item.city, item.state].filter(Boolean).join(", ");
              const hasBedrooms = item.bad !== undefined && item.bad !== null && item.bad !== "";
              const hasBathrooms = item.bath !== undefined && item.bath !== null && item.bath !== "";
              const hasArea = Number(item.area) > 0;

              return (
                <article
                  key={item._id}
                  className="group flex min-w-0 flex-col overflow-hidden rounded-[22px] border border-[#dedbd2] bg-[#fffefa] shadow-[0_10px_30px_rgba(24,27,31,0.06)] transition duration-300 hover:-translate-y-1 hover:border-[#b99a5a]/45 hover:shadow-[0_22px_48px_rgba(24,27,31,0.12)]"
                >
                  <PropertyGallery key={item._id} property={item} baseUrl={imageBaseUrl} />

                  <div className="flex flex-1 flex-col p-5 md:p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#9a8251]">
                          {item.propertyType || "Residence"}
                        </p>
                        <h3 className="line-clamp-2 font-serif text-2xl font-medium leading-tight text-[#20242a]">
                          {item.name}
                        </h3>
                      </div>
                      <p className="shrink-0 pt-1 text-right text-sm font-semibold text-[#9c7d3f]">
                        {item?.price ? `₹ ${formatIndianPrice(item.price)}` : t("common.priceNotAvailable")}
                      </p>
                    </div>

                    <p className="mt-3 line-clamp-2 min-h-10 text-sm leading-6 text-[#77766f]">
                      {item.description || t("home.cardBlurb")}
                    </p>

                    <div className="mt-5 grid grid-cols-3 border-y border-[#e8e5dd] py-4">
                      <div className="flex flex-col items-center gap-1.5 text-center text-[#77766f]">
                        <BedDouble size={17} aria-hidden="true" className="text-[#a88a4e]" />
                        <span className="text-[10px]">{hasBedrooms ? `${item.bad} ${t("detail.bedrooms")}` : "Bedrooms —"}</span>
                      </div>
                      <div className="flex flex-col items-center gap-1.5 border-x border-[#e8e5dd] text-center text-[#77766f]">
                        <Bath size={17} aria-hidden="true" className="text-[#a88a4e]" />
                        <span className="text-[10px]">{hasBathrooms ? `${item.bath} ${t("detail.bathrooms")}` : "Bathrooms —"}</span>
                      </div>
                      <div className="flex flex-col items-center gap-1.5 text-center text-[#77766f]">
                        <Maximize2 size={17} aria-hidden="true" className="text-[#a88a4e]" />
                        <span className="text-[10px]">{hasArea ? `${item.area} ${t("common.sqft")}` : "Area —"}</span>
                      </div>
                    </div>

                    <Link
                      href={`/view/${item._id}`}
                      className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 bg-gradient-to-r from-[#b99a5a] to-[#e0c985] px-4 text-[10px] font-bold uppercase tracking-[0.18em] text-[#111820] transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b99a5a]"
                    >
                      {t("common.viewDetails")}
                      <ArrowUpRight size={15} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {show < data.length && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => setShow((current) => Math.min(current + 9, data.length))}
              className="inline-flex min-h-12 items-center gap-3 border border-[#b99a5a]/55 px-8 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8e733d] transition hover:bg-[#b99a5a] hover:text-[#111820]"
            >
              {t("common.showMore")} <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          </div>
        )}
      </section>
    </main>
  );
};

export default PropertiesPage;
