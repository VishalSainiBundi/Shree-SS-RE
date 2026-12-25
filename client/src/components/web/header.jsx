
"use client"
import Link from "next/link";
import RegisterType from "./registerType";
import MobileRealEstateHeader from "../mobileMenu";
import LanguageSelector from "./LanguageSelector";
import { useTranslation } from "@/i18n/useTranslation";

export default function RealEstateHeader(agentdata) {
  const { t } = useTranslation();


  return (

<>
<div className="hidden lg:flex">
<header className="w-full border-b border-[#e3ded2] bg-[#f7f5f0]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Top Header */}
        <div className="md:flex items-center justify-between h-20">

          {/* Logo */}
          <Link href="/" aria-label="Shree SS Real Estate home" className="group flex items-center gap-3">
            <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#171613] via-[#29251c] to-[#11100e] shadow-[0_8px_20px_rgba(25,21,14,0.25)] ring-1 ring-[#c6a15b]/70 transition-transform group-hover:scale-105">
              <span className="absolute inset-x-2 top-2 h-px bg-gradient-to-r from-transparent via-amber-300 to-transparent" />
              <span className="font-serif text-xl font-bold italic tracking-[-0.12em] text-[#e5c782]">SS</span>
              <span className="absolute bottom-2 h-px w-6 bg-amber-400/70" />
            </div>
            <div className="leading-tight">
              <h1 className="font-serif text-[23px] font-semibold tracking-tight text-[#231f18]">Shree <span className="text-[#a17b35]">SS</span></h1>
              <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.28em] text-[#857b68]">Real Estate</p>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link
              href="/"
              className="text-[11px] font-medium uppercase tracking-[0.13em] text-[#514d43] transition duration-300 hover:text-[#a1844f]"
            >
              {t("nav.home")}
            </Link>

             <Link
              href="/properties"
              className="text-[11px] font-medium uppercase tracking-[0.13em] text-[#514d43] transition duration-300 hover:text-[#a1844f]"
            >
              {t("nav.properties")}
            </Link>

            <Link
              href="/Buy"
              className="text-[11px] font-medium uppercase tracking-[0.13em] text-[#514d43] transition duration-300 hover:text-[#a1844f]"
            >
              {t("nav.buy")}

            </Link>

            <Link
              href="/rent"
              className="text-[11px] font-medium uppercase tracking-[0.13em] text-[#514d43] transition duration-300 hover:text-[#a1844f]"
            >
              {t("nav.rent")}

            </Link>

            <Link
              href="/agent"
              className="text-[11px] font-medium uppercase tracking-[0.13em] text-[#514d43] transition duration-300 hover:text-[#a1844f]"
            >
              {t("nav.agents")}

            </Link>

            <Link
              href="/contect"
              className="text-[11px] font-medium uppercase tracking-[0.13em] text-[#514d43] transition duration-300 hover:text-[#a1844f]"
            >
              {t("nav.contact")}

            </Link>
          </nav>
<div className="flex gap-5 items-center">
        <LanguageSelector />
        <RegisterType/>


</div>

        </div>
      </div>
    </header>

</div>

<div className="md:block lg:hidden">
<MobileRealEstateHeader/>

</div>

</>




  );
}
