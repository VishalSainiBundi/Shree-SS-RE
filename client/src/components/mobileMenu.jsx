"use client";

import Link from "next/link";
import { useState } from "react";
import RegisterType from "./web/registerType";
import LanguageSelector from "./web/LanguageSelector";
import { useTranslation } from "@/i18n/useTranslation";

export default function MobileRealEstateHeader({ agentdata }) {
  const { t } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="w-full bg-[#fbfaf7] shadow-[0_8px_30px_rgba(15,23,42,0.06)] border-b border-[#e9e3d7] relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Top Header */}
        <div className="flex items-center justify-between h-20">
          <LanguageSelector />

          {/* Logo */}
          <Link href="/" aria-label="Shree SS Real Estate home" className="group flex items-center gap-3">
            <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#171613] via-[#29251c] to-[#11100e] shadow-[0_8px_20px_rgba(25,21,14,0.25)] ring-1 ring-[#c6a15b]/70 transition-transform group-hover:scale-105">
              <span className="absolute inset-x-2 top-2 h-px bg-gradient-to-r from-transparent via-amber-300 to-transparent" />
              <span className="font-serif text-lg font-bold italic tracking-[-0.12em] text-[#e5c782]">SS</span>
              <span className="absolute bottom-2 h-px w-6 bg-amber-400/70" />
            </div>
            <div className="leading-tight">
              <h1 className="font-serif text-[21px] font-semibold tracking-tight text-[#231f18]">Shree <span className="text-[#a17b35]">SS</span></h1>
              <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.25em] text-[#857b68]">Real Estate</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link href="/" className="hover:text-black text-gray-700 font-medium">{t("nav.home")}</Link>
            <Link href="/properties" className="hover:text-black text-gray-700 font-medium">{t("nav.properties")}</Link>
            <Link href="/Buy" className="hover:text-black text-gray-700 font-medium">{t("nav.buy")}</Link>
            <Link href="/rent" className="hover:text-black text-gray-700 font-medium">{t("nav.rent")}</Link>
            <Link href="/agent" className="hover:text-black text-gray-700 font-medium">{t("nav.agents")}</Link>
            <Link href="/contect" className="hover:text-black text-gray-700 font-medium">{t("nav.contact")}</Link>
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            <div className="hidden lg:block">
              <RegisterType />
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="lg:hidden flex flex-col gap-1"
            >
              <span className="w-6 h-0.5 bg-black"></span>
              <span className="w-6 h-0.5 bg-black"></span>
              <span className="w-6 h-0.5 bg-black"></span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div className="lg:hidden absolute top-20 left-0 w-full bg-white shadow-lg border-t border-gray-100 z-50">
          <nav className="flex flex-col p-5 gap-4">
            <Link onClick={closeMenu} href="/">{t("nav.home")}</Link>
            <Link onClick={closeMenu} href="/properties">{t("nav.properties")}</Link>
            <Link onClick={closeMenu} href="/Buy">{t("nav.buy")}</Link>
            <Link onClick={closeMenu} href="/rent">{t("nav.rent")}</Link>
            <Link onClick={closeMenu} href="/agent">{t("nav.agents")}</Link>
            <Link onClick={closeMenu} href="/contect">{t("nav.contact")}</Link>

            <div className="flex items-center gap-5">
              <RegisterType />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
