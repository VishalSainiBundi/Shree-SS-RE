"use client";

import Link from "next/link";
import { Home, SearchX } from "lucide-react";
import { useTranslation } from "@/i18n/useTranslation";

export default function PropertyNotAvailable() {
  const { t } = useTranslation();

  return (
    <section className="min-h-[70vh] bg-[#f7f5f0] py-20 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-[#fcfbf8] border border-[#e5e0d5] flex items-center justify-center shadow-sm">
          <SearchX className="w-10 h-10 text-[#a1844f]" />
        </div>

        <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#a1844f]">
          {t("detail.listingType")}
        </p>

        <h1 className="mt-5 font-serif text-4xl md:text-5xl text-[#211f1a]">
          {t("common.notAvailableTitle")}
        </h1>

        <p className="mt-6 max-w-xl mx-auto text-base leading-7 text-[#6f6b61]">
          {t("common.notAvailableText")}
        </p>

        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
          <Link
            href="/properties"
            className="inline-flex items-center gap-3 bg-[#24231e] px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#a1844f]"
          >
            <Home className="w-4 h-4" />
            {t("common.notAvailableBrowse")}
          </Link>

          <Link
            href="/"
            className="inline-flex items-center border border-[#b8a77e] px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#28261f] transition hover:bg-[#24231e] hover:text-white"
          >
            {t("common.notAvailableHome")}
          </Link>
        </div>
      </div>
    </section>
  );
}
