import EmailForm from "@/components/web/emailForm";
import { Suspense } from "react";

export default function ContactEmailPage() {
  return <Suspense fallback={<div className="py-16 text-center text-gray-600">Loading contact form…</div>}><EmailForm /></Suspense>;
}
