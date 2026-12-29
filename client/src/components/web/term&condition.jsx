"use client";

import { useDispatch, useSelector } from "react-redux";
import { setLanguage } from "@/redux/userSlice";
import { useTranslation } from "@/i18n/useTranslation";

export default function TermConditionPage() {

  const dispatch = useDispatch();
  const language = useSelector((state) => state.user.language || "en") === "en";
  const { t } = useTranslation();

  const chooseEnglish = () => {
    localStorage.setItem("siteLanguage", "en");
    dispatch(setLanguage("en"));
  };

  const chooseHindi = () => {
    localStorage.setItem("siteLanguage", "hi");
    dispatch(setLanguage("hi"));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 text-gray-800">

      {/* Header */}
      <div className="border-b border-[#e5e0d5] bg-[#fcfbf8]/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-gray-900">
              {t("term.title")}
            </h1>

            <p className="text-sm text-gray-500 mt-1">
              {t("term.policy")}
            </p>
          </div>

          {/* Language Switch */}
          <div className="flex items-center gap-3">

            <button
              onClick={chooseEnglish}
              className={`px-5 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                language
                  ? "bg-[#111827] text-white shadow-lg"
                  : "border border-gray-300 bg-[#fcfbf8] text-gray-700"
              }`}
            >
              {t("term.english")}
            </button>

            <button
              onClick={chooseHindi}
              className={`px-5 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                !language
                  ? "bg-[#111827] text-white shadow-lg"
                  : "border border-gray-300 bg-[#fcfbf8] text-gray-700"
              }`}
            >
              {t("term.hindi")}
            </button>

          </div>
        </div>
      </div>

      {/* Main Section */}
      <div className="max-w-6xl mx-auto px-6 py-12">

        {
          language ? (

            /* English Version */
            <div className="bg-[#fcfbf8] rounded-3xl shadow-xl border border-[#e5e0d5] p-8 space-y-8">

              <div>
                <h2 className="text-3xl font-bold text-[#111827] mb-2">
                  English Version
                </h2>

                <div className="w-20 h-1 bg-[#a1844f] rounded-full"></div>
              </div>

              <section>
                <h3 className="text-xl font-semibold mb-3">
                  1. Introduction
                </h3>

                <p className="text-gray-600 leading-8">
                  Welcome to Shree SS Real Estate platform. By using our
                  services, website, or property listings, you agree to comply
                  with these Terms & Conditions.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">
                  2. Property Listings
                </h3>

                <ul className="space-y-3 text-gray-600 leading-7 list-disc pl-5">
                  <li>All properties are subject to availability.</li>
                  <li>Prices and details may change without notice.</li>
                  <li>Users should independently verify property details.</li>
                </ul>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">
                  3. User Responsibilities
                </h3>

                <ul className="space-y-3 text-gray-600 leading-7 list-disc pl-5">
                  <li>Provide accurate information.</li>
                  <li>Do not upload illegal or misleading content.</li>
                  <li>Maintain account confidentiality.</li>
                </ul>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">
                  4. Payments & Transactions
                </h3>

                <p className="text-gray-600 leading-8">
                  Users are responsible for verifying legal documents and
                  property ownership before making transactions.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">
                  5. Company Platform Fees
                </h3>

                <ul className="space-y-3 text-gray-600 leading-7 list-disc pl-5">
                  <li>
                    Platform service charges may apply on property listings or
                    successful deals.
                  </li>

                  <li>
                    Fees are non-refundable unless stated otherwise by company
                    policy.
                  </li>

                  <li>
                    The company reserves the right to update pricing and service
                    charges at any time.
                  </li>
                </ul>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">
                  6. Privacy Policy
                </h3>

                <p className="text-gray-600 leading-8">
                  User data is protected according to our privacy practices.
                </p>
              </section>

            </div>

          ) : (

            /* Hindi Version */
            <div className="bg-[#fcfbf8] rounded-3xl shadow-xl border border-[#e5e0d5] p-8 space-y-8">

              <div>
                <h2 className="text-3xl font-bold text-[#111827] mb-2">
                  हिंदी संस्करण
                </h2>

                <div className="w-20 h-1 bg-orange-500 rounded-full"></div>
              </div>

              <section>
                <h3 className="text-xl font-semibold mb-3">
                  1. परिचय
                </h3>

                <p className="text-gray-600 leading-8">
                  Shree SS रियल एस्टेट प्लेटफ़ॉर्म में आपका स्वागत है।
                  हमारी सेवाओं और वेबसाइट का उपयोग करके आप इन नियम एवं
                  शर्तों से सहमत होते हैं।
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">
                  2. प्रॉपर्टी लिस्टिंग
                </h3>

                <ul className="space-y-3 text-gray-600 leading-7 list-disc pl-5">
                  <li>सभी प्रॉपर्टी उपलब्धता के अधीन हैं।</li>
                  <li>कीमत और विवरण बिना सूचना बदल सकते हैं।</li>
                  <li>उपयोगकर्ता स्वयं जानकारी सत्यापित करें।</li>
                </ul>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">
                  3. उपयोगकर्ता जिम्मेदारी
                </h3>

                <ul className="space-y-3 text-gray-600 leading-7 list-disc pl-5">
                  <li>सही जानकारी प्रदान करें।</li>
                  <li>भ्रामक या अवैध सामग्री अपलोड न करें।</li>
                  <li>अपने अकाउंट की सुरक्षा बनाए रखें।</li>
                </ul>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">
                  4. भुगतान एवं लेनदेन
                </h3>

                <p className="text-gray-600 leading-8">
                  किसी भी लेनदेन से पहले दस्तावेज़ और स्वामित्व की जांच
                  करना उपयोगकर्ता की जिम्मेदारी है।
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">
                  5. कंपनी प्लेटफ़ॉर्म शुल्क
                </h3>

                <ul className="space-y-3 text-gray-600 leading-7 list-disc pl-5">
                  <li>
                    प्रॉपर्टी लिस्टिंग या सफल डील पर प्लेटफ़ॉर्म सेवा शुल्क
                    लागू हो सकता है।
                  </li>

                  <li>
                    कंपनी नीति के अनुसार शुल्क सामान्यतः नॉन-रिफंडेबल होंगे।
                  </li>

                  <li>
                    कंपनी किसी भी समय शुल्क और सर्विस चार्ज अपडेट करने का
                    अधिकार रखती है।
                  </li>
                </ul>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">
                  6. गोपनीयता नीति
                </h3>

                <p className="text-gray-600 leading-8">
                  उपयोगकर्ता की जानकारी हमारी गोपनीयता नीति के अनुसार
                  सुरक्षित रखी जाती है।
                </p>
              </section>

            </div>

          )
        }

      </div>

      {/* Footer */}
      <footer className="border-t border-[#e5e0d5] bg-[#fcfbf8] mt-10">

        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-sm text-gray-500">
            {t("term.copyright")}
          </p>

          <div className="flex items-center gap-5 text-sm text-gray-500">
            <span>{t("term.privacy")}</span>
            <span>{t("term.terms")}</span>
            <span>{t("term.support")}</span>
          </div>

        </div>

      </footer>

    </div>
  );
}