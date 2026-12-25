"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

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

export default function RecordEditForm({ record, kind }) {
  const router = useRouter();
  const isProperty = kind === "property";
  const fields = isProperty ? propertyFields : userFields;
  const [form, setForm] = useState(() => Object.fromEntries(fields.map(([key]) => [key, key === "other_image" ? (record[key] || []).join(", ") : record[key] ?? ""])));
  const [saving, setSaving] = useState(false);
  const [imagePreview, setImagePreview] = useState(record.image || "");
  const [frontPreview, setFrontPreview] = useState(record.front_image ? `${process.env.NEXT_PUBLIC_APIBASE_URL}img/property/front_image/${record.front_image}` : "");
  const [otherPreviews, setOtherPreviews] = useState((record.other_image || []).slice(0, 3).map(name => `${process.env.NEXT_PUBLIC_APIBASE_URL}img/property/front_image/${name}`));
  const [frontFile, setFrontFile] = useState(null);
  const [otherFiles, setOtherFiles] = useState([]);
  const [error, setError] = useState("");

  async function save(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      const base = process.env.NEXT_PUBLIC_APIBASE_URL;
      const url = `${base}${isProperty ? `property/update/${record._id}` : `user/edituser/${record._id}`}`;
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
        if (frontFile) upload.append("front_image_file", frontFile);
        otherFiles.slice(0, Math.max(0, 3 - (record.other_image || []).length)).forEach(file => upload.append("other_images", file));
        response = await axios.patch(url, upload);
      } else {
        response = await axios.post(url, data);
      }
      if (response.data?.flag === 1 || response.data?.success === false) throw new Error(response.data?.message || response.data?.msg || "Could not save changes.");
      if (isProperty) {
        setFrontFile(null);
        setOtherFiles([]);
      }
      router.push(isProperty ? "/admin/property" : kind === "agent" ? "/admin/agent" : "/admin/owner");
      router.refresh();
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Could not save changes.");
    } finally {
      setSaving(false);
    }
  }

  return <section className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900"><form onSubmit={save} className="mx-auto max-w-3xl rounded-3xl border bg-white p-6 shadow-sm md:p-9">
    <h1 className="mb-2 text-3xl font-bold">Edit {isProperty ? "Property" : kind === "agent" ? "Agent" : "Owner"}</h1>
    <p className="mb-7 text-slate-500">Update the record details and save your changes.</p>
    <div className="grid gap-5 sm:grid-cols-2">{fields.map(([key, label]) => <label key={key} className={`grid gap-2 text-sm font-medium ${key === "description" || key === "address" ? "sm:col-span-2" : ""}`}>{label}
      {key === "description" || key === "address" ? <textarea rows={4} value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} className="rounded-xl border px-4 py-3" /> : isProperty && key === "front_image" ? <div className="grid gap-3">{frontPreview && <img key={frontPreview} src={frontPreview} alt="Current front image" className="h-32 w-full rounded-xl border object-cover" />}<input type="file" accept="image/*" onChange={e => { const file = e.target.files?.[0]; if (!file) return; setFrontFile(file); const reader = new FileReader(); reader.onload = () => setFrontPreview(String(reader.result || "")); reader.readAsDataURL(file); }} className="rounded-xl border px-4 py-3" /></div> : isProperty && key === "other_image" ? <div className="grid gap-3"><p className="text-xs text-slate-500">Add up to 3 other images ({Math.max(0, 3 - (record.other_image || []).length)} slots available).</p><div className="flex flex-wrap gap-2">{otherPreviews.map((src, index) => <img key={`${src}-${index}`} src={src} alt={`Property image ${index + 1}`} className="h-20 w-24 rounded-lg border object-cover" />)}</div><input type="file" accept="image/*" multiple disabled={(record.other_image || []).length >= 3} onChange={e => { const files = Array.from(e.target.files || []).slice(0, Math.max(0, 3 - (record.other_image || []).length)); setOtherFiles(files); setOtherPreviews([...(record.other_image || []).slice(0, 3).map(name => `${process.env.NEXT_PUBLIC_APIBASE_URL}img/property/front_image/${name}`), ...files.map(file => URL.createObjectURL(file))]); }} className="rounded-xl border px-4 py-3" /></div> : key === "image" && !isProperty ? <div className="grid gap-3">{imagePreview && <img src={imagePreview} alt="Current profile" className="h-28 w-28 rounded-full border object-cover" />}<input type="file" accept="image/*" onChange={e => { const file = e.target.files?.[0]; if (!file) return; const reader = new FileReader(); reader.onload = () => { const image = String(reader.result || ""); setForm(prev => ({ ...prev, image })); setImagePreview(image); }; reader.readAsDataURL(file); }} className="rounded-xl border px-4 py-3" /></div> : key === "status" || key === "is_top" ? <select value={String(form[key])} onChange={e => setForm({ ...form, [key]: e.target.value === "true" })} className="rounded-xl border px-4 py-3"><option value="true">Yes</option><option value="false">No</option></select> : <input type={key === "dob" ? "date" : key === "email" ? "email" : "text"} value={key === "dob" && form[key] ? String(form[key]).slice(0, 10) : form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} className="rounded-xl border px-4 py-3" />}
    </label>)}</div>
    {error && <p role="alert" className="mt-5 text-sm text-red-600">{error}</p>}
    <div className="mt-8 flex gap-3"><button disabled={saving} className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white disabled:opacity-60">{saving ? "Saving…" : "Save changes"}</button><button type="button" onClick={() => router.back()} className="rounded-xl border px-6 py-3 font-semibold">Cancel</button></div>
  </form></section>;
}
