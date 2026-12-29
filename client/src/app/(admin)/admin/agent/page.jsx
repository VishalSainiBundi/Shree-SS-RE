
import getAdminUserData from "@/api_calls/getAdminUserData";
import DeleteBtn from "@/components/deleteBtn";
import StatusBtn from "@/components/statusBtn";
import Link from "next/link";
import getAdminProperty from "@/api_calls/getAdminProperty";
import UserAvatar from "@/components/web/UserAvatar";
export default async function  AdminAgentsPage() {
  const agentsJson=await getAdminUserData()
  const agents= agentsJson.Agent || []
  const propertiesJson = await getAdminProperty()
  const properties = propertiesJson.data || []
  const monthStart = new Date()
  monthStart.setDate(1)
  monthStart.setHours(0, 0, 0, 0)
  const newThisMonth = agents.filter((agent) => new Date(agent.createdAt) >= monthStart).length
 return(
        <div className="min-h-screen bg-[#0f172a] text-white">

      {agentsJson?.unauthorized && (
        <div className="m-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-amber-300 bg-amber-50 px-5 py-4">
          <p className="text-sm text-amber-800">
            Admin session expired. Sign in again to load every account, including Inactive ones.
          </p>
          <Link href="/admin-login" className="text-sm font-semibold text-amber-900 underline whitespace-nowrap">
            Sign in again
          </Link>
        </div>
      )}

      
      
      {/* Main Content */}
      <div className="p-6 md:p-10">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-10">
          <div>
            <h1 className="text-4xl font-black">
              Agent <span className="text-cyan-400">Management</span>
            </h1>

            <p className="text-gray-400 mt-2">
              Manage all real estate agents and their performance.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              placeholder="Search agents..."
              className="bg-[#1e293b] border border-white/10 rounded-2xl px-5 py-3 outline-none focus:border-cyan-400 w-full sm:w-80"
            />

            <button className="bg-gradient-to-r from-cyan-500 to-blue-500 text-black px-6 py-3 rounded-2xl font-bold hover:scale-105 transition-all">
              + Add Agent
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
          {[
            {
              title: "Total Agents",
              value: agentsJson.count,
              icon: "👨‍💼",
            },
            {
              title: "Active Agents",
              value: agents.filter((agent) => agent.status).length,
              icon: "✅",
            },
            {
              title: "Agent Listings",
              value: properties.filter((property) => agents.some((agent) => agent.name === property.agent)).length,
              icon: "💰",
            },
            {
              title: "New This Month",
              value: newThisMonth,
              icon: "📈",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">
                    {item.title}
                  </p>

                  <h2 className="text-4xl font-black mt-3">
                    {item.value}
                  </h2>
                </div>

                <div className="w-16 h-16 rounded-2xl bg-cyan-500/20 flex items-center justify-center text-3xl">
                  {item.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Agents Grid */}
        <div className="overflow-x-auto rounded-[28px] border border-white/10 bg-[#0f172a] shadow-2xl">

  <table className="w-full border-collapse text-white">

    {/* Header */}
    <thead>
      <tr className="border-b border-white/10 bg-white/[0.03]">

        <th className="px-6 py-5 text-left text-sm font-semibold text-slate-300 whitespace-nowrap">
          Image
        </th>

        <th className="px-6 py-5 text-left text-sm font-semibold text-slate-300 whitespace-nowrap">
          Name
        </th>

        <th className="px-6 py-5 text-left text-sm font-semibold text-slate-300 whitespace-nowrap">
          View
        </th>

        <th className="px-6 py-5 text-left text-sm font-semibold text-slate-300 whitespace-nowrap">
          Status
        </th>

        <th className="px-6 py-5 text-left text-sm font-semibold text-slate-300 whitespace-nowrap">
          Top Agent
        </th>

        <th className="px-6 py-5 text-center text-sm font-semibold text-slate-300 whitespace-nowrap">
          Actions
        </th>

      </tr>
    </thead>

    {/* Body */}
    <tbody className="divide-y divide-white/5">

      {agents.map((cat, index) => (
        <tr
          key={index}
          className="hover:bg-white/[0.03] transition-all duration-300"
        >

          {/* IMAGE */}
          <td className="px-6 py-5">

            <UserAvatar
              src={cat.image}
              name={cat.name}
              className="h-16 w-20 rounded-2xl border border-white/10"
              imageClassName="rounded-2xl"
            />

          </td>

          {/* NAME */}
          <td className="px-6 py-5">

            <div>

              <h2 className="text-base font-semibold text-white whitespace-nowrap">
                {cat.name}
              </h2>

              <p className="text-sm text-slate-400 mt-1">
                Real Estate Agent
              </p>

            </div>

          </td>

          {/* VIEW */}
          <td className="px-6 py-5">
<a href={`/admin/agent/single/${cat._id}`}>
            <button className="bg-cyan-500 hover:bg-cyan-400 text-black px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 whitespace-nowrap">
              View
            </button>
            </a>

          </td>

          {/* STATUS */}
          <StatusBtn status={cat.status} id={cat._id} flag="0" lable="status" url={'user/'}/>
          {/* TOP AGENT */}
         <StatusBtn status={cat.is_top} id={cat._id} flag="1" lable="is_top" url={'user/'}/>


          {/* ACTIONS */}
          <td className="px-6 py-5">

            <div className="flex items-center justify-center gap-3">

              

              <DeleteBtn id={cat._id} url={'user/'}/>
              <Link href={`/admin/edit/agent/${cat._id}`} className="rounded-xl border border-cyan-400 px-4 py-2 text-cyan-300 hover:bg-cyan-400/10">Edit</Link>

            </div>

          </td>

        </tr>
      ))}

    </tbody>
  </table>
</div>

      </div>
    </div>
    )
}
