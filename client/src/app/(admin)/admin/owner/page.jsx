import Link from "next/link";
import { Check, Crown, Users, UserRoundX } from "lucide-react";
import getAdminUserData from "@/api_calls/getAdminUserData";
import StatusBtn from "@/components/statusBtn";
import DeleteBtn from "@/components/deleteBtn";

const initials = (name = "") => name.trim().split(/\s+/).slice(0, 2).map((part) => part[0] || "").join("").toUpperCase() || "O";

export default async function AdminOwnersPage() {
  const ownersData = await getAdminUserData();
  const owners = ownersData?.Property_Owner || [];
  const activeOwners = owners.filter((owner) => owner.status).length;
  const inactiveOwners = owners.length - activeOwners;
  const stats = [
    { label: "Total owners", value: owners.length, icon: Users },
    { label: "Active accounts", value: activeOwners, icon: Check },
    { label: "Inactive accounts", value: inactiveOwners, icon: UserRoundX },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-[#f3eee3] px-4 py-7 text-slate-900 sm:px-6 md:px-10 md:py-10">
      <div className="mx-auto max-w-[1500px]">
        <header className="mb-8 flex flex-col justify-between gap-5 border-b border-[#dfd9cc] pb-7 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#987943]"><Crown size={14} /> Account directory</p>
            <h1 className="font-serif text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">Property owners</h1>
            <p className="mt-2 text-sm text-slate-500">Review owner accounts and manage access from one place.</p>
          </div>
          <div className="rounded-2xl border border-[#e5dece] bg-white/80 px-5 py-3 shadow-sm">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">Owner accounts</p>
            <p className="mt-1 font-serif text-2xl font-bold text-slate-900">{owners.length.toLocaleString("en-IN")}</p>
          </div>
        </header>

        {ownersData?.unauthorized && <div className="mb-6 flex flex-col justify-between gap-4 rounded-2xl border border-amber-300 bg-amber-50 px-5 py-4 sm:flex-row sm:items-center"><p className="text-sm text-amber-800">Admin session expired. Sign in again to load all owner accounts.</p><Link href="/admin-login" className="whitespace-nowrap text-sm font-semibold text-amber-900 underline">Sign in again</Link></div>}

        <div className="mb-7 grid gap-4 sm:grid-cols-3">
          {stats.map(({ label, value, icon: Icon }) => <article key={label} className="flex items-center justify-between rounded-2xl border border-[#e5dece] bg-white p-5 shadow-[0_8px_24px_rgba(35,31,24,0.05)]"><div><p className="text-xs font-medium text-slate-500">{label}</p><p className="mt-2 font-serif text-3xl font-bold text-slate-900">{value}</p></div><span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#e5d9bd] bg-[#f7f2e7] text-[#95763f]"><Icon size={19} /></span></article>)}
        </div>

        <div className="overflow-hidden rounded-3xl border border-[#e2dccf] bg-white shadow-[0_16px_42px_rgba(35,31,24,0.07)]">
          <div className="flex items-center justify-between border-b border-[#ebe6dc] px-5 py-4 sm:px-7">
            <div><h2 className="font-serif text-xl font-semibold text-slate-900">Owner directory</h2><p className="mt-1 text-xs text-slate-500">{owners.length} {owners.length === 1 ? "account" : "accounts"}</p></div>
            <span className="rounded-full border border-[#e5dece] bg-[#faf8f3] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#806533]">All accounts</span>
          </div>
          {owners.length ? <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left">
              <thead className="bg-[#f8f6f1] text-[10px] uppercase tracking-[0.14em] text-slate-500"><tr><th className="px-6 py-4 font-semibold">Owner</th><th className="px-5 py-4 font-semibold">Email</th><th className="px-5 py-4 font-semibold">Phone</th><th className="px-5 py-4 font-semibold">Account status</th><th className="px-6 py-4 text-right font-semibold">Actions</th></tr></thead>
              <tbody className="divide-y divide-[#eee9df]">{owners.map((owner) => <tr key={owner._id} className="transition-colors hover:bg-[#fcfbf8]">
                <td className="px-6 py-4"><div className="flex min-w-0 items-center gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#dfd1b2] bg-[#f7f2e7] text-xs font-bold text-[#806533]">{initials(owner.name)}</span><span className="min-w-0"><span className="block max-w-[220px] truncate text-sm font-semibold text-slate-800">{owner.name || "Unnamed owner"}</span><span className="mt-0.5 block text-[10px] text-slate-400">Property owner</span></span></div></td>
                <td className="px-5 py-4 text-sm text-slate-600">{owner.email || "—"}</td>
                <td className="px-5 py-4 text-sm text-slate-600">{owner.number || "—"}</td>
                <td className="px-5 py-4"><StatusBtn status={owner.status} id={owner._id} flag="0" lable="status" url="user/" tableCell={false} /></td>
                <td className="px-6 py-4"><div className="ml-auto grid w-[190px] grid-cols-2 gap-2 [&_button]:h-10 [&_button]:w-full [&_button]:rounded-xl [&_button]:px-2 [&_button]:py-0 [&_button]:text-xs"><Link className="flex h-10 items-center justify-center rounded-xl border border-[#dfd1b2] bg-[#f8f4e9] text-xs font-semibold text-[#806533] transition hover:bg-[#efe5cf]" href={`/admin/edit/owner/${owner._id}`}>Edit</Link><DeleteBtn id={owner._id} url="user/" /></div></td>
              </tr>)}</tbody>
            </table>
          </div> : <div className="px-6 py-16 text-center"><span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f7f2e7] text-[#987943]"><Users size={23} /></span><h3 className="mt-4 font-serif text-xl font-semibold text-slate-800">No owners found</h3><p className="mt-2 text-sm text-slate-500">Owner accounts will appear here when registered.</p></div>}
        </div>
      </div>
    </section>
  );
}
