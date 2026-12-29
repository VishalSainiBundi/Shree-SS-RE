"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { axiosApiInstance } from "@/helper/helper";
import { useDispatch } from "react-redux";
import { login } from "@/redux/userSlice";

export default function AdminOtpPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setEmail(new URLSearchParams(window.location.search).get("email") || "");
  }, []);

  async function verify(event) {
    event.preventDefault(); setError(""); setLoading(true);
    try {
      const response = await axiosApiInstance.post("user/admin-login/verify", { email, verifyCode: code });
      const user = response.data?.user;
      if (response.data?.flag !== 0 || user?.type !== "Admin") throw new Error(response.data?.message || "Admin verification failed.");
      if (!response.data.sessionToken) throw new Error("Admin session could not be created. Please try again.");
      sessionStorage.setItem("authenticatedUser", JSON.stringify(user));
      sessionStorage.removeItem("userSessionToken");
      sessionStorage.setItem("adminSessionToken", response.data.sessionToken || "");
      sessionStorage.setItem("adminOtpVerified", "true");
      document.cookie = `adminSessionToken=${encodeURIComponent(response.data.sessionToken)}; path=/; max-age=${12 * 60 * 60}; samesite=lax`;
      if (process.env.NODE_ENV !== "production") console.info("[Auth] Admin login successful", { accountType: "Admin" });
      dispatch(login(user));
      router.replace("/admin");
    } catch (err) { setError(err.response?.data?.message || err.message || "Could not verify this code."); }
    finally { setLoading(false); }
  }

  return <main className="flex min-h-screen items-center justify-center bg-slate-950 px-5 text-white"><form onSubmit={verify} className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-8"><h1 className="text-3xl font-bold">Verify admin email</h1><p className="mt-3 text-slate-300">Enter the 6-digit code sent to {email || "your admin email"}.</p><label className="mt-7 block text-sm font-medium">Email verification code<input autoComplete="one-time-code" inputMode="numeric" pattern="[0-9]{6}" maxLength={6} required value={code} onChange={event => setCode(event.target.value.replace(/\D/g, ""))} className="mt-2 w-full rounded-xl border border-white/20 bg-slate-900 px-4 py-4 text-center text-2xl tracking-[0.4em] text-white" /></label>{error && <p role="alert" className="mt-4 text-sm text-red-300">{error}</p>}<button disabled={loading || !email} className="mt-6 w-full rounded-xl bg-cyan-400 px-5 py-4 font-bold text-slate-950 disabled:opacity-50">{loading ? "Verifyingâ€¦" : "Verify and open admin panel"}</button><Link href="/admin-login" className="mt-5 block text-center text-sm text-cyan-300 hover:underline">Back to admin login</Link></form></main>;
}
