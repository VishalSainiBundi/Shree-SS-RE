"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

export default function AdminAccessGuard({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [allowed, setAllowed] = useState(false);
  useEffect(() => {
    setAllowed(false);
    try {
      const user = JSON.parse(sessionStorage.getItem("authenticatedUser") || "null");
      if (user?.type === "Admin" && sessionStorage.getItem("adminOtpVerified") === "true") setAllowed(true);
      else router.replace("/admin-login");
    } catch { router.replace("/admin-login"); }
  }, [pathname, router]);
  return allowed ? children : <div className="min-h-screen bg-slate-950" />;
}
