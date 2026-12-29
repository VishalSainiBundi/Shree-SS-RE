"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { axiosApiInstance } from "@/helper/helper";

export default function AgentDashboard() {
  const router = useRouter();
  const [agent, setAgent] = useState(null);
  const [properties, setProperties] = useState([]);
  const [visits, setVisits] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const user = JSON.parse(sessionStorage.getItem("authenticatedUser") || "null");
    if (!user || user.type !== "Agent") {
      router.replace("/auth");
      return;
    }
    setAgent(user);
    Promise.allSettled([
      axiosApiInstance.get("property/mine"),
      axiosApiInstance.get(`user/agent-visits/${encodeURIComponent(user.email)}`),
    ]).then(([propertyResult, visitResult]) => {
      if (!active) return;
      const allProperties = propertyResult.status === "fulfilled" ? propertyResult.value.data?.data || [] : [];
      setProperties(allProperties);
      setVisits(visitResult.status === "fulfilled" ? visitResult.value.data?.visits || [] : []);
      setLoading(false);
    });
    return () => { active = false; };
  }, [router]);

  const upcoming = useMemo(() => visits.filter((visit) => new Date(visit.visitDate) >= new Date()), [visits]);
  if (!agent) return <main className="min-h-screen bg-slate-950" />;

  return <main className="min-h-screen bg-slate-950 px-4 py-8 text-white md:px-8">
    <div className="mx-auto max-w-6xl">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div><p className="text-sm font-semibold uppercase tracking-[.25em] text-amber-300">Shree SS Real Estate</p><h1 className="mt-2 text-3xl font-bold">Agent dashboard</h1><p className="mt-1 text-slate-400">Welcome, {agent.name}</p></div>
        <Link href={`/property_owner/editform/${agent._id}`} className="rounded-xl bg-amber-300 px-5 py-3 font-bold text-slate-950">Edit profile</Link>
      </header>
      <section className="mb-8 grid gap-4 sm:grid-cols-3">
        <Stat label="My properties" value={properties.length} />
        <Stat label="Client visits" value={visits.length} />
        <Stat label="Upcoming visits" value={upcoming.length} />
      </section>
      <section className="mb-8 rounded-2xl border border-white/10 bg-[#fcfbf8]/[.04] p-6">
        <h2 className="mb-4 text-xl font-bold">My profile</h2>
        <div className="grid gap-3 text-sm text-slate-300 sm:grid-cols-2"><p><span className="text-slate-500">Name:</span> {agent.name}</p><p><span className="text-slate-500">Email:</span> {agent.email}</p></div>
      </section>
      <section className="mb-8">
        <h2 className="mb-4 text-xl font-bold">My properties</h2>
        {loading ? <p className="text-slate-400">Loading dashboard…</p> : properties.length ? <div className="grid gap-4 md:grid-cols-2">{properties.map((item) => <article key={item._id} className="rounded-2xl border border-white/10 bg-[#fcfbf8]/[.04] p-5"><h3 className="text-lg font-semibold">{item.name || item.title || "Property"}</h3><p className="mt-2 text-slate-400">{item.location}, {item.city || item.state}</p><p className="mt-3 font-bold text-amber-300">₹ {Number(item.price || 0).toLocaleString("en-IN")}</p><p className="mt-1 text-sm text-slate-400">Status: {item.status ? "Active" : "Inactive"}</p></article>)}</div> : <Empty text="No properties are assigned to your account yet." />}
      </section>
      <section className="mb-8">
        <h2 className="mb-4 text-xl font-bold">Client visits</h2>
        {visits.length ? <div className="space-y-3">{visits.map((visit) => <article key={visit._id} className="flex flex-wrap justify-between gap-2 rounded-xl border border-white/10 bg-[#fcfbf8]/[.04] p-4"><div><p className="font-semibold">{visit.name} <span className="font-normal text-slate-400">· {visit.email}</span></p><p className="mt-1 text-sm text-slate-400">{visit.propertyName || visit.propertyType || "Property visit"} · {visit.location || visit.city || visit.state}</p>{visit.contact && <p className="mt-1 text-sm text-slate-400">Contact: {visit.contact}</p>}</div><p className="text-sm text-amber-300">{visit.visitDate ? new Date(visit.visitDate).toLocaleString() : "Date pending"}</p></article>)}</div> : <Empty text="No client visits have been booked yet." />}
      </section>
      <section>
        <h2 className="mb-4 text-xl font-bold">Client messages</h2>
        <Empty text="Client enquiries are sent to your email address. Check your inbox for new messages." />
      </section>
    </div>
  </main>;
}

function Stat({ label, value }) { return <div className="rounded-2xl border border-white/10 bg-[#fcfbf8]/[.04] p-5"><p className="text-sm text-slate-400">{label}</p><p className="mt-2 text-3xl font-bold text-amber-300">{value}</p></div>; }
function Empty({ text }) { return <p className="rounded-xl border border-dashed border-white/15 p-5 text-slate-400">{text}</p>; }
