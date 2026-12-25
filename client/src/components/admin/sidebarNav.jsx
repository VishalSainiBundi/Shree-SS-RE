"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const items = [
  { name: "Dashboard", link: "/admin" },
  { name: "Properties", link: "/admin/property" },
  { name: "Agents", link: "/admin/agent" },
  { name: "Owners", link: "/admin/owner" },
  { name: "Customers", link: "/admin/client" },
  { name: "Payments", link: "/admin/payment" },
  { name: "Support", link: "/admin/support" },
];

export default function SidebarNav() {
  const pathname = usePathname();
  const router = useRouter();

  function logoutAdmin() {
    sessionStorage.removeItem("authenticatedUser");
    sessionStorage.removeItem("userSessionToken");
    sessionStorage.removeItem("adminSessionToken");
    sessionStorage.removeItem("adminOtpVerified");
    sessionStorage.removeItem("voiceGreetingPlayed");
    sessionStorage.removeItem("voiceGreetingAttempted");
    router.refresh();
    router.replace("/admin-login");
  }

  return (
    <nav className="p-6 space-y-3">
      {items.map((item) => {
        const active = item.link === "/admin"
          ? pathname === item.link
          : pathname === item.link || pathname.startsWith(`${item.link}/`);

        return (
          <Link
            href={item.link}
            key={item.link}
            aria-current={active ? "page" : undefined}
            className={`block w-full text-left px-5 py-4 rounded-2xl transition-all duration-300 font-medium ${
              active
                ? "bg-cyan-500 text-black shadow-lg shadow-cyan-500/30"
                : "hover:bg-white/10 text-gray-300"
            }`}
          >
            {item.name}
          </Link>
        );
      })}
      <button type="button" onClick={logoutAdmin} className="block w-full rounded-2xl px-5 py-4 text-left font-medium text-gray-300 transition-all duration-300 hover:bg-white/10">Log out</button>
    </nav>
  );
}
