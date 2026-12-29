"use client";

import Link from "next/link";
import { useTranslation } from "@/i18n/useTranslation";

export default function AboutContent({ agents = [] }) {
  const { t } = useTranslation();

  return (
    <div className="bg-[#fcfbf8] text-gray-900">

      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center">
        <img
          src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1600&auto=format&fit=max"
          alt="Full view of a luxury residence"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full bg-[#171713] object-contain object-top"
        />

        <div className="absolute inset-0 bg-[#24231e]/60"></div>

        <div className="relative z-10 text-center px-6">
          <p className="uppercase tracking-[5px] text-gray-300 mb-4">
            {t("about.eyebrow")}
          </p>

          <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6">
            {t("about.title")}
          </h1>

          <p className="max-w-2xl mx-auto text-lg text-gray-200 leading-8">
            {t("about.sub")}
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop"
              alt="office"
              className="rounded-3xl shadow-2xl"
            />

            <div className="absolute -bottom-8 -right-8 bg-[#24231e] text-white p-8 rounded-3xl shadow-xl">
              <h2 className="text-4xl font-bold">12+</h2>
              <p className="text-gray-300 mt-2">
                {t("about.yearsBadge")}
              </p>
            </div>
          </div>

          {/* Right Content */}
          <div>
            <p className="uppercase tracking-[4px] text-gray-500 mb-4">
              {t("about.whoWeAre")}
            </p>

            <h2 className="text-4xl lg:text-5xl font-bold leading-tight mb-6">
              {t("about.trustTitle")}
            </h2>

            <p className="text-gray-600 leading-8 mb-6">
              {t("about.text1")}
            </p>

            <p className="text-gray-600 leading-8 mb-8">
              {t("about.text2")}
            </p>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">

              <div className="bg-gray-100 p-6 rounded-2xl">
                <h3 className="text-2xl font-bold mb-2">
                  500+
                </h3>

                <p className="text-gray-600">
                  {t("about.statSold")}
                </p>
              </div>

              <div className="bg-gray-100 p-6 rounded-2xl">
                <h3 className="text-2xl font-bold mb-2">
                  98%
                </h3>

                <p className="text-gray-600">
                  {t("about.statClients")}
                </p>
              </div>
            </div>

            <Link href="/contect" className="inline-flex rounded-xl bg-[#24231e] px-8 py-4 font-semibold text-white transition hover:bg-gray-800">
              {t("about.contactUs")}
            </Link>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-gray-100 py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          <div className="text-center mb-16">
            <p className="uppercase tracking-[4px] text-gray-500 mb-4">
              {t("about.valuesEyebrow")}
            </p>

            <h2 className="text-4xl lg:text-5xl font-bold">
              {t("about.missionVision")}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-10">

            {/* Mission */}
            <div className="bg-[#fcfbf8] p-10 rounded-3xl shadow-lg">
              <div className="w-16 h-16 bg-[#24231e] text-white rounded-2xl flex items-center justify-center text-2xl font-bold mb-6">
                M
              </div>

              <h3 className="text-3xl font-bold mb-4">
                {t("about.missionTitle")}
              </h3>

              <p className="text-gray-600 leading-8">
                {t("about.missionText")}
              </p>
            </div>

            {/* Vision */}
            <div className="bg-[#fcfbf8] p-10 rounded-3xl shadow-lg">
              <div className="w-16 h-16 bg-[#24231e] text-white rounded-2xl flex items-center justify-center text-2xl font-bold mb-6">
                V
              </div>

              <h3 className="text-3xl font-bold mb-4">
                {t("about.visionTitle")}
              </h3>

              <p className="text-gray-600 leading-8">
                {t("about.visionText")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          <div className="text-center mb-16">
            <p className="uppercase tracking-[4px] text-gray-500 mb-4">
              {t("about.experts")}
            </p>

            <h2 className="text-4xl lg:text-5xl font-bold">
              {t("about.meetTeam")}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

            {agents.slice(0, 3).map((item, index) => (
              <div
                key={item._id || index}
                className="group bg-[#fcfbf8] rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 border border-[#e5e0d5]"
              >

                {/* IMAGE */}
                <div className="relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-80 object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>

                {/* CONTENT */}
                <div className="p-8 text-center">

                  <h3 className="text-2xl font-bold text-gray-800 mb-1">
                    {item.name}
                  </h3>

                  <p className="text-[#a1844f] font-medium mb-2">
                    {item.profession || t("about.professionFallback")}
                  </p>

                  <p className="text-gray-500 mb-4">
                    {item.exprince ? t("about.yearsExp", { years: item.exprince }) : t("about.fresher")}
                  </p>

                  {/* BADGE STYLE */}
                  <span className="inline-block px-4 py-1 text-sm rounded-full bg-gray-100 text-gray-600">
                    {t("about.verifiedPro")}
                  </span>

                </div>

              </div>
            ))}

          </div>
        </div>
      </section>
    </div>
  );
}
