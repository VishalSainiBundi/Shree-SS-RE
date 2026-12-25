 "use client"

import { useParams } from "next/navigation"
import Link from "next/link"

const ContectProperty=({agentdata})=> {
console.log(agentdata,"AA")
 const param= useParams()
 const _id= param._id 
 console.log(_id,"W")

const agent= (agentdata || []).find(
    (i)=> String(i._id) === String(_id)
)
console.log(agent,"email")
  // NOT FOUND
  if (!agent) {
    return (
      <div className="min-h-screen flex items-center justify-center text-4xl font-bold">
        Agent Not Found
      </div>
    )
  }

  return (
    <section className="min-h-screen bg-gradient-to-br from-[#f7f5f0] via-[#fcfbf8] to-[#eeeae0] py-16 px-4 md:px-8">

      <div className="max-w-7xl mx-auto">

        {/* MAIN CARD */}
        <div className="bg-[#fcfbf8] rounded-[40px] overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.08)]">

          <div className="grid lg:grid-cols-[420px_1fr]">

            {/* LEFT SIDEBAR */}
            <div className="bg-[#24231e] text-white p-8 md:p-10">

              {/* AGENT IMAGE */}
              <div className="flex flex-col items-center text-center">

                <img
                  src={agent.image}
                  alt={agent.name}
                  className="w-44 h-44 rounded-full object-cover border-4 border-white/20 shadow-2xl"
                />

                <h1 className="text-4xl font-black mt-6">
                  {agent.name}
                </h1>

                <p className="text-gray-300 mt-2 text-lg">
                  Premium Property Agent
                </p>

                {/* REVIEW */}
                <div className="mt-6 bg-[#fcfbf8]/10 px-6 py-4 rounded-3xl w-full">

                  <h2 className="text-3xl font-bold">
                    ⭐ {agent.review || 4.9}
                  </h2>

                  <p className="text-gray-300 mt-1">
                    Client Reviews
                  </p>

                </div>

              </div>

              {/* CONTACT INFO */}
              <div className="mt-10 space-y-5">

                <div className="bg-[#fcfbf8]/10 rounded-2xl p-5">

                  <p className="text-gray-400 text-sm">
                    Contact Number
                  </p>

                  <h3 className="text-xl font-semibold mt-1">
                    {agent.number}
                  </h3>

                </div>

                <div className="bg-[#fcfbf8]/10 rounded-2xl p-5">

                  <p className="text-gray-400 text-sm">
                    Email Address
                  </p>

                  <h3 className="text-lg font-semibold mt-1 break-all">
                    {agent.email}
                  </h3>

                </div>

                <div className="bg-[#fcfbf8]/10 rounded-2xl p-5">

                  <p className="text-gray-400 text-sm">
                    Location
                  </p>

                  <h3 className="text-xl font-semibold mt-1">
                    {agent.location}, {agent.state}
                  </h3>

                </div>

              </div>

              {/* SOCIAL BUTTONS */}
              <div className="grid grid-cols-2 gap-4 mt-8">

                <button className="bg-green-500 hover:bg-green-600 py-4 rounded-2xl font-semibold transition-all duration-300">
                  WhatsApp
                </button>

                <button className="bg-[#a1844f] hover:bg-[#8b7040] py-4 rounded-2xl font-semibold transition-all duration-300">
                  Twitter
                </button>

              </div>

            </div>

            {/* RIGHT CONTENT */}
            <div className="p-6 md:p-10">

              {/* TOP */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

                <div>

                  <h2 className="text-5xl font-black text-gray-900">
                    About Agent
                  </h2>

                  <p className="text-gray-500 mt-3 text-lg">
                    Trusted real estate consultant with premium property listings.
                  </p>

                </div>

                <div className="bg-[#f7f5f0] rounded-3xl px-8 py-5 text-center">

                  

                  <p className="text-gray-500 mt-1">
                    Properties Listed
                  </p>

                </div>

              <Link
                href={`/contect-dropdown/EmailForm?agentId=${encodeURIComponent(agent._id)}&agentEmail=${encodeURIComponent(agent.email || "")}`}
                className="mt-8 inline-flex rounded-2xl bg-[#24231e] px-7 py-4 font-semibold text-white transition hover:bg-gray-800"
              >
                Email this agent
              </Link>

              </div>

              {/* DESCRIPTION */}
              <div className="mt-10 bg-[#f8fafc] rounded-[30px] p-8 border border-[#e5e0d5]">

                <h3 className="text-3xl font-bold text-black mb-5">
                  Agent Description
                </h3>

                <p className="text-gray-600 leading-9 text-lg">
                  {agent.description || "Professional real estate agent specializing in luxury villas, apartments, rental homes, and commercial properties. Helping clients find premium properties with trusted guidance and expert consultation."}
                </p>

              </div>

            
              

            </div>

          </div>

        </div>

      </div>

    </section>
  )
}

export default ContectProperty
