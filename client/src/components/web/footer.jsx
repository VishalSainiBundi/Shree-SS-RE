export default function RealEstateFooter() {
  return (
    <footer className="bg-[#191914] text-white">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#373022] to-[#11100e] ring-1 ring-[#c6a15b]/70 shadow-lg">
                <span className="absolute inset-x-2 top-2 h-px bg-gradient-to-r from-transparent via-amber-300 to-transparent" />
                <span className="font-serif text-xl font-bold italic tracking-[-0.12em] text-[#e5c782]">SS</span>
                <span className="absolute bottom-2 h-px w-6 bg-amber-400/70" />
              </div>
              <div>
                <h2 className="font-serif text-xl font-semibold tracking-tight">Shree <span className="text-[#d2b36c]">SS</span></h2>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-400">Real Estate</p>
              </div>
            </div>

            <p className="text-gray-400 leading-7 mb-6">
              Discover premium homes, luxury apartments,
              and modern villas with trusted real estate services.
            </p>

            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 border border-gray-700 rounded-full flex items-center justify-center hover:bg-[#fcfbf8] hover:text-black transition"
              >
                F
              </a>

              <a
                href="#"
                className="w-10 h-10 border border-gray-700 rounded-full flex items-center justify-center hover:bg-[#fcfbf8] hover:text-black transition"
              >
                I
              </a>

              <a
                href="#"
                className="w-10 h-10 border border-gray-700 rounded-full flex items-center justify-center hover:bg-[#fcfbf8] hover:text-black transition"
              >
                X
              </a>

              <a
                href="#"
                className="w-10 h-10 border border-gray-700 rounded-full flex items-center justify-center hover:bg-[#fcfbf8] hover:text-black transition"
              >
                L
              </a>
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-xl font-semibold mb-6">
              Company
            </h3>

            <ul className="space-y-4 text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition">
                  About Us
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-white transition">
                  Our Team
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-white transition">
                  Careers
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-white transition">
                  Blog
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-white transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-semibold mb-6">
              Services
            </h3>

            <ul className="space-y-4 text-gray-400">
              <li>Buy Property</li>
              <li>Sell Property</li>
              <li>Rent House</li>
              <li>Property Investment</li>
              <li>24/7 Support</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-xl font-semibold mb-6">
              Newsletter
            </h3>

            <p className="text-gray-400 mb-6 leading-7">
              Subscribe to receive the latest property updates and offers.
            </p>

            <div className="space-y-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-[#28271f] border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-white"
              />

              <button className="w-full bg-[#fcfbf8] text-black py-3 rounded-xl font-semibold hover:bg-gray-200 transition">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-sm text-gray-500">
            © 2026 Shree SS Real Estate. All rights reserved.
          </p>

          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition">
              Privacy Policy
            </a>

            <a href="#" className="hover:text-white transition">
              Terms & Conditions
            </a>

            <a href="#" className="hover:text-white transition">
              Support Center
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}