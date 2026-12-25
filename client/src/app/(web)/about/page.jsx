import getAgentData from "@/api_calls/getUserData";

export default async function AboutPage() {

const datajs= await getAgentData()
const data= datajs.Agent

  return (
    <div className="bg-[#fcfbf8] text-gray-900">
      
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center">
        <img
          src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1600&auto=format&fit=crop"
          alt="about"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-[#24231e]/60"></div>

        <div className="relative z-10 text-center px-6">
          <p className="uppercase tracking-[5px] text-gray-300 mb-4">
            About Company
          </p>

          <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6">
            Building Dreams Into Reality
          </h1>

          <p className="max-w-2xl mx-auto text-lg text-gray-200 leading-8">
            We provide premium real estate solutions with modern properties,
            trusted services, and luxury living experiences.
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop"
              alt="office"
              className="rounded-3xl shadow-2xl"
            />

            <div className="absolute -bottom-8 -right-8 bg-[#24231e] text-white p-8 rounded-3xl shadow-xl">
              <h2 className="text-4xl font-bold">12+</h2>
              <p className="text-gray-300 mt-2">
                Years Experience
              </p>
            </div>
          </div>

          {/* Right Content */}
          <div>
            <p className="uppercase tracking-[4px] text-gray-500 mb-4">
              Who We Are
            </p>

            <h2 className="text-4xl lg:text-5xl font-bold leading-tight mb-6">
              Trusted Real Estate Company Since 2014
            </h2>

            <p className="text-gray-600 leading-8 mb-6">
              Shree Estate is dedicated to helping clients buy, sell,
              and rent premium properties with complete trust and transparency.
              We specialize in luxury homes, apartments, villas, and commercial spaces.
            </p>

            <p className="text-gray-600 leading-8 mb-8">
              Our experienced team ensures smooth property transactions
              and provides world-class customer support for every client.
            </p>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              
              <div className="bg-gray-100 p-6 rounded-2xl">
                <h3 className="text-2xl font-bold mb-2">
                  500+
                </h3>

                <p className="text-gray-600">
                  Properties Sold
                </p>
              </div>

              <div className="bg-gray-100 p-6 rounded-2xl">
                <h3 className="text-2xl font-bold mb-2">
                  98%
                </h3>

                <p className="text-gray-600">
                  Happy Clients
                </p>
              </div>
            </div>

            <button className="bg-[#24231e] text-white px-8 py-4 rounded-xl font-semibold hover:bg-gray-800 transition">
              Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-gray-100 py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          
          <div className="text-center mb-16">
            <p className="uppercase tracking-[4px] text-gray-500 mb-4">
              Our Values
            </p>

            <h2 className="text-4xl lg:text-5xl font-bold">
              Mission & Vision
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            
            {/* Mission */}
            <div className="bg-[#fcfbf8] p-10 rounded-3xl shadow-lg">
              <div className="w-16 h-16 bg-[#24231e] text-white rounded-2xl flex items-center justify-center text-2xl font-bold mb-6">
                M
              </div>

              <h3 className="text-3xl font-bold mb-4">
                Our Mission
              </h3>

              <p className="text-gray-600 leading-8">
                To provide trusted real estate services and help people
                find the perfect property with transparency, innovation,
                and customer satisfaction.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-[#fcfbf8] p-10 rounded-3xl shadow-lg">
              <div className="w-16 h-16 bg-[#24231e] text-white rounded-2xl flex items-center justify-center text-2xl font-bold mb-6">
                V
              </div>

              <h3 className="text-3xl font-bold mb-4">
                Our Vision
              </h3>

              <p className="text-gray-600 leading-8">
                To become the most trusted luxury real estate brand
                by delivering exceptional properties and world-class
                customer experiences.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          
          <div className="text-center mb-16">
            <p className="uppercase tracking-[4px] text-gray-500 mb-4">
              Experts
            </p>

            <h2 className="text-4xl lg:text-5xl font-bold">
              Meet Our Team
            </h2>
          </div>

         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

  {data.slice(0, 3).map((item, index) => (
    <div
      key={item._id || index}
      className="group bg-[#fcfbf8] rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 border border-[#e5e0d5]"
    >

      {/* IMAGE */}
      <div className="relative overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-80 object-cover group-hover:scale-105 transition duration-500"
        />
      </div>

      {/* CONTENT */}
      <div className="p-8 text-center">

        <h3 className="text-2xl font-bold text-gray-800 mb-1">
          {item.name}
        </h3>

        <p className="text-[#a1844f] font-medium mb-2">
          {item.profession || "Not specified"}
        </p>

        <p className="text-gray-500 mb-4">
          {item.exprince ? `${item.exprince} Years Experience` : "Fresher"}
        </p>

        {/* BADGE STYLE */}
        <span className="inline-block px-4 py-1 text-sm rounded-full bg-gray-100 text-gray-600">
          Verified Professional
        </span>

      </div>

    </div>
  ))}

</div>
        </div>
      </section>
    </div>
  );
}
