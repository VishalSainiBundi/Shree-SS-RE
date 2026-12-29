"use client";

import { useMemo, useState } from "react";
import { ArrowDownToLine, Check, CircleDollarSign, Clock3, CreditCard, ReceiptText, Wallet } from "lucide-react";
import { axiosApiInstance } from "@/helper/helper";

const emptyForm = { payerName: "", payerEmail: "", propertyId: "", propertyName: "", amount: "", method: "UPI", status: "Pending", transactionId: "", paidAt: "" };
const currency = (amount) => `₹${Number(amount || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
const dateLabel = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
};

export default function Payments({ initialPayments = [], properties = [], unauthorized = false }) {
  const [payments, setPayments] = useState(initialPayments);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [sessionExpired, setSessionExpired] = useState(unauthorized);

  const totals = useMemo(() => ({
    count: payments.length,
    paid: payments.filter((payment) => payment.status === "Paid").reduce((sum, payment) => sum + Number(payment.amount || 0), 0),
    pending: payments.filter((payment) => payment.status === "Pending").length,
    failed: payments.filter((payment) => payment.status === "Failed").length,
  }), [payments]);

  function updateField(event) {
    const { name, value } = event.target;
    if (name === "propertyId") {
      const property = properties.find((item) => item._id === value);
      setForm((current) => ({ ...current, propertyId: value, propertyName: property?.name || "" }));
    } else setForm((current) => ({ ...current, [name]: value }));
  }

  async function submit(event) {
    event.preventDefault();
    if (saving || sessionExpired) return;
    setSaving(true);
    setError("");
    setSuccess("");
    try {
      const response = await axiosApiInstance.post("payment/create", form);
      if (response.data?.flag !== 0) throw new Error(response.data?.message || "Could not save payment.");
      setPayments((current) => [response.data.data, ...current]);
      setForm(emptyForm);
      setSuccess(response.data.message || "Payment record added.");
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 403) setSessionExpired(true);
      setError(err.response?.data?.message || (err.response?.status === 401 || err.response?.status === 403 ? "Admin session expired. Sign in again to manage payments." : err.message) || "Could not save payment.");
    } finally {
      setSaving(false);
    }
  }

  const stats = [
    { label: "Payment records", value: totals.count.toLocaleString("en-IN"), icon: ReceiptText, tone: "text-[#806533] bg-[#f7f2e7]" },
    { label: "Total received", value: currency(totals.paid), icon: CircleDollarSign, tone: "text-emerald-700 bg-emerald-50" },
    { label: "Awaiting payment", value: totals.pending.toLocaleString("en-IN"), icon: Clock3, tone: "text-amber-700 bg-amber-50" },
    { label: "Failed payments", value: totals.failed.toLocaleString("en-IN"), icon: CreditCard, tone: "text-rose-700 bg-rose-50" },
  ];

  const fieldClass = "mt-1.5 h-11 w-full rounded-xl border border-[#e3ded3] bg-white px-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#b99a5a] focus:ring-4 focus:ring-[#b99a5a]/10";

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-[#f3eee3] px-4 py-7 text-slate-900 sm:px-6 md:px-10 md:py-10">
      <div className="mx-auto max-w-[1500px]">
        <header className="mb-8 flex flex-col justify-between gap-5 border-b border-[#dfd9cc] pb-7 sm:flex-row sm:items-end">
          <div><p className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#987943]"><Wallet size={14} /> Finance overview</p><h1 className="font-serif text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">Payments</h1><p className="mt-2 text-sm text-slate-500">Record, review and reconcile property payments.</p></div>
          <div className="flex items-center gap-3 rounded-2xl border border-[#e5dece] bg-white/80 px-4 py-3 shadow-sm"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f7f2e7] text-[#95763f]"><ReceiptText size={18} /></span><div><p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-400">Collected</p><p className="mt-0.5 font-serif text-xl font-bold text-slate-900">{currency(totals.paid)}</p></div></div>
        </header>

        {sessionExpired && <div className="mb-6 flex flex-col justify-between gap-4 rounded-2xl border border-amber-300 bg-amber-50 px-5 py-4 sm:flex-row sm:items-center"><p className="text-sm text-amber-800">Admin session expired. Sign in again to load and manage payment records.</p><a href="/admin-login" className="whitespace-nowrap text-sm font-semibold text-amber-900 underline">Sign in again</a></div>}

        <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map(({ label, value, icon: Icon, tone }) => <article key={label} className="flex min-w-0 items-center justify-between rounded-2xl border border-[#e5dece] bg-white p-5 shadow-[0_8px_24px_rgba(35,31,24,0.05)]"><div className="min-w-0"><p className="text-xs font-medium text-slate-500">{label}</p><p className="mt-2 truncate font-serif text-2xl font-bold text-slate-900">{value}</p></div><span className={`ml-3 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${tone}`}><Icon size={19} /></span></article>)}
        </div>

        <form onSubmit={submit} className="mb-8 rounded-3xl border border-[#e2dccf] bg-white p-5 shadow-[0_16px_42px_rgba(35,31,24,0.06)] sm:p-7">
          <div className="mb-6 flex items-start gap-3 border-b border-[#eee9df] pb-5"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f7f2e7] text-[#95763f]"><ArrowDownToLine size={18} /></span><div><h2 className="font-serif text-xl font-semibold text-slate-900">Add payment record</h2><p className="mt-1 text-xs text-slate-500">Enter the payer and transaction details below.</p></div></div>
          <div className="grid gap-x-4 gap-y-4 sm:grid-cols-2 xl:grid-cols-4">
            <label className="text-xs font-semibold text-slate-600">Payer name<input required maxLength={120} name="payerName" value={form.payerName} onChange={updateField} placeholder="Full name" className={fieldClass} /></label>
            <label className="text-xs font-semibold text-slate-600">Payer email <span className="font-normal text-slate-400">(optional)</span><input type="email" maxLength={254} name="payerEmail" value={form.payerEmail} onChange={updateField} placeholder="name@example.com" className={fieldClass} /></label>
            <label className="text-xs font-semibold text-slate-600">Property<select required name="propertyId" value={form.propertyId} onChange={updateField} className={fieldClass}><option value="">Select a property</option>{properties.map((property) => <option key={property._id} value={property._id}>{property.name}</option>)}</select></label>
            <label className="text-xs font-semibold text-slate-600">Amount<input required min="0" step="0.01" type="number" name="amount" value={form.amount} onChange={updateField} placeholder="0.00" className={fieldClass} /></label>
            <label className="text-xs font-semibold text-slate-600">Payment method<select name="method" value={form.method} onChange={updateField} className={fieldClass}>{["Cash", "Bank transfer", "UPI", "Card", "Other"].map((method) => <option key={method}>{method}</option>)}</select></label>
            <label className="text-xs font-semibold text-slate-600">Payment status<select name="status" value={form.status} onChange={updateField} className={fieldClass}>{["Pending", "Paid", "Failed"].map((status) => <option key={status}>{status}</option>)}</select></label>
            <label className="text-xs font-semibold text-slate-600">Transaction ID <span className="font-normal text-slate-400">(optional)</span><input maxLength={120} name="transactionId" value={form.transactionId} onChange={updateField} placeholder="Reference number" className={fieldClass} /></label>
            <label className="text-xs font-semibold text-slate-600">Payment date<input type="date" name="paidAt" value={form.paidAt} onChange={updateField} className={fieldClass} /></label>
          </div>
          {error && <p role="alert" className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}
          {success && <p role="status" className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{success}</p>}
          <div className="mt-6 flex justify-end border-t border-[#eee9df] pt-5"><button disabled={saving || sessionExpired || properties.length === 0} className="inline-flex h-11 min-w-40 items-center justify-center rounded-xl bg-[#24231f] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#403a2b] disabled:cursor-not-allowed disabled:opacity-50">{saving ? "Saving…" : "Save payment"}</button></div>
        </form>

        <div className="overflow-hidden rounded-3xl border border-[#e2dccf] bg-white shadow-[0_16px_42px_rgba(35,31,24,0.07)]">
          <div className="flex items-center justify-between border-b border-[#ebe6dc] px-5 py-4 sm:px-7"><div><h2 className="font-serif text-xl font-semibold text-slate-900">Payment history</h2><p className="mt-1 text-xs text-slate-500">Latest records appear first.</p></div><span className="rounded-full border border-[#e5dece] bg-[#faf8f3] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#806533]">{payments.length} records</span></div>
          {payments.length ? <div className="overflow-x-auto"><table className="w-full min-w-[950px] text-left"><thead className="bg-[#f8f6f1] text-[10px] uppercase tracking-[0.13em] text-slate-500"><tr>{["Payer", "Property", "Amount", "Method", "Status", "Date", "Transaction ID"].map((label) => <th key={label} className="whitespace-nowrap px-5 py-4 font-semibold">{label}</th>)}</tr></thead><tbody className="divide-y divide-[#eee9df]">{payments.map((payment) => <tr key={payment._id} className="transition-colors hover:bg-[#fcfbf8]"><td className="px-5 py-4"><p className="font-semibold text-slate-800">{payment.payerName || "Unnamed payer"}</p>{payment.payerEmail && <p className="mt-0.5 text-xs text-slate-500">{payment.payerEmail}</p>}</td><td className="max-w-56 truncate px-5 py-4 text-sm text-slate-600" title={payment.propertyName}>{payment.propertyName || "—"}</td><td className="whitespace-nowrap px-5 py-4 font-semibold text-slate-800">{currency(payment.amount)}</td><td className="whitespace-nowrap px-5 py-4 text-sm text-slate-600">{payment.method || "—"}</td><td className="px-5 py-4"><span className={`inline-flex min-w-20 items-center justify-center rounded-full border px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.08em] ${payment.status === "Paid" ? "border-emerald-200 bg-emerald-50 text-emerald-700" : payment.status === "Failed" ? "border-rose-200 bg-rose-50 text-rose-700" : "border-amber-200 bg-amber-50 text-amber-700"}`}>{payment.status || "Pending"}</span></td><td className="whitespace-nowrap px-5 py-4 text-sm text-slate-600">{dateLabel(payment.paidAt || payment.createdAt)}</td><td className="max-w-44 truncate px-5 py-4 font-mono text-xs text-slate-500" title={payment.transactionId}>{payment.transactionId || "—"}</td></tr>)}</tbody></table></div> : <div className="px-6 py-16 text-center"><span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f7f2e7] text-[#987943]"><ReceiptText size={23} /></span><h3 className="mt-4 font-serif text-xl font-semibold text-slate-800">No payment records yet</h3><p className="mt-2 text-sm text-slate-500">Saved transactions will appear here.</p></div>}
        </div>
      </div>
    </section>
  );
}
