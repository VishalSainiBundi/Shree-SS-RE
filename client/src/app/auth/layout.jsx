import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import { ToastContainer } from "react-toastify";
import StoreProvider from "@/redux/StoreProvider";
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
  title: "Account | Shree SS Real Estate",
  description: "Access your Shree SS Real Estate account.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <StoreProvider>
        <ToastContainer/>
        {children}
        <ThemeToggle />
        </StoreProvider>
        
        </body>
    </html>
  );
}

