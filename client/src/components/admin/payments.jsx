"use client";

import { useMemo, useState } from "react";
import axios from "axios";

const emptyForm = { payerName: "", payerEmail: "", propertyId: "", propertyName: "", amount: "", method: "UPI", status: "Pending", transactionId: "", paidAt: "" };

export default function Payments({ initialPayments = [], properties = [] }) {
  const [payments, setPayments] = useState(initialPayments);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const totals = useMemo(() => ({
    count: payments.length,
    paid: payments.filter((payment) => payment.status === "Paid").reduce((sum, payment) => sum + Number(payment.amount || 0), 0),
    pending: payments.filter((payment) => payment.status === "Pending").length,
  }), [payments]);

  function updateField(event) {
    const { name, value } = event.target;
    if (name === "propertyId") {
      const property = properties.find((item) => item._id === value);
      setForm((current) => ({ ...current, propertyId: value, propertyName: property?.name || "" }));
    } else {
      setForm((current) => ({ ...current, [name]: value }));
    }
  }

  async function submit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");
    try {
      const response = await axios.post(`${process.env.NEXT_PUBLIC_APIBASE_URL}payment/create`, form);
      if (response.data?.flag !== 0) throw new Error(response.data?.message || "Could not save payment.");
      setPayments((current) => [response.data.data, ...current]);
      setForm(emptyForm);
      setSuccess("Payment record added.");
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Could not save payment.");
    } finally {
      setSaving(false);
    }
  }

  return <section className="min-h-screen bg-slate-50 p-6 text-slate-900 md:p-10">
    <h1 className="text-4xl font-black">Payments</h1>
    <p className="mb-8 mt-2 text-slate-500">Add and review manually recorded property payments.</p>

    <div className="mb-8 grid gap-4 sm:grid-cols-3">
      <article className="rounded-2xl border bg-white p-5"><p className="text-sm text-slate-500">Payment records</p><p className="mt-2 text-3xl font-bold">{totals.count}</p></article>
      <article className="rounded-2xl border bg-white p-5"><p className="text-sm text-slate-500">Total marked paid</p><p className="mt-2 text-3xl font-bold">₹{totals.paid.toLocaleString("en-IN")}</p></article>
      <article className="rounded-2xl border bg-white p-5"><p className="text-sm text-slate-500">Pending payments</p><p className="mt-2 text-3xl font-bold">{totals.pending}</p></article>
    </div>

    <form onSubmit={submit} className="mb-8 rounded-2xl border bg-white p-6">
      <h2 className="mb-5 text-xl font-bold">Add payment record</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <input required name="payerName" value={form.payerName} onChange={updateField} placeholder="Payer name" className="rounded-xl border px-4 py-3" />
        <input type="email" name="payerEmail" value={form.payerEmail} onChange={updateField} placeholder="Payer email (optional)" className="rounded-xl border px-4 py-3" />
        <select required name="propertyId" value={form.propertyId} onChange={updateField} className="rounded-xl border px-4 py-3"><option value="">Select property</option>{properties.map((property) => <option key={property._id} value={property._id}>{property.name}</option>)}</select>
        <input required min="0" step="0.01" type="number" name="amount" value={form.amount} onChange={updateField} placeholder="Amount (₹)" className="rounded-xl border px-4 py-3" />
        <select name="method" value={form.method} onChange={updateField} className="rounded-xl border px-4 py-3">{["Cash", "Bank transfer", "UPI", "Card", "Other"].map((method) => <option key={method}>{method}</option>)}</select>
        <select name="status" value={form.status} onChange={updateField} className="rounded-xl border px-4 py-3">{["Pending", "Paid", "Failed"].map((status) => <option key={status}>{status}</option>)}</select>
        <input name="transactionId" value={form.transactionId} onChange={updateField} placeholder="Transaction ID (optional)" className="rounded-xl border px-4 py-3" />
        <label className="grid gap-1 text-sm text-slate-500">Payment date<input type="date" name="paidAt" value={form.paidAt} onChange={updateField} className="rounded-xl border px-4 py-3 text-slate-900" /></label>
      </div>
      {error && <p role="alert" className="mt-4 text-sm text-red-600">{error}</p>}
      {success && <p role="status" className="mt-4 text-sm text-green-700">{success}</p>}
      <button disabled={saving} className="mt-5 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white disabled:opacity-60">{saving ? "Saving..." : "Save payment"}</button>
    </form>

    <div className="overflow-x-auto rounded-2xl border bg-white">
      <table className="w-full text-left"><thead className="bg-slate-100"><tr>{["Payer", "Property", "Amount", "Method", "Status", "Date", "Transaction ID"].map((label) => <th key={label} className="whitespace-nowrap px-5 py-4">{label}</th>)}</tr></thead>
        <tbody className="divide-y">{payments.map((payment) => <tr key={payment._id}>
          <td className="px-5 py-4"><p className="font-semibold">{payment.payerName}</p>{payment.payerEmail && <p className="text-sm text-slate-500">{payment.payerEmail}</p>}</td>
          <td className="px-5 py-4">{payment.propertyName}</td><td className="whitespace-nowrap px-5 py-4">₹{Number(payment.amount).toLocaleString("en-IN")}</td>
          <td className="px-5 py-4">{payment.method}</td><td className="px-5 py-4">{payment.status}</td>
          <td className="whitespace-nowrap px-5 py-4">{payment.paidAt ? new Date(payment.paidAt).toLocaleDateString() : new Date(payment.createdAt).toLocaleDateString()}</td><td className="px-5 py-4">{payment.transactionId || "—"}</td>
        </tr>)}</tbody>
      </table>
      {payments.length === 0 && <p className="p-8 text-center text-slate-500">No payment records yet. Add one above.</p>}
    </div>
  </section>;
}
