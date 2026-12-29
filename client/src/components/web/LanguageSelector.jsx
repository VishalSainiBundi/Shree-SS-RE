"use client";

import { useDispatch, useSelector } from "react-redux";
import { setLanguage } from "@/redux/userSlice";

export default function LanguageSelector() {
  const language = useSelector((state) => state.user.language || "en");
  const dispatch = useDispatch();

  function choose(nextLanguage) {
    localStorage.setItem("siteLanguage", nextLanguage);
    dispatch(setLanguage(nextLanguage));
  }

  return (
    <div role="group" aria-label="Choose language" className="inline-flex shrink-0 items-center gap-0.5 rounded-full border border-[#d8cfbd] bg-white/80 p-1 text-[10px] font-semibold shadow-sm sm:gap-1 sm:text-xs">
      <button type="button" aria-label="English" aria-pressed={language === "en"} onClick={() => choose("en")} className={`rounded-full px-2 py-1.5 transition-colors sm:px-2.5 ${language === "en" ? "bg-[#29251c] text-white" : "text-[#29251c] hover:bg-[#f7f5f0]"}`}><span className="sm:hidden">EN</span><span className="hidden sm:inline">English</span></button>
      <span aria-hidden="true" className="text-[#857b68]">|</span>
      <button type="button" aria-label="Hindi" aria-pressed={language === "hi"} onClick={() => choose("hi")} className={`rounded-full px-2 py-1.5 transition-colors sm:px-2.5 ${language === "hi" ? "bg-[#29251c] text-white" : "text-[#29251c] hover:bg-[#f7f5f0]"}`}>{"\u0939\u093f\u0902\u0926\u0940"}</button>
    </div>
  );
}
