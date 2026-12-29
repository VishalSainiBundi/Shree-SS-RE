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
    document.cookie = "adminSessionToken=; path=/; max-age=0; samesite=lax";
    router.refresh();
    router.replace("/admin-login");
  }

  return (
    <nav data-admin-navigation="true" aria-label="Admin navigation" className="flex gap-2 overflow-x-auto px-4 py-3 lg:block lg:space-y-1.5 lg:overflow-visible lg:px-4 lg:py-6">
      {items.map((item) => {
        const active = item.link === "/admin"
          ? pathname === item.link
          : pathname === item.link || pathname.startsWith(`${item.link}/`);

        return (
          <Link
            href={item.link}
            key={item.link}
            aria-current={active ? "page" : undefined}
            className={`block w-auto shrink-0 whitespace-nowrap rounded-lg border-l-2 px-3.5 py-2.5 text-left text-xs transition-all duration-200 lg:w-full lg:px-4 lg:py-3.5 lg:text-sm ${
              active
                ? "border-[#d2b36c] bg-[#d2b36c]/10 font-semibold text-[#ead8a9]"
                : "border-transparent text-gray-400 hover:border-white/15 hover:bg-white/[0.035] hover:text-white"
            }`}
          >
            {item.name}
          </Link>
        );
      })}
      <button type="button" onClick={logoutAdmin} className="mt-0 block shrink-0 whitespace-nowrap rounded-lg border-l-2 border-transparent px-3.5 py-2.5 text-left text-xs font-medium text-gray-500 transition-all duration-200 hover:border-red-300/50 hover:bg-red-400/[0.06] hover:text-red-200 lg:mt-3 lg:w-full lg:px-4 lg:py-3.5 lg:text-sm">Log out</button>
    </nav>
  );
}
