"use client";

import { useState } from "react";

export default function UserAvatar({ src, name = "", className = "", imageClassName = "" }) {
  const [failedSrc, setFailedSrc] = useState("");
  const initials = String(name || "User")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
  const canShowImage = Boolean(src) && failedSrc !== src;

  return (
    <div className={`relative flex shrink-0 items-center justify-center overflow-hidden bg-gradient-to-br from-[#d9c58f] to-[#9c7b3e] text-[#211f1a] ${className}`}>
      {canShowImage ? (
        <img
          src={src}
          alt={`${name || "User"} profile`}
          onError={() => setFailedSrc(src)}
          className={`absolute inset-0 h-full w-full object-cover ${imageClassName}`}
        />
      ) : (
        <span aria-label={`${name || "User"} initials`} className="select-none font-serif text-xl font-semibold tracking-wide">
          {initials || "U"}
        </span>
      )}
    </div>
  );
}
