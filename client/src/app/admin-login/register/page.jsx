"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { axiosApiInstance } from "@/helper/helper";

export default function AdminRegistrationPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function register(event) {
    event.preventDefault(); setError("");
    if (form.password.length < 8) return setError("Password must be at least 8 characters.");
    if (form.password !== form.confirmPassword) return setError("Passwords do not match.");
    setLoading(true);
    try {
      const response = await axiosApiInstance.post("user/register", {
        name: form.name.trim(), email: form.email.trim(), password: form.password,
        c_password: form.confirmPassword, type: "Admin",
      });
      if (response.data?.flag !== 0) throw new Error(response.data?.message || response.data?.msg || "Could not create admin account.");
      router.push(`/auth/register/otp_verify/${encodeURIComponent(form.email.trim())}`);
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Could not create admin account.");
    } finally { setLoading(false); }
  }

  const inputClass = "w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white outline-none focus:border-cyan-400";
  return <main className="flex min-h-screen items-center justify-center bg-slate-950 px-5 py-10 text-white"><form onSubmit={register} className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-8"><h1 className="text-3xl font-bold">Admin registration</h1><p className="mt-2 text-slate-300">Create an admin account and verify your email to continue.</p><div className="mt-7 grid gap-4"><label className="grid gap-2 text-sm">Full name<input autoComplete="name" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className={inputClass} /></label><label className="grid gap-2 text-sm">Email<input type="email" autoComplete="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className={inputClass} /></label><label className="grid gap-2 text-sm">Password<input type="password" autoComplete="new-password" minLength={8} required value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} className={inputClass} /></label><label className="grid gap-2 text-sm">Confirm password<input type="password" autoComplete="new-password" required value={form.confirmPassword} onChange={e => setForm({ ...form, confirmPassword: e.target.value })} className={inputClass} /></label></div>{error && <p role="alert" className="mt-4 text-sm text-red-300">{error}</p>}<button disabled={loading} className="mt-6 w-full rounded-xl bg-cyan-400 px-5 py-4 font-bold text-slate-950 disabled:opacity-50">{loading ? "Creating account…" : "Register admin account"}</button><Link href="/admin-login" className="mt-5 block text-center text-sm text-cyan-300 hover:underline">Already registered? Admin login</Link></form></main>;
}
