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
    <div role="group" aria-label="Choose language" className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#d8cfbd] bg-white px-2 py-1 text-xs font-semibold shadow-sm">
      <button type="button" aria-pressed={language === "en"} onClick={() => choose("en")} className={`rounded px-2 py-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#a17b35] ${language === "en" ? "bg-[#29251c] text-white" : "text-[#29251c] hover:bg-[#f7f5f0]"}`}>English</button>
      <span aria-hidden="true" className="text-[#857b68]">|</span>
      <button type="button" aria-pressed={language === "hi"} onClick={() => choose("hi")} className={`rounded px-2 py-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#a17b35] ${language === "hi" ? "bg-[#29251c] text-white" : "text-[#29251c] hover:bg-[#f7f5f0]"}`}>{"\u0939\u093f\u0902\u0926\u0940"}</button>
    </div>
  );
}
