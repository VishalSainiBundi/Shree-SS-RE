"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { axiosApiInstance, notify } from "@/helper/helper";

const fieldClass = "w-full rounded-xl border border-white/15 bg-white/[.06] px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-amber-300";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [step, setStep] = useState("request");
  const [busy, setBusy] = useState(false);

  const requestCode = async (event) => {
    event.preventDefault();
    setBusy(true);
    try {
      const response = await axiosApiInstance.post("user/forgot-password", { email });
      notify(response.data.message, 0);
      if (response.data.flag === 0) setStep("reset");
    } catch (error) {
      notify(error.response?.data?.message || "Reset code send nahi ho saka. Dobara try karein.", 1);
    } finally { setBusy(false); }
  };

  const resetPassword = async (event) => {
    event.preventDefault();
    if (password.length < 8) return notify("Password kam se kam 8 characters ka hona chahiye.", 1);
    if (password !== confirmPassword) return notify("Passwords match nahi karte.", 1);
    setBusy(true);
    try {
      const response = await axiosApiInstance.post("user/reset-password", { email, code, password, confirmPassword });
      notify(response.data.message, 0);
      router.push("/auth");
    } catch (error) {
      notify(error.response?.data?.message || "Password reset nahi ho saka. Dobara try karein.", 1);
    } finally { setBusy(false); }
  };

  return <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-12 text-white">
    <section className="w-full max-w-md rounded-3xl border border-white/10 bg-white/[.05] p-7 shadow-2xl sm:p-9">
      <Link href="/auth" className="text-sm text-amber-300 hover:underline">← Back to login</Link>
      <p className="mt-7 text-xs font-bold uppercase tracking-[.25em] text-amber-300">Shree SS Real Estate</p>
      <h1 className="mt-2 text-3xl font-bold">Forgot password?</h1>
      <p className="mt-2 text-sm leading-6 text-slate-400">{step === "request" ? "Apna account email dein. Hum 10 minute valid reset code bhejenge." : `Reset code ${email} par bheja gaya hai. Code aur naya password enter karein.`}</p>
      {step === "request" ? <form onSubmit={requestCode} className="mt-7 space-y-5">
        <label className="block text-sm text-slate-300">Email address<input required type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} className={`${fieldClass} mt-2`} placeholder="you@example.com" /></label>
        <button disabled={busy} className="w-full rounded-xl bg-amber-300 px-4 py-3 font-bold text-slate-950 disabled:opacity-60">{busy ? "Sending code…" : "Send reset code"}</button>
      </form> : <form onSubmit={resetPassword} className="mt-7 space-y-4">
        <label className="block text-sm text-slate-300">6-digit reset code<input required inputMode="numeric" pattern="[0-9]{6}" maxLength={6} value={code} onChange={(event) => setCode(event.target.value.replace(/\D/g, ""))} className={`${fieldClass} mt-2`} placeholder="000000" /></label>
        <label className="block text-sm text-slate-300">New password<input required minLength={8} type="password" autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} className={`${fieldClass} mt-2`} placeholder="At least 8 characters" /></label>
        <label className="block text-sm text-slate-300">Confirm new password<input required minLength={8} type="password" autoComplete="new-password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} className={`${fieldClass} mt-2`} placeholder="Enter password again" /></label>
        <button disabled={busy} className="w-full rounded-xl bg-amber-300 px-4 py-3 font-bold text-slate-950 disabled:opacity-60">{busy ? "Updating password…" : "Reset password"}</button>
        <button type="button" onClick={() => setStep("request")} className="w-full py-2 text-sm text-amber-300 hover:underline">Request another code</button>
      </form>}
    </section>
  </main>;
}
