"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminHeader() {
  const pathname = usePathname();

  const navItems = [
    {
      name: "Dashboard",
      href: "/admin",
      icon: "📊",
    },
    {
      name: "Properties",
      href: "/admin/properties",
      icon: "🏠",
    },
    {
      name: "Agents",
      href: "/admin/agents",
      icon: "👨‍💼",
    },
    {
      name: "Owners",
      href: "/admin/owners",
      icon: "🧑‍💼",
    },
    {
      name: "Analytics",
      href: "/admin/analytics",
      icon: "📈",
    },
    {
      name: "Settings",
      href: "/admin/settings",
      icon: "⚙️",
    },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0f172a]/95 backdrop-blur-2xl">
      <div className="max-w-[1700px] mx-auto px-4 md:px-8 lg:px-10">

        <div className="h-24 flex items-center justify-between gap-5">

          {/* Left */}
          <div className="flex items-center gap-10">

            {/* Logo */}
            <Link
              href="/admin"
              className="flex items-center gap-4 group"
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
                <h1 className="text-2xl md:text-3xl font-black tracking-wide leading-none">
                  Shree{" "}
                  <span className="text-cyan-400">
                    S S
                  </span>
                </h1>

                <p className="text-gray-400 text-[10px] md:text-xs tracking-[5px] uppercase mt-2">
                  Real Estate Admin
                </p>
              </div>
            </Link>

            {/* Navigation */}
            <nav className="hidden xl:flex items-center gap-2">
              {navItems.map((item, index) => {
                const active =
                  pathname === item.href;

                return (
                  <Link
                    key={index}
                    href={item.href}
                    className={`relative flex items-center gap-3 px-5 py-3 rounded-2xl transition-all duration-300 font-semibold overflow-hidden ${
                      active
                        ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-black shadow-lg shadow-cyan-500/30"
                        : "text-gray-300 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    <span className="text-lg">
                      {item.icon}
                    </span>

                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right */}
          <div className="flex items-center gap-4">

            {/* Search */}
            <div className="hidden lg:flex relative">
              <input
                type="text"
                placeholder="Search properties, agents..."
                className="w-80 bg-white/5 border border-white/10 rounded-2xl pl-14 pr-5 py-3 outline-none focus:border-cyan-400 focus:bg-white/10 transition-all text-white placeholder:text-gray-500"
              />

              <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400">
                🔍
              </div>
            </div>

            {/* Notification */}
            <button className="relative w-14 h-14 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-all duration-300">
              <span className="text-xl">
                🔔
              </span>

              <div className="absolute top-3 right-3 w-3 h-3 rounded-full bg-cyan-400 border-2 border-[#0f172a] animate-pulse"></div>
            </button>

            {/* Messages */}
            <button className="hidden md:flex relative w-14 h-14 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 items-center justify-center transition-all duration-300">
              <span className="text-xl">
                💬
              </span>

              <div className="absolute top-3 right-3 w-3 h-3 rounded-full bg-green-400 border-2 border-[#0f172a]"></div>
            </button>

            {/* Profile */}
            <div className="group flex items-center gap-4 bg-white/5 hover:bg-white/10 border border-white/10 px-3 py-2 rounded-3xl transition-all duration-300 cursor-pointer">

              <div className="relative">
                <div className="absolute inset-0 bg-cyan-500 blur-xl opacity-30 rounded-full"></div>

                <div className="relative w-14 h-14 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center justify-center text-black font-black text-lg">
                  VS
                </div>
              </div>

              <div className="hidden md:block">
                <h3 className="font-bold text-white leading-none text-base">
                  Vishal Saini
                </h3>

                <p className="text-gray-400 text-sm mt-1">
                  Super Admin
                </p>
              </div>

              <div className="hidden md:block text-gray-400 group-hover:text-cyan-400 transition-all">
                ⌄
              </div>
            </div>

            {/* Mobile Menu */}
            <button className="xl:hidden w-14 h-14 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-all">
              <span className="text-2xl">
                ☰
              </span>
            </button>

          </div>
        </div>
      </div>
    </header>
  );
}