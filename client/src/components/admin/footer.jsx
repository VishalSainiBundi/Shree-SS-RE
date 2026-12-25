"use client";

import Link from "next/link";

export default function AdminFooter() {
  const quickLinks = [
    {
      name: "Dashboard",
      href: "/admin",
    },
    {
      name: "Properties",
      href: "/admin/properties",
    },
    {
      name: "Agents",
      href: "/admin/agents",
    },
    {
      name: "Owners",
      href: "/admin/owners",
    },
    {
      name: "Analytics",
      href: "/admin/analytics",
    },
    {
      name: "Settings",
      href: "/admin/settings",
    },
  ];

  const services = [
    "Property Management",
    "Real Estate Analytics",
    "Agent Management",
    "Owner Dashboard",
    "Sales Tracking",
    "Premium Support",
  ];

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#0f172a]">

      {/* Background Blur */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-500/10 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-500/10 blur-[120px] rounded-full"></div>

      <div className="relative max-w-[1700px] mx-auto px-6 md:px-10 py-14">

        {/* Top Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-12">

          {/* Company */}
          <div>
            <Link
              href="/admin"
              className="inline-flex items-center gap-4 group"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-cyan-500 blur-2xl opacity-30 rounded-full"></div>

                <div className="relative w-16 h-16 rounded-3xl bg-gradient-to-br from-cyan-400 via-blue-500 to-cyan-600 flex items-center justify-center shadow-2xl shadow-cyan-500/30 group-hover:scale-105 transition-all duration-300">
                  <span className="text-2xl font-black text-black">
                    SS
                  </span>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-black tracking-wide">
                  Shree{" "}
                  <span className="text-cyan-400">
                    S S
                  </span>
                </h2>

                <p className="text-gray-400 text-xs tracking-[5px] uppercase mt-2">
                  Real Estate Admin
                </p>
              </div>
            </Link>

            <p className="text-gray-400 mt-6 leading-relaxed text-sm">
              Premium real estate management dashboard
              for properties, agents, owners, analytics,
              and customer management.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-4 mt-8">

              {[
                "🌐",
                "📘",
                "📸",
                "💼",
              ].map((icon, index) => (
                <button
                  key={index}
                  className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 hover:bg-gradient-to-r hover:from-cyan-400 hover:to-blue-500 hover:text-black transition-all duration-300 flex items-center justify-center text-lg hover:scale-110"
                >
                  {icon}
                </button>
              ))}

            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-white">
              Quick Links
            </h3>

            <div className="space-y-4">
              {quickLinks.map((item, index) => (
                <Link
                  key={index}
                  href={item.href}
                  className="group flex items-center gap-3 text-gray-400 hover:text-cyan-400 transition-all duration-300"
                >
                  <span className="group-hover:translate-x-1 transition-all duration-300">
                    →
                  </span>

                  <span>{item.name}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-white">
              Services
            </h3>

            <div className="space-y-4">
              {services.map((item, index) => (
                <div
                  key={index}
                  className="group flex items-center gap-3 text-gray-400 hover:text-cyan-400 transition-all duration-300 cursor-pointer"
                >
                  <span className="w-2 h-2 rounded-full bg-cyan-400 group-hover:scale-150 transition-all duration-300"></span>

                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-white">
              Contact Info
            </h3>

            <div className="space-y-6">

              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition-all duration-300">
                <p className="text-gray-500 text-sm mb-2">
                  Email Address
                </p>

                <p className="text-gray-200 font-medium break-all">
                  info@shreessrealestate.com
                </p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition-all duration-300">
                <p className="text-gray-500 text-sm mb-2">
                  Phone Number
                </p>

                <p className="text-gray-200 font-medium">
                  +91 80059 30541
                </p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition-all duration-300">
                <p className="text-gray-500 text-sm mb-2">
                  Office Location
                </p>

                <p className="text-gray-200 font-medium">
                  Jaipur, Rajasthan, India
                </p>
              </div>

            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-white/10 my-10"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">

          <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
            <p className="text-gray-500 text-sm">
              © 2026 Shree S S Real Estate.
            </p>

            <span className="hidden sm:block text-gray-700">
              •
            </span>

            <p className="text-gray-500 text-sm">
              All Rights Reserved.
            </p>
          </div>

          {/* Footer Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm">

            {[
              "Privacy Policy",
              "Terms & Conditions",
              "Support Center",
              "Help Desk",
            ].map((item, index) => (
              <button
                key={index}
                className="text-gray-400 hover:text-cyan-400 transition-all duration-300"
              >
                {item}
              </button>
            ))}

          </div>

        </div>

      </div>
    </footer>
  );
}