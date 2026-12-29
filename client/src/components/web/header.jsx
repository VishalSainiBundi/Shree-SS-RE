"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import RegisterType from "./registerType";
import MobileRealEstateHeader from "../mobileMenu";
import LanguageSelector from "./LanguageSelector";
import { useTranslation } from "@/i18n/useTranslation";

const navigation = [
  ["/", "nav.home"],
  ["/properties", "nav.properties"],
  ["/Buy", "nav.buy"],
  ["/rent", "nav.rent"],
  ["/agent", "nav.agents"],
  ["/contect", "nav.contact"],
];

export default function RealEstateHeader() {
  const { t } = useTranslation();
  const pathname = usePathname();

  return (
    <>
      <header className="sticky top-0 z-40 hidden w-full border-b border-[#e5dfd2] bg-[#fbfaf7]/95 shadow-[0_8px_26px_rgba(31,27,19,0.045)] backdrop-blur-md lg:block">
        <div className="mx-auto flex h-[82px] max-w-[1440px] items-center gap-3 px-5 xl:gap-5 xl:px-10">
          <Link href="/" aria-label="Shree SS Real Estate home" className="group flex shrink-0 items-center gap-3.5">
            <span className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#171613] via-[#29251c] to-[#11100e] shadow-[0_7px_18px_rgba(25,21,14,0.2)] ring-1 ring-[#c6a15b]/70 transition-transform duration-300 group-hover:-translate-y-0.5">
              <span className="absolute inset-x-2 top-2 h-px bg-gradient-to-r from-transparent via-amber-300 to-transparent" />
              <span className="font-serif text-lg font-bold italic tracking-[-0.12em] text-[#e5c782]">SS</span>
              <span className="absolute bottom-2 h-px w-6 bg-amber-400/70" />
            </span>
            <span className="leading-none">
              <span className="block font-serif text-[22px] font-semibold tracking-[-0.035em] text-[#231f18]">Shree <span className="text-[#a17b35]">SS</span></span>
              <span className="mt-1.5 block text-[9px] font-semibold uppercase tracking-[0.29em] text-[#857b68]">Real Estate</span>
            </span>
          </Link>

          <nav aria-label="Main navigation" className="flex h-full min-w-0 flex-1 items-center justify-center gap-0 overflow-hidden">
            {navigation.map(([href, label]) => {
              const active = href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`relative flex h-full shrink items-center whitespace-nowrap px-2 text-[9px] font-semibold uppercase tracking-[0.08em] transition-colors duration-200 xl:px-3 xl:text-[10px] xl:tracking-[0.1em] ${active ? "text-[#8f7138]" : "text-[#625d52] hover:text-[#8f7138]"}`}
                >
                  {t(label)}
                  <span className={`absolute inset-x-3 bottom-[18px] h-px origin-center bg-[#b99a5a] transition-transform duration-200 ${active ? "scale-x-100" : "scale-x-0"}`} />
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2 border-l border-[#e5dfd2] pl-3 xl:gap-3 xl:pl-4">
            <LanguageSelector />
            <RegisterType />
          </div>
        </div>
      </header>
      <div className="lg:hidden">
        <MobileRealEstateHeader />
      </div>
    </>
  );
}
