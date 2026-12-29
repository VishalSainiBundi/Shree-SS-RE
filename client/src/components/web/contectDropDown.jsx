"use client"

import Link from "next/link"
import { useTranslation } from "@/i18n/useTranslation"

export default function ContactMailPage() {
  const { t } = useTranslation()

  return (

    <section className="min-h-screen bg-gradient-to-br from-[#f7f5f0] via-[#fcfbf8] to-[#eeeae0] flex items-center justify-center px-6 py-20">

      <div className="max-w-6xl w-full bg-[#fcfbf8] rounded-[40px] shadow-[0_20px_80px_rgba(0,0,0,0.08)] overflow-hidden grid grid-cols-1 lg:grid-cols-2 border border-[#e5e0d5]">

        {/* Left Side */}
        <div className="relative bg-[#24231e] text-white p-12 lg:p-16 flex flex-col justify-center overflow-hidden">

          {/* Background Blur */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-[#fcfbf8]/10 rounded-full blur-3xl"></div>

          <div className="relative z-10">

            <div className="inline-block">

  <p className="uppercase tracking-[8px] text-gray-200 text-2xl font-semibold -mt-5 mb-7">
    Shree S S
  </p>

  <div className="flex items-center gap-2 mt-2">

    <div className="w-10 h-[2px] bg-gradient-to-r from-white to-gray-500 rounded-full"></div>

    <span className="text-2xl font-bold text-white tracking-wide">
      Real Estate
    </span>

  </div>

</div>

            <h1 className="text-5xl lg:text-6xl font-bold mt-5 leading-tight">
              {t("drop.heroTitleA")} <br />
              {t("drop.heroTitleB")}
            </h1>

            <p className="text-gray-300 mt-6 text-lg leading-8 max-w-lg">
              {t("drop.heroSub")}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-5 mt-10">

              <div className="bg-[#fcfbf8]/5 border border-white/10 rounded-2xl p-5 text-center backdrop-blur-xl">
                <h2 className="text-3xl font-bold">500+</h2>
                <p className="text-sm text-gray-400 mt-2">
                  {t("drop.statProperties")}
                </p>
              </div>

              <div className="bg-[#fcfbf8]/5 border border-white/10 rounded-2xl p-5 text-center backdrop-blur-xl">
                <h2 className="text-3xl font-bold">120+</h2>
                <p className="text-sm text-gray-400 mt-2">
                  {t("drop.statDealers")}
                </p>
              </div>

              <div className="bg-[#fcfbf8]/5 border border-white/10 rounded-2xl p-5 text-center backdrop-blur-xl">
                <h2 className="text-3xl font-bold">4.9★</h2>
                <p className="text-sm text-gray-400 mt-2">
                  {t("drop.statReviews")}
                </p>
              </div>

            </div>

            {/* Contact Cards */}
            <div className="mt-12 space-y-5">

              {/* Call */}
              <div className="group flex items-center gap-5 bg-[#fcfbf8]/5 border border-white/10 rounded-3xl p-5 hover:bg-[#fcfbf8]/10 transition-all duration-300">

                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-white/20 to-white/5 flex items-center justify-center text-3xl">
                  📞
                </div>

                <div>
                  <p className="text-gray-400 text-sm">
                    {t("drop.callUs")}
                  </p>

                 <Link href="tel:+918005930541">
  +91 8005930541
</Link>
                </div>

              </div>

              {/* Email */}
              <div className="group flex items-center gap-5 bg-[#fcfbf8]/5 border border-white/10 rounded-3xl p-5 hover:bg-[#fcfbf8]/10 transition-all duration-300">

                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-white/20 to-white/5 flex items-center justify-center text-3xl">
                  📧
                </div>

                <div>
                  <p className="text-gray-400 text-sm">
                    {t("drop.emailAddress")}
                  </p>

                  <a
                    href="mailto:webdevelopervishalsaini@gmail.com"
                    className="text-xl font-semibold hover:text-gray-300 transition break-all"
                  >
                    webdevelopervishalsaini@gmail.com
                  </a>
                </div>

              </div>

              {/* WhatsApp */}
              <div className="group flex items-center gap-5 bg-[#fcfbf8]/5 border border-white/10 rounded-3xl p-5 hover:bg-[#fcfbf8]/10 transition-all duration-300">

                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-white/20 to-white/5 flex items-center justify-center text-3xl">
                  💬
                </div>

                <div>
                  <p className="text-gray-400 text-sm">
                    {t("drop.whatsappSupport")}
                  </p>

                  <a
                    href="https://wa.me/918005930541"
                    target="_blank"
                    className="text-xl font-semibold hover:text-gray-300 transition"
                  >
                    {t("drop.chatInstantly")}
                  </a>
                </div>

              </div>

            </div>

          </div>

        </div>


        {/* Right Side */}
        <div className="p-12 lg:p-16 flex flex-col justify-center bg-[#fcfbf8]">

          <p className="uppercase tracking-[5px] text-gray-400 text-sm">
            Premium Real Estate
          </p>

          <h2 className="text-5xl font-bold mt-5 leading-tight text-black">
            Contact <br />
            Shree Estate
          </h2>

          <p className="text-gray-500 text-lg mt-6 leading-8">
            Whether you are searching for luxury villas, rental apartments,
            premium investment properties, or dream homes,
            our expert team is ready to help you.
          </p>

          {/* Feature Boxes */}
          <div className="grid grid-cols-2 gap-5 mt-10">

            <div className="rounded-3xl border border-[#e5e0d5] p-6 hover:shadow-xl transition-all duration-300">
              <h3 className="text-3xl mb-3">🏡</h3>

              <h4 className="font-bold text-lg">
                {t("drop.luxuryHomes")}
              </h4>

              <p className="text-gray-500 text-sm mt-2">
                {t("drop.luxuryHomesText")}
              </p>
            </div>

            <div className="rounded-3xl border border-[#e5e0d5] p-6 hover:shadow-xl transition-all duration-300">
              <h3 className="text-3xl mb-3">💎</h3>

              <h4 className="font-bold text-lg">
                {t("drop.trustedDealers")}
              </h4>

              <p className="text-gray-500 text-sm mt-2">
                {t("drop.trustedDealersText")}
              </p>
            </div>

          </div>

          {/* Buttons */}
          <div className="mt-12 grid grid-cols-2 gap-5">

            <a
              href="tel:8005930541"
              className="bg-[#24231e] text-white rounded-2xl py-5 text-center font-semibold hover:scale-105 hover:bg-gray-900 transition-all duration-300 shadow-lg"
            >
              📞 {t("drop.callNow")}
            </a>

            <a
              href="/contect-dropdown/EmailForm"
              className="border border-black rounded-2xl py-5 text-center font-semibold hover:bg-[#24231e] hover:text-white transition-all duration-300"
            >
              📧 {t("drop.sendEmail")}
            </a>

            <a
              href="https://wa.me/918005930541"
              target="_blank"
              className="border border-black rounded-2xl py-5 text-center font-semibold hover:bg-[#24231e] hover:text-white transition-all duration-300"
            >
              💬 {t("drop.whatsapp")}
            </a>

            <a
              href="https://twitter.com/"
              target="_blank"
              className="bg-gray-100 rounded-2xl py-5 text-center font-semibold hover:bg-[#24231e] hover:text-white transition-all duration-300"
            >
              🐦 Twitter
            </a>

          </div>

        </div>

      </div>

    </section>
  )
}