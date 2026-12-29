import { Geist, Geist_Mono } from "next/font/google";
import "../../globals.css";
import AdminFooter from "@/components/admin/footer";
import { ToastContainer } from "react-toastify";
import AdminAccessGuard from "@/components/admin/adminAccessGuard";
import SidebarNav from "@/components/admin/sidebarNav";
import HomeAssistant from "@/components/web/HomeAssistant";
import StoreProvider from "@/redux/StoreProvider";
import VoiceGreeting from "@/components/web/VoiceGreeting";
import ThemeToggle from "@/components/web/ThemeToggle";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Admin | Shree SS Real Estate",
  description: "Shree SS Real Estate property management.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen bg-[#0f172a] text-white">
        <StoreProvider>
        <div className="flex min-h-screen overflow-x-hidden bg-[radial-gradient(ellipse_at_top_left,_rgba(185,154,90,0.08),_transparent_34rem)]">
          {/* Sidebar */}
          <aside className="sticky top-0 hidden h-screen w-72 shrink-0 flex-col justify-between border-r border-white/10 bg-[#111827] lg:flex">
            <div>
              {/* Company Logo */}
              <div className="border-b border-white/10 px-7 py-8">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#c5a76a]/60 bg-gradient-to-br from-[#302b20] to-[#171a1e] shadow-lg shadow-black/20">
                    <span className="font-serif text-xl font-bold italic tracking-[-0.12em] text-[#dfc98f]">
                      SS
                    </span>
                  </div>

                  <div>
                    <h1 className="font-serif text-[24px] font-semibold tracking-tight leading-none text-white">
                      Shree <span className="text-[#dfc98f]">SS</span>
                    </h1>

                    <p className="mt-2 text-[9px] font-semibold uppercase tracking-[0.28em] text-gray-400">
                      Real Estate
                    </p>
                  </div>
                </div>

                <div className="mt-7 rounded-xl border border-white/10 bg-white/[0.035] p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#dfc98f]">
                    Management suite
                  </p>

                  <div className="mt-3 flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-emerald-400"></div>

                    <span className="text-xs font-medium text-gray-400">
                      Workspace active
                    </span>
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <SidebarNav />
            </div>

            {/* Brand note */}
            <div className="border-t border-white/10 p-6">
              <div className="rounded-xl border border-[#c5a76a]/25 bg-gradient-to-br from-[#26251f] to-[#171a1e] p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#dfc98f]">
                  Shree SS
                </p>

                <p className="mt-2 text-sm leading-6 text-gray-400">
                  Thoughtful spaces. Trusted guidance.
                </p>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex min-h-screen min-w-0 flex-1 flex-col">
            <div className="sticky top-0 z-40 border-b border-white/10 bg-[#111827]/95 backdrop-blur lg:hidden">
              <div className="flex items-center gap-3 px-4 py-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#c5a76a]/50 bg-[#26251f] font-serif text-sm font-bold italic text-[#dfc98f]">SS</div>
                <div>
                  <p className="font-serif text-sm font-semibold text-white">Shree SS</p>
                  <p className="text-[9px] uppercase tracking-[0.2em] text-gray-500">Management suite</p>
                </div>
              </div>
              <SidebarNav />
            </div>
            <ToastContainer/>
            <AdminAccessGuard>
              <main className="flex-1 overflow-x-hidden">
                {children}
              </main>
              <AdminFooter />
            </AdminAccessGuard>
          </div>
        </div>
        <HomeAssistant />
        <VoiceGreeting />
        <ThemeToggle />
        </StoreProvider>
      </body>
    </html>
  );
}
