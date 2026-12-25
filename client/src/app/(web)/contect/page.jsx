"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { axiosApiInstance, notify } from "@/helper/helper";

export default function ContactPage() {
  const router = useRouter();
  const user = useSelector((state) => state.user.user);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const sessionToken = sessionStorage.getItem("userSessionToken");
    if (!user?.email || user.type !== "Client" || !sessionToken) {
      notify("Please log in with your Client account to send a message.", 1);
      router.push(`/auth?redirect=${encodeURIComponent("/contect")}`);
      return;
    }

    const form = event.currentTarget;
    const message = new FormData(form).get("message");
    if (!message?.trim()) {
      notify("Please enter a message.", 1);
      return;
    }

    setSending(true);
    try {
      const response = await axiosApiInstance.post("/user/send-email", { message }, {
        headers: { Authorization: `Bearer ${sessionToken}` },
      });
      notify(response.data.message || "Message sent successfully.", 0);
      form.reset();
    } catch (error) {
      if (error.response?.status === 401 || error.response?.status === 403) {
        notify("Please log in with your Client account to send a message.", 1);
        router.push(`/auth?redirect=${encodeURIComponent("/contect")}`);
      } else {
        notify(error.response?.data?.message || "Unable to send your message. Please try again.", 1);
      }
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f7f5f0] overflow-hidden">

      {/* Hero Section */}
      <section className="relative h-[450px] flex items-center justify-center text-center px-6 overflow-hidden">

        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop"
          alt="hero"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-[#24231e]/70" />

        <div className="relative z-10 max-w-4xl">

          <p className="text-white/70 uppercase tracking-[5px] text-sm mb-4">
            Get In Touch
          </p>

          <h1 className="text-white text-5xl md:text-7xl font-bold leading-tight">
            Contact Our
            <br />
            Real Estate Team
          </h1>

          <p className="text-white/70 text-lg mt-6 max-w-2xl mx-auto">
            Connect with our experts for luxury properties, premium residences,
            modern villas, and investment opportunities.
          </p>

        </div>

      </section>


      {/* Contact Section */}
      <section className="relative z-20 -mt-20 px-6 pb-24">

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10">


          {/* Left Info */}
          <div className="bg-[#fcfbf8] rounded-[35px] shadow-2xl p-10 md:p-14">

            <p className="uppercase tracking-[5px] text-gray-400 text-sm">
              Contact Information
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mt-5 leading-tight">
              Let’s Discuss
              <br />
              Your Dream Home
            </h2>

            <p className="text-gray-500 text-lg mt-6 leading-relaxed">
              Our real estate experts are available to guide you through
              premium property deals, luxury villas, elegant apartments,
              and modern family homes across India.
            </p>


            <div className="space-y-8 mt-12">

              <div className="flex items-start gap-5">

                <div className="w-16 h-16 rounded-2xl bg-[#24231e] text-white flex items-center justify-center text-2xl">
                  📍
                </div>

                <div>
                  <h3 className="text-2xl font-bold">
                    Office Address
                  </h3>

                  <p className="text-gray-500 text-lg mt-2">
                    24 Luxury Street, Jaipur,
                    Rajasthan, India
                  </p>
                </div>

              </div>


              <div className="flex items-start gap-5">

                <div className="w-16 h-16 rounded-2xl bg-[#24231e] text-white flex items-center justify-center text-2xl">
                  📞
                </div>

                <div>
                  <h3 className="text-2xl font-bold">
                    Phone Number
                  </h3>

                  <p className="text-gray-500 text-lg mt-2">
                   <a href="tel:+919876543210" className="hover:text-[#24231e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current">+91 98765 43210</a>
                  </p>
                </div>

              </div>


              <div className="flex items-start gap-5">

                <div className="w-16 h-16 rounded-2xl bg-[#24231e] text-white flex items-center justify-center text-2xl">
                  ✉️
                </div>

                <div>
                  <h3 className="text-2xl font-bold">
                    Email Address
                  </h3>

                  <p className="text-gray-500 text-lg mt-2">
                    luxuryestate@email.com
                  </p>
                </div>

              </div>

            </div>

          </div>


          {/* Contact Form */}
          <div className="bg-[#fcfbf8] rounded-[35px] shadow-2xl p-10 md:p-14">
            <p className="uppercase tracking-[5px] text-gray-400 text-sm">Send Message</p>
            <h2 className="text-4xl font-bold mt-5">Contact Form</h2>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-10">
              <input type="text" placeholder="First Name" className="bg-[#f8fafc] border border-[#e5e0d5] rounded-2xl px-5 py-4 outline-none focus:border-black transition-all" />
              <input type="text" placeholder="Last Name" className="bg-[#f8fafc] border border-[#e5e0d5] rounded-2xl px-5 py-4 outline-none focus:border-black transition-all" />
              <input type="email" placeholder="Email Address" className="bg-[#f8fafc] border border-[#e5e0d5] rounded-2xl px-5 py-4 outline-none focus:border-black transition-all md:col-span-2" />
              <input type="text" placeholder="Phone Number" className="bg-[#f8fafc] border border-[#e5e0d5] rounded-2xl px-5 py-4 outline-none focus:border-black transition-all md:col-span-2" />
              <select name="propertyType" defaultValue="" className="bg-[#f8fafc] border border-[#e5e0d5] rounded-2xl px-5 py-4 outline-none focus:border-black transition-all md:col-span-2">
                <option value="">Select Property Type</option>
                <option>Villa</option>
                <option>Apartment</option>
                <option>Luxury Home</option>
                <option>Residency</option>
              </select>
              <textarea name="message" required rows="6" placeholder="Write Your Message" className="bg-[#f8fafc] border border-[#e5e0d5] rounded-2xl px-5 py-4 outline-none focus:border-black transition-all md:col-span-2 resize-none" />
              <button type="submit" disabled={sending} className="w-full md:col-span-2 mt-3 bg-[#24231e] text-white py-5 rounded-2xl text-lg font-semibold hover:bg-gray-900 transition-all duration-300 hover:scale-[1.02] disabled:opacity-60">
                {sending ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>

        </div>

      </section>


      {/* Bottom Banner */}
      <section className="px-6 pb-24">

        <div className="max-w-7xl mx-auto bg-[#24231e] rounded-[40px] p-12 md:p-20 text-center text-white">

          <p className="uppercase tracking-[5px] text-white/60 text-sm">
            Luxury Living
          </p>

          <h2 className="text-4xl md:text-6xl font-bold mt-5 leading-tight">
            Your Perfect
            <br />
            Property Awaits
          </h2>

          <p className="text-white/70 text-lg mt-6 max-w-2xl mx-auto">
            Explore premium villas, modern apartments, luxury residences,
            and investment-ready properties with our expert guidance.
          </p>
<a href="/properties">
          <button className="mt-10 bg-[#fcfbf8] text-black px-10 py-4 rounded-2xl font-semibold hover:scale-105 transition-all duration-300">
            Explore Properties
          </button>
</a>
        </div>

      </section>

    </main>
  )
}
