"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import RecordEditForm from "@/components/admin/recordEditForm";
import { axiosApiInstance } from "@/helper/helper";

export default function OwnerPropertyEdit() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [ownerEmail, setOwnerEmail] = useState("");

  useEffect(() => {
    let active = true;
    try {
      const user = JSON.parse(sessionStorage.getItem("authenticatedUser") || "null");
      if (active) setOwnerEmail(user?.email || "");
    } catch {
      if (active) setOwnerEmail("");
    }
    axiosApiInstance.get("/property/mine")
      .then(({ data }) => {
        if (!active) return;
        const ownedProperty = (data?.data || []).find((item) => item._id === id);
        if (ownedProperty) setProperty(ownedProperty);
        else setError("This property was not found in your owner account.");
      })
      .catch((requestError) => {
        if (active) setError(requestError?.response?.data?.message || "Please sign in again to edit your property.");
      })
      .finally(() => { if (active) setLoading(false); });

    return () => { active = false; };
  }, [id]);

  if (loading) return <main className="grid min-h-screen place-items-center bg-[#101820] px-5 text-slate-100"><p className="rounded-2xl border border-white/10 bg-white/5 px-6 py-4">Loading your property…</p></main>;
  if (error || !property) return <main className="grid min-h-screen place-items-center bg-[#101820] px-5 text-slate-100"><div className="max-w-md rounded-2xl border border-white/10 bg-white/5 p-7 text-center"><h1 className="text-2xl font-bold">Property unavailable</h1><p className="mt-3 text-slate-300">{error || "This property could not be loaded."}</p></div></main>;

  return <RecordEditForm record={property} kind="property" ownerMode ownerEmail={ownerEmail} />;
}
