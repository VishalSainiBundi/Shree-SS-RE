import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import { ToastContainer } from "react-toastify";
import HomeAssistant from "@/components/web/HomeAssistant";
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
  title: "Property Owner | Shree SS Real Estate",
  description: "Manage your property listings with Shree SS Real Estate.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ToastContainer/>
        {children}
        <HomeAssistant />
        <ThemeToggle />
        
        
        </body>
    </html>
  );
}

