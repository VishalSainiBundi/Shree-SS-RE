"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { axiosApiInstance } from "@/helper/helper";
import PropertyMedia from "@/components/web/PropertyMedia";

const propertyFields = [
  ["name", "Property name"], ["price", "Price"], ["location", "Location"],
  ["city", "City"], ["state", "State"], ["type", "Listing type"],
  ["propertyType", "Property type"], ["area", "Area"], ["bad", "Bedrooms"],
  ["bath", "Bathrooms"], ["agent", "Agent"], ["owner", "Owner"],
  ["front_image", "Front image"], ["other_image", "Other images"],
  ["description", "Description"], ["status", "Active status"], ["is_top", "Featured"],
];
const userFields = [
  ["name", "Name"], ["email", "Email"], ["number", "Phone"],
  ["gender", "Gender"], ["dob", "Date of birth"], ["state", "State"],
  ["location", "Location"], ["address", "Address"], ["profession", "Profession"],
  ["exprince", "Experience"], ["id_proof", "ID proof number"],
  ["id_proofType", "ID proof type"], ["image", "Profile image"],
  ["status", "Active status"], ["is_top", "Featured"],
];
const propertyMediaUrl = (value) => {
  if (!value) return "";
  if (/^https?:\/\//i.test(value)) return value;
  const base = process.env.NEXT_PUBLIC_APIBASE_URL || "";
  return `${base}${base.endsWith("/") ? "" : "/"}img/property/front_image/${value}`;
};

export default function RecordEditForm({ record, kind, ownerMode = false, ownerEmail = "" }) {
  const router = useRouter();
  const isProperty = kind === "property";
  const fields = isProperty
    ? ownerMode ? propertyFields.filter(([key]) => !["agent", "owner", "is_top"].includes(key)) : propertyFields
    : userFields;
  const [form, setForm] = useState(() => Object.fromEntries(fields.map(([key]) => [key, key === "other_image" ? (record[key] || []).join(", ") : record[key] ?? ""])));
  const [saving, setSaving] = useState(false);
  const [imagePreview, setImagePreview] = useState(record.image || "");
  const [frontPreview, setFrontPreview] = useState(propertyMediaUrl(record.front_image));
  const [otherPreviews, setOtherPreviews] = useState((record.other_image || []).slice(0, 3).map(propertyMediaUrl));
  const [frontFile, setFrontFile] = useState(null);
  const [otherFiles, setOtherFiles] = useState([]);
  const [videoFile, setVideoFile] = useState(null);
  const [removeVideo, setRemoveVideo] = useState(false);
  const [error, setError] = useState("");

  async function save(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      const url = isProperty
        ? ownerMode ? `property/mine/${record._id}` : `property/update/${record._id}`
        : `user/edituser/${record._id}`;
      const data = { ...form, type: isProperty ? form.type : record.type };
      data.status = data.status === true || data.status === "true";
      data.is_top = data.is_top === true || data.is_top === "true";
      let response;
      if (isProperty) {
        const upload = new FormData();
        Object.entries(data).forEach(([key, value]) => {
          if (key !== "front_image" && key !== "other_image") upload.append(key, value);
        });
        upload.append("front_image", frontFile ? "" : (record.front_image || ""));
        upload.append("other_image", JSON.stringify((record.other_image || []).slice(0, 3)));
        upload.append("remove_property_video", String(removeVideo));
        if (frontFile) upload.append("front_image_file", frontFile);
        otherFiles.slice(0, Math.max(0, 3 - (record.other_image || []).length)).forEach(file => upload.append("other_images", file));
        if (videoFile) upload.append("property_video", videoFile);
        response = await axiosApiInstance.patch(url, upload);
      } else {
        response = await axiosApiInstance.post(url, data);
      }
      if (response.data?.flag === 1 || response.data?.success === false) throw new Error(response.data?.message || response.data?.msg || "Could not save changes.");
      if (isProperty) {
        setFrontFile(null);
        setOtherFiles([]);
      }
      const dashboardEmail = ownerEmail || record.owner_email || "";
      const ownerDashboard = `/property_owner/main/${encodeURIComponent(dashboardEmail)}`;
      router.push(isProperty ? ownerMode ? ownerDashboard : "/admin/property" : kind === "agent" ? "/admin/agent" : "/admin/owner");
      router.refresh();
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Could not save changes.");
    } finally {
      setSaving(false);
    }
  }

  return <section className={`min-h-screen px-4 py-10 ${ownerMode ? "bg-[var(--paper)] text-[var(--foreground)]" : "bg-slate-50 text-slate-900"}`}><form onSubmit={save} className={`mx-auto max-w-3xl rounded-3xl border p-6 shadow-sm md:p-9 ${ownerMode ? "border-[var(--line)] bg-[var(--surface)]" : "bg-white"}`}>
    <h1 className="mb-2 text-3xl font-bold">Edit {isProperty ? "Property" : kind === "agent" ? "Agent" : "Owner"}</h1>
    <p className="mb-7 text-slate-500">{ownerMode ? "Update your property listing details and save your changes." : "Update the record details and save your changes."}</p>
    <div className="grid gap-5 sm:grid-cols-2">{fields.map(([key, label]) => <label key={key} className={`grid gap-2 text-sm font-medium ${key === "description" || key === "address" ? "sm:col-span-2" : ""}`}>{label}
      {key === "description" || key === "address" ? <textarea rows={4} value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} className="rounded-xl border px-4 py-3" /> : isProperty && key === "front_image" ? <div className="grid gap-3">{frontPreview && <PropertyMedia key={frontPreview} src={frontPreview} alt="Current front media" className="aspect-[4/3] max-h-48 w-full rounded-xl border bg-[#e8e4db] object-contain" />}<input type="file" accept="image/*" onChange={e => { const file = e.target.files?.[0]; if (!file) return; setFrontFile(file); const reader = new FileReader(); reader.onload = () => setFrontPreview(String(reader.result || "")); reader.readAsDataURL(file); }} className="rounded-xl border px-4 py-3" /></div> : isProperty && key === "other_image" ? <div className="grid gap-3"><p className="text-xs text-slate-500">Add up to 3 other images ({Math.max(0, 3 - (record.other_image || []).length)} slots available).</p><div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{otherPreviews.map((src, index) => <div key={`${src}-${index}`} className="aspect-[4/3] overflow-hidden rounded-lg border bg-[#e8e4db]"><img src={src} alt={`Property image ${index + 1}`} loading="lazy" decoding="async" className="h-full w-full object-contain" /></div>)}</div><input type="file" accept="image/*" multiple disabled={(record.other_image || []).length >= 3} onChange={e => { const files = Array.from(e.target.files || []).slice(0, Math.max(0, 3 - (record.other_image || []).length)); setOtherFiles(files); setOtherPreviews([...(record.other_image || []).slice(0, 3).map(propertyMediaUrl), ...files.map(file => URL.createObjectURL(file))]); }} className="rounded-xl border px-4 py-3" /></div> : key === "image" && !isProperty ? <div className="grid gap-3">{imagePreview && <img src={imagePreview} alt="Current profile" className="h-28 w-28 rounded-full border object-cover" />}<input type="file" accept="image/*" onChange={e => { const file = e.target.files?.[0]; if (!file) return; const reader = new FileReader(); reader.onload = () => { const image = String(reader.result || ""); setForm(prev => ({ ...prev, image })); setImagePreview(image); }; reader.readAsDataURL(file); }} className="rounded-xl border px-4 py-3" /></div> : key === "status" || key === "is_top" ? <select value={String(form[key])} onChange={e => setForm({ ...form, [key]: e.target.value === "true" })} className="rounded-xl border px-4 py-3"><option value="true">Yes</option><option value="false">No</option></select> : <input type={key === "dob" ? "date" : key === "email" ? "email" : "text"} value={key === "dob" && form[key] ? String(form[key]).slice(0, 10) : form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} className="rounded-xl border px-4 py-3" />}
    </label>)}</div>
    {isProperty && <div className="mt-5 grid gap-3 rounded-xl border p-4"><label className="grid gap-2 text-sm font-medium">Property video{record.property_video && !removeVideo ? <video src={record.property_video} controls playsInline className="aspect-video w-full rounded-lg bg-black" /> : null}<input type="file" accept="video/mp4,video/webm,video/quicktime,.m4v,.ogv" onChange={e => { setVideoFile(e.target.files?.[0] || null); setRemoveVideo(false); }} className="rounded-xl border px-4 py-3" /></label>{record.property_video && !removeVideo && <button type="button" onClick={() => { setRemoveVideo(true); setVideoFile(null); }} className="justify-self-start rounded-lg border border-red-200 px-3 py-2 text-sm text-red-700">Remove property video</button>}{removeVideo && <p className="text-sm text-red-700">Video will be deleted when you save.</p>}</div>}
    {error && <p role="alert" className="mt-5 text-sm text-red-600">{error}</p>}
    <div className="mt-8 flex flex-wrap gap-3"><button disabled={saving} className={`rounded-xl px-6 py-3 font-semibold disabled:opacity-60 ${ownerMode ? "bg-[#b99a5a] text-slate-950 hover:bg-[#dfc98f]" : "bg-blue-600 text-white"}`}>{saving ? "Saving…" : "Save changes"}</button><button type="button" onClick={() => router.back()} className="rounded-xl border border-[var(--line)] px-6 py-3 font-semibold">Cancel</button></div>
  </form></section>;
}
