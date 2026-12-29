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
          <Link href="/auth" className="inline-flex h-10 items-center justify-center rounded-full border border-[#c9b989] px-4 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#514733] transition hover:border-[#8f7138] hover:bg-[#f2ecdd] hover:text-[#765c2c] xl:px-5 xl:text-[11px]">
            {t("auth.login")}
          </Link>
          <button type="button" onClick={() => { setOpen(true); setRoleError(false); }} className="inline-flex h-10 items-center justify-center rounded-full bg-[#24231e] px-4 text-[10px] font-semibold uppercase tracking-[0.12em] text-white shadow-[0_5px_14px_rgba(36,35,30,0.16)] transition hover:bg-[#8f7138] xl:px-5 xl:text-[11px]">
            {t("auth.register")}
          </button>
        </>
      ) : (
        <>
          <span className="max-w-28 truncate text-xs font-semibold text-[#49453c]" title={user.name}>{user.name}</span>
          {["Agent", "Property Owner"].includes(user.type) && (
            <Link
              href={user.type === "Property Owner" ? `/property_owner/main/${encodeURIComponent(user.email || "")}` : "/add_property"}
              className="inline-flex h-10 items-center justify-center rounded-full bg-[#24231e] px-4 text-[10px] font-semibold uppercase tracking-[0.1em] text-white shadow-[0_5px_14px_rgba(36,35,30,0.16)] transition hover:bg-[#8f7138] xl:px-5 xl:text-[11px]"
            >
              {user.type === "Property Owner" ? "Dashboard" : t("auth.addProperty")}
            </Link>
          )}
          <button type="button" onClick={logoutHandler} className="inline-flex h-10 items-center justify-center rounded-full border border-[#e7d8d2] px-4 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#985847] transition hover:border-[#b86e57] hover:bg-[#fbefeb] xl:px-5 xl:text-[11px]">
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
