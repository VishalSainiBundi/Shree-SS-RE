// import { Geist, Geist_Mono } from "next/font/google";
// import "../globals.css";
// import RealEstateHeader from "@/components/web/header";
// import RealEstateFooter from "@/components/web/footer";
// import HomeAssistant from "@/components/web/HomeAssistant";
// import getAgentData from "@/api_calls/getUserData";
// import { ToastContainer } from "react-toastify";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

// export const metadata = {
//   title: "Shree SS Real Estate | Distinctive Homes & Property",
//   description: "Discover thoughtfully selected homes, villas, and residences with Shree SS Real Estate.",
// };

// export default async function RootLayout({ children }) {

// const dataJs= await getAgentData()
// const agentdata= dataJs.Agent

//   return (
//     <html
//       lang="en"
//       className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
//     >
//       <ToastContainer />
//       <body className="min-h-full flex flex-col">
    
//         <RealEstateHeader agentdata={agentdata}/>
//         {children}
//         <RealEstateFooter/>
        
//         </body>
//     </html>
//   );
// }



import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import "react-toastify/dist/ReactToastify.css";

import RealEstateHeader from "@/components/web/header";
import RealEstateFooter from "@/components/web/footer";
import HomeAssistant from "@/components/web/HomeAssistant";
import getAgentData from "@/api_calls/getUserData";
import { ToastContainer } from "react-toastify";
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
  title: "Shree SS Real Estate | Distinctive Homes & Property",
  description: "Discover thoughtfully selected homes, villas, and residences with Shree SS Real Estate.",
};

export default async function RootLayout({ children }) {
  let agentdata = [];

  try {
    const dataJs = await getAgentData();
    agentdata = dataJs?.Agent || [];
  } catch (error) {
    console.error("Failed to fetch agent data:", error);
  }

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col">
        <StoreProvider>
        <ToastContainer
          position="top-right"
          autoClose={3000}
          newestOnTop
          closeOnClick
          pauseOnHover
          theme="light"
        />

        <RealEstateHeader agentdata={agentdata} />

        <main className="flex-1">
          {children}
        </main>

        <RealEstateFooter />
        <HomeAssistant />
        <VoiceGreeting />
        <ThemeToggle />
        </StoreProvider>
      </body>
    </html>
  );
}
