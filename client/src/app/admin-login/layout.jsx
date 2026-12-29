import "../globals.css";
import { ToastContainer } from "react-toastify";
import StoreProvider from "@/redux/StoreProvider";
import HomeAssistant from "@/components/web/HomeAssistant";
import ThemeToggle from "@/components/web/ThemeToggle";

export const metadata = {
  title: "Admin Login | Shree SS Real Estate",
  description: "Secure admin sign in with email verification.",
};

export default function AdminLoginLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <StoreProvider>
          <ToastContainer />
          {children}
        <HomeAssistant />
        <ThemeToggle />
        </StoreProvider>
      </body>
    </html>
  );
}
