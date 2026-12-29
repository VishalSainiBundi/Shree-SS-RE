"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { axiosApiInstance, notify } from "@/helper/helper";
import { useTranslation } from "@/i18n/useTranslation";

export default function ContactPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const user = useSelector((state) => state.user.user);
  const [sending, setSending] = useState(false);
  const [submissionId, setSubmissionId] = useState(() => `${Date.now()}_${Math.random().toString(36).slice(2)}`);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const sessionToken = sessionStorage.getItem("userSessionToken");
    if (!user?.email || user.type !== "Client" || !sessionToken) {
      notify(t("contact.loginClient"), 1);
      router.push(`/auth?redirect=${encodeURIComponent("/contect")}`);
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);
    const message = formData.get("message");
    if (!message?.trim()) {
      notify(t("contact.messageRequired"), 1);
      return;
    }

    setSending(true);
    try {
      const response = await axiosApiInstance.post("/user/send-email", {
        name: `${String(formData.get("firstName") || "").trim()} ${String(formData.get("lastName") || "").trim()}`.trim() || user.name,
        email: String(formData.get("email") || "").trim() || user.email,
        phone: String(formData.get("phone") || "").trim(),
        property: String(formData.get("propertyType") || "").trim(),
        message: String(message || "").trim(),
        submissionId,
      }, {
        headers: { Authorization: `Bearer ${sessionToken}` },
      });
      notify(response.data.notificationMessage || response.data.message || t("contact.sent"), 0);
      form.reset();
      setSubmissionId(`${Date.now()}_${Math.random().toString(36).slice(2)}`);
    } catch (error) {
      if (error.response?.status === 401 || error.response?.status === 403) {
        notify(t("contact.loginClient"), 1);
        router.push(`/auth?redirect=${encodeURIComponent("/contect")}`);
      } else {
        notify(error.response?.data?.message || t("contact.sendFail"), 1);
      }
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f7f5f0] overflow-hidden">

      {/* Hero Section */}
      <section className="relative h-[450px] flex items-center justify-center text-center px-6 overflow-hidden">

        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=max"
          alt="Full view of a contemporary residence"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full bg-[#171713] object-contain object-top"
        />

        <div className="absolute inset-0 bg-[#24231e]/70" />

        <div className="relative z-10 max-w-4xl">

          <p className="text-white/70 uppercase tracking-[5px] text-sm mb-4">
            {t("contact.heroEyebrow")}
          </p>

          <h1 className="text-white text-5xl md:text-7xl font-bold leading-tight">
            {t("contact.heroTitleA")}
            <br />
            {t("contact.heroTitleB")}
          </h1>

          <p className="text-white/70 text-lg mt-6 max-w-2xl mx-auto">
            {t("contact.heroSub")}
          </p>

        </div>

      </section>


      {/* Contact Section */}
      <section className="relative z-20 -mt-20 px-6 pb-24">

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10">


          {/* Left Info */}
          <div className="bg-[#fcfbf8] rounded-[35px] shadow-2xl p-10 md:p-14">

            <p className="uppercase tracking-[5px] text-gray-400 text-sm">
              {t("contact.infoLabel")}
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mt-5 leading-tight">
              {t("contact.discussA")}
              <br />
              {t("contact.discussB")}
            </h2>

            <p className="text-gray-500 text-lg mt-6 leading-relaxed">
              {t("contact.guidance")}
            </p>


            <div className="space-y-8 mt-12">

              <div className="flex items-start gap-5">

                <div className="w-16 h-16 rounded-2xl bg-[#24231e] text-white flex items-center justify-center text-2xl">
                  📍
                </div>

                <div>
                  <h3 className="text-2xl font-bold">
                    {t("contact.office")}
                  </h3>

                  <p className="text-gray-500 text-lg mt-2">
                    {t("contact.officeValue")}
                  </p>
                </div>

              </div>


              <div className="flex items-start gap-5">

                <div className="w-16 h-16 rounded-2xl bg-[#24231e] text-white flex items-center justify-center text-2xl">
                  📞
                </div>

                <div>
                  <h3 className="text-2xl font-bold">
                    {t("contact.phone")}
                  </h3>

                  <p className="text-gray-500 text-lg mt-2">
                   <a href="tel:+919876543210" className="hover:text-[#24231e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current">+91 98765 43210</a>
                  </p>
                </div>

              </div>


              <div className="flex items-start gap-5">

                <div className="w-16 h-16 rounded-2xl bg-[#24231e] text-white flex items-center justify-center text-2xl">
                  ✉️
                </div>

                <div>
                  <h3 className="text-2xl font-bold">
                    {t("contact.email")}
                  </h3>

                  <p className="text-gray-500 text-lg mt-2">
                    luxuryestate@email.com
                  </p>
                </div>

              </div>

            </div>

          </div>


          {/* Contact Form */}
          <div className="bg-[#fcfbf8] rounded-[35px] shadow-2xl p-10 md:p-14">
            <p className="uppercase tracking-[5px] text-gray-400 text-sm">{t("contact.sendLabel")}</p>
            <h2 className="text-4xl font-bold mt-5">{t("contact.formTitle")}</h2>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-10">
              <input type="text" name="firstName" placeholder={t("contact.firstName")} className="bg-[#f8fafc] border border-[#e5e0d5] rounded-2xl px-5 py-4 outline-none focus:border-black transition-all" />
              <input type="text" name="lastName" placeholder={t("contact.lastName")} className="bg-[#f8fafc] border border-[#e5e0d5] rounded-2xl px-5 py-4 outline-none focus:border-black transition-all" />
              <input type="email" name="email" placeholder={t("contact.emailPlaceholder")} className="bg-[#f8fafc] border border-[#e5e0d5] rounded-2xl px-5 py-4 outline-none focus:border-black transition-all md:col-span-2" />
              <input type="text" name="phone" placeholder={t("contact.phonePlaceholder")} className="bg-[#f8fafc] border border-[#e5e0d5] rounded-2xl px-5 py-4 outline-none focus:border-black transition-all md:col-span-2" />
              <select name="propertyType" defaultValue="" className="bg-[#f8fafc] border border-[#e5e0d5] rounded-2xl px-5 py-4 outline-none focus:border-black transition-all md:col-span-2">
                <option value="">{t("contact.selectPropertyType")}</option>
                <option value={t("contact.optionVilla")}>{t("contact.optionVilla")}</option>
                <option value={t("contact.optionApartment")}>{t("contact.optionApartment")}</option>
                <option value={t("contact.optionLuxury")}>{t("contact.optionLuxury")}</option>
                <option value={t("contact.optionResidency")}>{t("contact.optionResidency")}</option>
              </select>
              <textarea name="message" required rows="6" placeholder={t("contact.writeMessage")} className="bg-[#f8fafc] border border-[#e5e0d5] rounded-2xl px-5 py-4 outline-none focus:border-black transition-all md:col-span-2 resize-none" />
              <button type="submit" disabled={sending} className="w-full md:col-span-2 mt-3 bg-[#24231e] text-white py-5 rounded-2xl text-lg font-semibold hover:bg-gray-900 transition-all duration-300 hover:scale-[1.02] disabled:opacity-60">
                {sending ? t("contact.sending") : t("contact.sendBtn")}
              </button>
            </form>
          </div>

        </div>

      </section>


      {/* Bottom Banner */}
      <section className="px-6 pb-24">

        <div className="max-w-7xl mx-auto bg-[#24231e] rounded-[40px] p-12 md:p-20 text-center text-white">

          <p className="uppercase tracking-[5px] text-white/60 text-sm">
            {t("contact.bannerEyebrow")}
          </p>

          <h2 className="text-4xl md:text-6xl font-bold mt-5 leading-tight">
            {t("contact.bannerTitleA")}
            <br />
            {t("contact.bannerTitleB")}
          </h2>

          <p className="text-white/70 text-lg mt-6 max-w-2xl mx-auto">
            {t("contact.bannerSub")}
          </p>
<Link href="/properties" className="mt-10 inline-flex rounded-2xl bg-[#fcfbf8] px-10 py-4 font-semibold text-black transition-all duration-300 hover:scale-105">
            {t("contact.explore")}
          </Link>
        </div>

      </section>

    </main>
  )
}
