"use client";

import { useEffect, useState } from "react";
import { House } from "lucide-react";

const VIDEO_EXTENSIONS = /\.(mp4|webm|ogg|ogv|mov|m4v)(?:$|[?#])/i;

export default function PropertyMedia({ src, alt = "Property", className = "", loading = "lazy" }) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => setImageFailed(false), [src]);

  if (src && VIDEO_EXTENSIONS.test(src)) {
    return <video src={src} aria-label={alt} className={className} autoPlay muted loop playsInline preload="metadata" />;
  }

  if (!src || imageFailed) {
    return (
      <div className={`flex items-center justify-center bg-[#e8e4db] text-[#777267] ${className}`} role="img" aria-label={`${alt} image unavailable`}>
        <span className="flex flex-col items-center gap-2 px-3 text-center">
          <House size={26} strokeWidth={1.25} aria-hidden="true" />
          <span className="text-[10px] font-medium uppercase tracking-[0.16em]">Image unavailable</span>
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      decoding="async"
      onError={() => setImageFailed(true)}
    />
  );
}
