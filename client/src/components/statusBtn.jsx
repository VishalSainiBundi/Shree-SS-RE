"use client"

import { axiosApiInstance, notify } from "@/helper/helper"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

const StatusBtn=({status, id, lable, flag, url, tableCell = true})=>{

const route= useRouter()
const [currentStatus, setCurrentStatus] = useState(Boolean(status));
const [saving, setSaving] = useState(false);

useEffect(() => setCurrentStatus(Boolean(status)), [status]);

const getTex=()=>{

    if(lable=="status") return currentStatus ? "Active" :"Inactive"
    if(lable=="is_top") return currentStatus ? "Top" :"Not top"
}

const buttonClass = tableCell
  ? `${currentStatus ? "bg-green-500/10 text-green-400 border border-green-500" : "bg-red-600/10 text-red-500 border border-red-500/20"} px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap hover:bg-green-500/20 transition-all`
  : `${currentStatus ? "border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100" : "border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100"} inline-flex h-10 min-w-0 flex-1 items-center justify-center rounded-full px-2 text-sm font-semibold transition`;

const toggel = async () => {
  if (saving) return;
  setSaving(true);
  try {
    const res = await axiosApiInstance.patch(`${url}status/${id}`, { flag: Number(flag) });
    if (res.data?.flag !== 0) throw new Error(res.data?.msg || res.data?.message || "Status update failed.");
    const nextStatus = lable === "is_top" ? res.data?.data?.is_top : res.data?.data?.status;
    setCurrentStatus(typeof nextStatus === "boolean" ? nextStatus : !currentStatus);
    notify(res.data.msg || res.data.message || "Status updated.", 0);
    route.refresh();
  } catch (error) {
    const message = error?.response?.data?.msg ||
      error?.response?.data?.message ||
      (error?.response?.status === 401 || error?.response?.status === 403
        ? "Admin session expired. Please sign in again."
        : error.message);
    notify(message, 1);
  } finally {
    setSaving(false);
  }
}

    const button = (
            <button
              type="button"
              onClick={toggel}
              disabled={saving}
              title={lable == "status" ? "Toggle Active / Inactive" : "Toggle featured listing"}
              className={`${buttonClass} disabled:cursor-wait disabled:opacity-70`}>
              {saving ? "Updating…" : getTex()}
            </button>

    );

    return tableCell ? <td className="px-6 py-5">{button}</td> : button;
}

export default StatusBtn
