"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { FaTimes } from "react-icons/fa";
import { House } from "lucide-react";

const isVideo = (src) => /\.(mp4|webm|ogg|ogv|mov|m4v)(?:$|[?#])/i.test(src || "");

const mediaUrl = (value, baseUrl) => {
  if (!value) return "";
  if (/^https?:\/\//i.test(value)) return value;
  const base = baseUrl || "";
  return `${base}${base.endsWith("/") ? "" : "/"}front_image/${value}`;
};

export default function PropertyCardMedia({ property, baseUrl = "", className = "", fit = "cover" }) {
  const frontImage = property?.front_image || "";
  const gallery = Array.isArray(property?.other_image) ? property.other_image : [];
  const imageCandidates = [frontImage, ...gallery].filter((value) => value && !isVideo(value));
  const candidates = imageCandidates;
  const candidateKey = candidates.join("|");
  const [mediaIndex, setMediaIndex] = useState(0);
  const mainUrl = mediaUrl(candidates[mediaIndex], baseUrl);
  const fitClass = fit === "contain" ? "object-contain" : "object-cover";
  const [expanded, setExpanded] = useState(false);

  useEffect(() => setMediaIndex(0), [candidateKey]);

  const advanceMedia = () => setMediaIndex((index) => Math.min(index + 1, candidates.length));

  useEffect(() => {
    if (!expanded) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setExpanded(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [expanded]);

  const lightbox = expanded && typeof document !== "undefined" ? createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#11110f]/95 p-4 backdrop-blur-md sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`${property?.name || "Property"} image`}
      onClick={() => setExpanded(false)}
    >
      <button
        type="button"
        className="absolute right-4 top-4 z-10 rounded-full border border-white/20 bg-white/10 p-3 text-white transition hover:bg-white/20 sm:right-8 sm:top-8"
        onClick={() => setExpanded(false)}
        aria-label="Close media viewer"
      >
        <FaTimes />
      </button>
      {mainUrl && (
        <img
          src={mainUrl}
          alt={property?.name || "Property"}
          loading="lazy"
          decoding="async"
          className="max-h-[88vh] max-w-full rounded-2xl bg-[#e8e4db] object-contain shadow-2xl"
          onError={advanceMedia}
          onClick={(event) => event.stopPropagation()}
        />
      )}
    </div>,
    document.body,
  ) : null;

  return (
    <div className={`relative z-0 overflow-hidden ${className}`}>
      {mainUrl ? (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="absolute inset-0 block h-full w-full cursor-zoom-in overflow-hidden bg-[#e8e4db]"
          aria-label={`Enlarge ${property?.name || "property"} image`}
        >
          <img
            src={mainUrl}
            alt={property?.name || "Property"}
            loading="lazy"
            decoding="async"
            draggable="false"
            onError={advanceMedia}
            className={`h-full w-full ${fitClass} object-center`}
          />
        </button>
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#e8e4db] to-[#d8d3c8] text-[#777267]" aria-label="Property image unavailable">
          <House size={30} strokeWidth={1.25} aria-hidden="true" />
          <span className="text-[10px] font-medium uppercase tracking-[0.18em]">Property image</span>
        </div>
      )}
      {lightbox}
    </div>
  );
}
