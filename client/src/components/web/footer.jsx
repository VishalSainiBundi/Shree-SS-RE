"use client";

import Link from "next/link";
import { useTranslation } from "@/i18n/useTranslation";

export default function RealEstateFooter() {
  const { t } = useTranslation();
  return (
    <footer className="bg-[#191914] text-white">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#373022] to-[#11100e] ring-1 ring-[#c6a15b]/70 shadow-lg">
                <span className="absolute inset-x-2 top-2 h-px bg-gradient-to-r from-transparent via-amber-300 to-transparent" />
                <span className="font-serif text-xl font-bold italic tracking-[-0.12em] text-[#e5c782]">SS</span>
                <span className="absolute bottom-2 h-px w-6 bg-amber-400/70" />
              </div>
              <div>
                <h2 className="font-serif text-xl font-semibold tracking-tight">Shree <span className="text-[#d2b36c]">SS</span></h2>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-400">Real Estate</p>
              </div>
            </div>

            <p className="text-gray-400 leading-7 mb-6">
              {t("footer.blurb")}
            </p>

            <Link href="/contect" className="inline-flex items-center gap-2 border-b border-[#b99a5a]/60 pb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#dfc98f] transition hover:border-[#dfc98f] hover:text-white">
              {t("footer.contact")} <span aria-hidden="true">↗</span>
            </Link>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-xl font-semibold mb-6">
              {t("footer.company")}
            </h3>

            <ul className="space-y-4 text-gray-400">
              <li>
                <Link href="/about" className="hover:text-white transition">
                  {t("footer.aboutUs")}
                </Link>
              </li>

              <li>
                <Link href="/agent" className="hover:text-white transition">
                  {t("footer.ourTeam")}
                </Link>
              </li>

              <li>
                <Link href="/contect" className="hover:text-white transition">
                  {t("footer.careers")}
                </Link>
              </li>

              <li>
                <Link href="/about" className="hover:text-white transition">
                  {t("footer.blog")}
                </Link>
              </li>

              <li>
                <Link href="/contect" className="hover:text-white transition">
                  {t("footer.contact")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-semibold mb-6">
              {t("footer.services")}
            </h3>

            <ul className="space-y-4 text-gray-400">
              <li><Link href="/Buy" className="transition hover:text-white">{t("footer.buyProperty")}</Link></li>
              <li><Link href="/add_property" className="transition hover:text-white">{t("footer.sellProperty")}</Link></li>
              <li><Link href="/rent" className="transition hover:text-white">{t("footer.rentHouse")}</Link></li>
              <li><Link href="/Buy" className="transition hover:text-white">{t("footer.investment")}</Link></li>
              <li><Link href="/contect" className="transition hover:text-white">{t("footer.support24")}</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-xl font-semibold mb-6">
              {t("footer.newsletter")}
            </h3>

            <p className="text-gray-400 mb-6 leading-7">
              {t("footer.newsletterText")}
            </p>

            <div className="space-y-4">
              <input
                type="email"
                placeholder={t("footer.emailPlaceholder")}
                className="w-full bg-[#28271f] border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-white"
              />

              <button className="w-full bg-[#fcfbf8] text-black py-3 rounded-xl font-semibold hover:bg-gray-200 transition">
                {t("footer.subscribe")}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-sm text-gray-500">
            {t("footer.copyright")}
          </p>

          <div className="flex gap-6 text-sm text-gray-500">
            <Link href="/term&condition" className="hover:text-white transition">
              {t("footer.privacy")}
            </Link>

            <Link href="/term&condition" className="hover:text-white transition">
              {t("footer.terms")}
            </Link>

            <Link href="/contect" className="hover:text-white transition">
              {t("footer.supportCenter")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
