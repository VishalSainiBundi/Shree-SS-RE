import Link from "next/link";
import getAdminProperty from "@/api_calls/getAdminProperty"
import getUserData from "@/api_calls/getUserData"
import PropertyCardMedia from "@/components/web/PropertyCardMedia";

export default async function RealEstateAdminDashboard() {


const propertiesdata= await getAdminProperty()
  const properties= propertiesdata.data
  const ImgUrl = propertiesdata.imgUrl || propertiesdata.ImgUrl || ""
  const usersData = await getUserData()
  const agents = usersData.Agent || []
  const clients = usersData.Client || []
  const activeProperties = properties.filter((property) => property.status).length
  const activeAgents = agents.filter((agent) => agent.status).length
  const chartProperties = [...properties].sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0)).slice(0, 7)
  const maxPrice = Math.max(...chartProperties.map((property) => Number(property.price) || 0), 1)

  const stats = [
    {
      title: "Total Properties",
      value: properties.length,
      change: `${activeProperties} active listings`,
      icon: "🏠",
    },
    {
      title: "Active Agents",
      value: activeAgents,
      change: `${agents.length} total agents`,
      icon: "👨‍💼",
    },
    {
      title: "Listed Property Value",
      value: `₹${properties.reduce((sum, property) => sum + (Number(property.price) || 0), 0).toLocaleString("en-IN")}`,
      change: "Sum of current listing prices",
      icon: "💰",
    },
    {
      title: "New Clients",
      value: clients.length,
      change: `${clients.filter((client) => client.status).length} active clients`,
      icon: "📈",
    },
  ];

  

  const recentProperties = [...properties]
    .sort((a, b) => new Date(b.updatedAt || b.createdAt || 0) - new Date(a.updatedAt || a.createdAt || 0))
    .slice(0, 5);

  return (
    <div className="min-h-screen bg-[#0f172a] text-white flex">

      

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Topbar */}
        <header className="fixed top-0 left-0 right-0 lg:left-72 flex flex-col md:flex-row md:items-center md:justify-between mb-10 gap-4 px-6 md:px-10 py-6 border-b border-white/10 bg-[#020617]/80 backdrop-blur-xl z-50">
          <div>
            <h2 className="text-3xl font-bold">Dashboard Overview</h2>

            <p className="text-gray-400 mt-1">
              Welcome back, Admin 👋
            </p>
          </div>

          <div className="flex items-center gap-4">
            <input
              type="text"
              placeholder="Search properties..."
              className="bg-[#1e293b] border border-white/10 rounded-2xl px-5 py-3 outline-none focus:border-cyan-400 w-full md:w-80"
            />

            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center justify-center text-black font-bold text-lg">
              
            </div>
          </div>
        </header>

        <section className="p-6 md:p-10 space-y-10 mt-25">
          {propertiesdata?.unauthorized && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-amber-300 bg-amber-50 px-5 py-4">
              <p className="text-sm text-amber-800">
                Admin session expired. Sign in again to load every property, including Inactive listings.
              </p>
              <Link href="/admin-login" className="text-sm font-semibold text-amber-900 underline whitespace-nowrap">
                Sign in again
              </Link>
            </div>
          )}
          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {stats.map((item, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:scale-[1.02] transition-all duration-300 shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">{item.title}</p>

                    <h3 className="text-4xl font-black mt-3">
                      {item.value}
                    </h3>
                  </div>

                  <div className="w-16 h-16 rounded-2xl bg-cyan-500/20 flex items-center justify-center text-3xl">
                    {item.icon}
                  </div>
                </div>

                <p className="text-cyan-400 mt-5 text-sm font-medium">
                  {item.change}
                </p>
              </div>
            ))}
          </div>

          {/* Charts & Activity */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            {/* Revenue Chart */}
            <div className="xl:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-8">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-2xl font-bold">
                    Property Price Comparison
                  </h3>

                  <p className="text-gray-400 mt-1">
                    Current asking prices for the highest priced listings
                  </p>
                </div>

                <Link href="/admin/property" className="rounded-2xl bg-cyan-500 px-5 py-3 font-semibold text-black transition-all hover:scale-105">
                  Open Property Register
                </Link>
              </div>

              <div className="h-80 flex items-end gap-5">
                {chartProperties.map((property) => (
                  <div
                    key={property._id}
                    className="flex-1 flex flex-col items-center gap-3"
                  >
                    <div
                      className="w-full bg-gradient-to-t from-cyan-500 to-blue-500 rounded-t-3xl hover:opacity-80 transition-all"
                      style={{ height: `${Math.max(8, ((Number(property.price) || 0) / maxPrice) * 100)}%` }}
                    ></div>

                    <span className="text-gray-400 text-xs truncate w-full text-center" title={property.name}>
                      {property.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Activity */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
              <h3 className="text-2xl font-bold">
                Recent Activity
              </h3>

              <p className="text-gray-400 mt-1 mb-8">
                Latest updates from your platform
              </p>

              <div className="space-y-5">
                {recentProperties.map((property) => (
                  <div
                    key={property._id}
                    className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-all"
                  >
                    <div className="w-3 h-3 rounded-full bg-cyan-400 mt-2"></div>

                    <div>
                      <p className="font-medium">{property.name} {property.status ? "is active" : "is inactive"}</p>

                      <span className="text-sm text-gray-400">
                        {property.updatedAt || property.createdAt ? new Date(property.updatedAt || property.createdAt).toLocaleDateString() : "Date unavailable"}
                      </span>
                    </div>
                  </div>
                ))}
                {recentProperties.length === 0 && <p className="text-gray-400">No property activity yet.</p>}
              </div>
            </div>
          </div>

          {/* Properties */}
          <div>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-3xl font-bold">
                  Featured Properties
                </h3>

                <p className="text-gray-400 mt-1">
                  Manage all listed properties
                </p>
              </div>

              <Link href="/add_property" className="rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-3 font-bold text-black transition-all hover:scale-105">
                + Add Property
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {properties.map((property) => (
                <div
                  key={property._id}
                  className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:-translate-y-2 transition-all duration-300 shadow-xl"
                >
                  <PropertyCardMedia property={property} baseUrl={ImgUrl} className="aspect-[4/3] w-full" />

                  <div className="p-6">
                    <div className="flex items-center justify-between">
                      <h4 className="text-2xl font-bold">
                        {property.name}
                      </h4>

                      <span
                        className={`px-4 py-2 rounded-full text-sm font-semibold ${
                          property.status
                            ? "bg-green-500/20 text-green-400"
                            : "bg-red-500/20 text-red-400"
                        }`}
                      >
                        {property.status ? "Active" : "Inactive"}
                      </span>
                    </div>

                    <p className="text-gray-400 mt-3">
                      📍 {property.location}
                    </p>

                    <div className="flex items-center justify-between mt-6">
                      <h5 className="text-3xl font-black text-cyan-400">
                        {property.price}
                      </h5>

                      <Link href={`/view/${property._id}`} className="rounded-2xl bg-white px-5 py-3 font-semibold text-black transition-all hover:scale-105">
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
