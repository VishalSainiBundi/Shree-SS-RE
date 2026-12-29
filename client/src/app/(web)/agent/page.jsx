import SearchSection from "@/components/web/agentSearch"
import getAgentData from "@/api_calls/getUserData"
import Link from "next/link"


export default async function AgentsPage() {

const agent= await getAgentData()
const agentData= agent.Agent

  const reviews = [
    {
      id: 1,
      name: "Rahul Jain",
      review:
        "Amazing service and professional guidance throughout the property buying process.",
      rating: "★★★★★",
    },
    {
      id: 2,
      name: "Sneha Gupta",
      review:
        "The agent helped us find the perfect luxury villa with great support and communication.",
      rating: "★★★★★",
    },
    {
      id: 3,
      name: "Amit Verma",
      review:
        "Highly recommended real estate team with premium property listings and smooth process.",
      rating: "★★★★★",
    },
  ]

  return (
    <main className="min-h-screen bg-[#f7f5f0] overflow-hidden">

      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center text-center px-6 overflow-hidden">

        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=max"
          alt="Full view of a contemporary residence"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full bg-[#171713] object-contain object-top"
        />

        <SearchSection agentData={agentData}/>

        <div className="absolute inset-0 bg-[#24231e]/70" />

        <div className="relative z-10 max-w-5xl">

          <p className="text-white/70 uppercase tracking-[5px] text-sm mb-4">
            Professional Experts
          </p>

          <h1 className="text-white text-5xl md:text-7xl font-bold leading-tight">
            Meet Our
            <br />
            Real Estate Agents
          </h1>

          <p className="text-white/70 text-lg mt-6 max-w-2xl mx-auto">
            Explore top-rated property consultants, luxury home advisors,
            and investment experts across India.
          </p>

        </div>

      </section>


      {/* Agents Section */}
      <section id="agent-directory" className="relative z-20 -mt-20 scroll-mt-28 px-6 pb-24">

        <div className="max-w-7xl mx-auto">

          <div className="flex flex-col md:flex-row items-center justify-between gap-5 mb-14">

            <div>
              <p className="uppercase tracking-[5px] text-gray-400 text-sm">
                Top Property Experts
              </p>

              <h2 className="text-4xl md:text-5xl font-bold mt-4">
                Featured Agents
              </h2>
            </div>

            <Link href="#agent-directory" className="rounded-2xl border border-black px-8 py-4 font-semibold transition-all duration-300 hover:bg-[#24231e] hover:text-white">
              View All Agents
            </Link>

          </div>


          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

            {agentData.map((agent) => (

              <div
                key={agent._id}
                className="group bg-[#fcfbf8] rounded-[35px] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              >

                <div className="relative overflow-hidden">

                  <img
                    src={agent.image}
                    alt={agent.name}
                    className="w-full h-[340px] object-cover group-hover:scale-110 transition-all duration-700"
                  />

                  <div className="absolute top-5 right-5 bg-[#24231e] text-white px-5 py-2 rounded-full text-sm font-medium">
                    {agent.rating} ★
                  </div>

                </div>

                <div className="p-8">

                  <h3 className="text-3xl font-bold">
                    {agent.name}
                  </h3>

                  <p className="text-gray-500 text-lg mt-3">
                    {agent.role}
                  </p>

                  <p className="text-gray-400 mt-2">
                    {agent.location}
                  </p>

                  <div className="flex items-center justify-between mt-8 border-t pt-6">

                    <div>
                      <p className="text-gray-400 text-sm">
                        Reviews
                      </p>

                      <h4 className="text-xl font-bold mt-1">
                        {agent.reviews}+
                      </h4>
                    </div>
<Link href={`/agent/single/${agent._id}`} className="rounded-2xl bg-[#24231e] px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-gray-900">
                     View detail
</Link>
                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>

      </section>


      {/* Reviews Section */}
      <section className="px-6 pb-24">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">

            <p className="uppercase tracking-[5px] text-gray-400 text-sm">
              Client Feedback
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mt-4">
              What Clients Say
            </h2>

          </div>


          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {reviews.map((item) => (

              <div
                key={item.id}
                className="bg-[#fcfbf8] rounded-[35px] shadow-xl p-10 hover:-translate-y-2 transition-all duration-500"
              >

                <div className="text-yellow-500 text-2xl mb-6">
                  {item.rating}
                </div>

                <p className="text-gray-500 text-lg leading-relaxed">
                  {item.review}
                </p>

                <div className="mt-8 border-t pt-6">

                  <h3 className="text-2xl font-bold">
                    {item.name}
                  </h3>

                  <p className="text-gray-400 mt-2">
                    Happy Client
                  </p>

                </div>

              </div>
            ))}

          </div>

        </div>

      </section>


      {/* CTA Section */}
      <section className="px-6 pb-24">

        <div className="max-w-7xl mx-auto bg-[#24231e] rounded-[40px] p-12 md:p-20 text-center text-white">

          <p className="uppercase tracking-[5px] text-white/60 text-sm">
            Start Your Journey
          </p>

          <h2 className="text-4xl md:text-6xl font-bold mt-5 leading-tight">
            Connect With
            <br />
            Property Experts
          </h2>

          <p className="text-white/70 text-lg mt-6 max-w-2xl mx-auto">
            Our experienced agents are ready to help you discover premium
            homes, luxury villas, and investment-ready properties.
          </p>

          <Link href="/properties" className="mt-10 inline-flex rounded-2xl bg-[#fcfbf8] px-10 py-4 font-semibold text-black transition-all duration-300 hover:scale-105">
            Explore Properties
          </Link>

        </div>

      </section>

    </main>
  )
}
