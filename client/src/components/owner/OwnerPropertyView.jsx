"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import OwnerView from "@/components/owner/view";
import { axiosApiInstance } from "@/helper/helper";

export default function OwnerPropertyView() {
  const { id } = useParams();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    axiosApiInstance.get("/property/mine")
      .then(({ data }) => { if (active) setResult(data); })
      .catch((requestError) => {
        if (active) setError(requestError?.response?.data?.message || "Please sign in again to view your property.");
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  if (loading) return <main className="grid min-h-screen place-items-center bg-[#101820] px-5 text-slate-100"><p className="rounded-2xl border border-white/10 bg-white/5 px-6 py-4">Loading property details…</p></main>;
  if (error || !result?.data?.some((property) => property._id === id)) return <main className="grid min-h-screen place-items-center bg-[#101820] px-5 text-slate-100"><div className="max-w-md rounded-2xl border border-white/10 bg-white/5 p-7 text-center"><h1 className="text-2xl font-bold">Property unavailable</h1><p className="mt-3 text-slate-300">{error || "This property was not found in your owner account."}</p></div></main>;

  return <OwnerView Property={result} />;
}
