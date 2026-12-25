import Link from "next/link";
import getUserData from "@/api_calls/getUserData";
import StatusBtn from "@/components/statusBtn";
import DeleteBtn from "@/components/deleteBtn";

export default async function AdminOwnersPage() {
  const { Property_Owner: owners = [] } = await getUserData();
  return <section className="min-h-screen bg-slate-50 p-6 text-slate-900 md:p-10"><h1 className="text-4xl font-black">Owner Management</h1><p className="mb-8 mt-2 text-slate-500">Manage property owner accounts.</p><div className="overflow-x-auto rounded-2xl border bg-white"><table className="w-full text-left"><thead className="bg-slate-100"><tr>{["Name", "Email", "Phone", "Status", "Actions"].map(x => <th key={x} className="px-5 py-4">{x}</th>)}</tr></thead><tbody className="divide-y">{owners.map(owner => <tr key={owner._id}><td className="px-5 py-4 font-semibold">{owner.name}</td><td className="px-5 py-4">{owner.email}</td><td className="px-5 py-4">{owner.number || "—"}</td><td className="px-5 py-4"><StatusBtn status={owner.status} id={owner._id} flag="0" lable="status" url="user/" /></td><td className="px-5 py-4"><div className="flex gap-2"><Link className="rounded-xl bg-blue-600 px-4 py-2 text-white" href={`/admin/edit/owner/${owner._id}`}>Edit</Link><DeleteBtn id={owner._id} url="user/" /></div></td></tr>)}</tbody></table>{owners.length === 0 && <p className="p-8 text-center text-slate-500">No owners found.</p>}</div></section>;
}
