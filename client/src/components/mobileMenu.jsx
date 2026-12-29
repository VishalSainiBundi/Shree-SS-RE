"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import RegisterType from "./web/registerType";
import LanguageSelector from "./web/LanguageSelector";
import { useTranslation } from "@/i18n/useTranslation";

const navigation = [
  ["/", "nav.home"],
  ["/properties", "nav.properties"],
  ["/Buy", "nav.buy"],
  ["/rent", "nav.rent"],
  ["/agent", "nav.agents"],
  ["/contect", "nav.contact"],
];

export default function MobileRealEstateHeader() {
  const { t } = useTranslation();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#e5dfd2] bg-[#fbfaf7]/95 shadow-[0_8px_26px_rgba(31,27,19,0.045)] backdrop-blur-md">
      <div className="mx-auto flex h-[70px] max-w-2xl items-center justify-between gap-2 px-3.5 sm:h-[76px] sm:px-6">
        <LanguageSelector />

        <Link href="/" aria-label="Shree SS Real Estate home" className="group flex min-w-0 items-center gap-2.5">
          <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#171613] via-[#29251c] to-[#11100e] shadow-[0_7px_18px_rgba(25,21,14,0.2)] ring-1 ring-[#c6a15b]/70 transition-transform duration-300 group-hover:-translate-y-0.5">
            <span className="absolute inset-x-2 top-2 h-px bg-gradient-to-r from-transparent via-amber-300 to-transparent" />
            <span className="font-serif text-base font-bold italic tracking-[-0.12em] text-[#e5c782]">SS</span>
            <span className="absolute bottom-2 h-px w-5 bg-amber-400/70" />
          </span>
          <span className="min-w-0 leading-none">
            <span className="block whitespace-nowrap font-serif text-[17px] font-semibold tracking-[-0.04em] text-[#231f18] sm:text-[19px]">Shree <span className="text-[#a17b35]">SS</span></span>
            <span className="mt-1.5 block text-[8px] font-semibold uppercase tracking-[0.24em] text-[#857b68]">Real Estate</span>
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-primary-navigation"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#e3dccd] bg-white/70 text-[#302c24] transition hover:border-[#b99a5a] hover:text-[#8f7138] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a1844f]"
        >
          {menuOpen ? <X size={19} strokeWidth={1.7} /> : <Menu size={19} strokeWidth={1.7} />}
        </button>
      </div>

      {menuOpen && (
        <div id="mobile-primary-navigation" className="absolute inset-x-0 top-full border-t border-[#e8e1d5] bg-[#fbfaf7] shadow-[0_22px_42px_rgba(31,27,19,0.14)]">
          <nav aria-label="Main navigation" className="mx-auto max-w-2xl px-4 py-3 sm:px-6">
            {navigation.map(([href, label]) => {
              const active = href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between border-b border-[#ece7dd] px-2 py-3.5 text-sm transition-colors last:border-b-0 ${active ? "font-semibold text-[#8f7138]" : "font-medium text-[#49453c] hover:text-[#8f7138]"}`}
                >
                  {t(label)}
                  {active && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#b99a5a]" />}
                </Link>
              );
            })}
            <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-[#e8e1d5] pt-4">
              <RegisterType />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
