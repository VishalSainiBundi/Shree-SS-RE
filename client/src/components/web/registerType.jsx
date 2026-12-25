"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "@/redux/userSlice";
import { useTranslation } from "@/i18n/useTranslation";

const RegisterType = () => {
  const [open, setOpen] = useState(false);
  const [type, setType] = useState("");
  const [roleError, setRoleError] = useState(false);
  const router = useRouter();
  const dispatch = useDispatch();
  const { user, status } = useSelector((state) => state.user);
  const { t } = useTranslation();

  const registerHandel = () => {
    if (!type) {
      setRoleError(true);
      return;
    }
    router.push(`/auth/register?type=${encodeURIComponent(type)}`);
    setOpen(false);
  };

  const logoutHandler = () => {
    sessionStorage.removeItem("authenticatedUser");
    sessionStorage.removeItem("userSessionToken");
    sessionStorage.removeItem("adminSessionToken");
    sessionStorage.removeItem("adminOtpVerified");
    sessionStorage.removeItem("voiceGreetingPlayed");
    sessionStorage.removeItem("voiceGreetingAttempted");
    dispatch(logout());
    router.push("/");
    router.refresh();
  };

  if (status === "loading") return null;

  return (
    <>
      {!user ? (
        <>
          <Link href="/auth">
            <button type="button" className="px-6 py-2.5 text-white font-medium cursor-pointer bg-[#24231e] rounded-xl hover:bg-gray-800 transition shadow-md">
              {t("auth.login")}
            </button>
          </Link>
          <button type="button" onClick={() => { setOpen(true); setRoleError(false); }} className="px-6 py-3 bg-[#24231e] text-white rounded-xl font-semibold cursor-pointer hover:bg-gray-800 transition duration-300 shadow-lg">
            {t("auth.register")}
          </button>
        </>
      ) : (
        <>
          <span>{user.name}</span>
          {["Agent", "Property Owner"].includes(user.type) && (
            <Link href="/add_property">
              <button type="button" className="px-6 py-3 bg-[#24231e] text-white rounded-xl font-semibold cursor-pointer hover:bg-gray-800 transition duration-300 shadow-lg">
                {t("auth.addProperty")}
              </button>
            </Link>
          )}
          <button type="button" onClick={logoutHandler} className="px-6 py-3 bg-red-600 text-white rounded-xl font-semibold cursor-pointer hover:bg-red-700 transition duration-300 shadow-lg">
            {t("auth.logout")}
          </button>
        </>
      )}

      {open && !user && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#24231e]/40 backdrop-blur-sm">
          <div className="w-[320px] bg-[#fcfbf8] rounded-2xl shadow-2xl p-6 animate-in fade-in zoom-in">
            <h2 className="text-xl font-bold text-gray-800 text-center">{t("auth.chooseRole")}</h2>
            <p className="text-sm text-gray-500 text-center mt-1">{t("auth.selectRole")}</p>
            <div className="mt-5">
              <select className="w-full p-3 border rounded-xl bg-[#f7f5f0] focus:outline-none focus:ring-2 focus:ring-black transition" value={type} onChange={(e) => { setType(e.target.value); setRoleError(false); }}>
                <option value="">{t("auth.rolePlaceholder")}</option>
                <option value="Client">{t("auth.client")}</option>
                {/* <option value="Admin">Admin</option> */}
                <option value="Agent">{t("auth.agent")}</option>
                <option value="Property Owner">{t("auth.owner")}</option>
              </select>
              {roleError && <p role="alert" className="text-sm text-red-600 mt-2">{t("auth.roleRequired")}</p>}
            </div>
            <div className="flex gap-3 mt-6">
              <button type="button" onClick={() => { setOpen(false); setType(""); setRoleError(false); }} className="w-1/2 py-2.5 rounded-xl border hover:bg-gray-100 transition">{t("common.cancel")}</button>
              <button type="button" onClick={registerHandel} className="w-1/2 py-2.5 rounded-xl bg-[#24231e] text-white hover:bg-gray-800 transition">{t("common.continue")}</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default RegisterType;
