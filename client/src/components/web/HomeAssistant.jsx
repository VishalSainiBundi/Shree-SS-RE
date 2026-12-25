"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FaComments, FaPaperPlane, FaTimes } from "react-icons/fa";
import { axiosApiInstance } from "@/helper/helper";

export default function HomeAssistant() {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [language, setLanguage] = useState("hinglish");
  const [loading, setLoading] = useState(false);
  const [showEscalation, setShowEscalation] = useState(false);
  const [supportName, setSupportName] = useState("");
  const [supportEmail, setSupportEmail] = useState("");
  const [supportIssue, setSupportIssue] = useState("");
  const [escalationBusy, setEscalationBusy] = useState(false);
  const [ticketNotice, setTicketNotice] = useState("");
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Namaste. I can help you explore properties, buying, renting, or getting in touch with our team." },
  ]);

  useEffect(() => {
    try {
      const user = JSON.parse(sessionStorage.getItem("authenticatedUser") || "null");
      if (user?.name) setSupportName(user.name);
      if (user?.email) setSupportEmail(user.email);
    } catch {}
  }, []);

  const sendIssueToAdmin = async (event) => {
    event.preventDefault();
    if (escalationBusy) return;
    setEscalationBusy(true);
    setTicketNotice("");
    try {
      const response = await axiosApiInstance.post("support/tickets", {
        name: supportName.trim(),
        email: supportEmail.trim(),
        language,
        messages,
        issue: supportIssue.trim(),
        satisfied: false,
      });
      setShowEscalation(false);
      setTicketNotice(response.data.message);
    } catch (error) {
      setTicketNotice(error.response?.data?.message || "Could not send your issue. Please try again.");
    } finally {
      setEscalationBusy(false);
    }
  };

  const sendMessage = async (event) => {
    event.preventDefault();
    const question = input.trim();
    if (!question || loading) return;
    const normalizedQuestion = question.toLowerCase();
    const navigationRequest = /\b(move|go|open|take me|navigate)\b/.test(normalizedQuestion);
    const destination = navigationRequest && /\bagents?\b/.test(normalizedQuestion) ? (pathname.startsWith("/admin") ? "/admin/agent" : "/agent")
      : navigationRequest && /\b(login|sign[ -]?in)\b/.test(normalizedQuestion) ? "/auth"
      : navigationRequest && /\b(register|registration|sign[ -]?up)\b/.test(normalizedQuestion) ? "/auth/register"
      : /\b(rent|rental|kiraye|kiraya)\b/.test(normalizedQuestion) ? "/rent"
      : /\b(buy|purchase|sale)\b/.test(normalizedQuestion) ? "/Buy"
      : /\b(properties|property listings|listings)\b/.test(normalizedQuestion) ? "/properties"
      : /\b(contact|speak to|talk to)\b/.test(normalizedQuestion) ? "/contect"
      : null;

    if (destination) {
      setMessages((current) => [...current, { role: "user", text: question }]);
      setInput("");
      router.push(destination);
      return;
    }

    const history = messages.slice(-10);
    setMessages((current) => [...current, { role: "user", text: question }]);
    setInput("");
    setLoading(true);

    try {
      const response = await axiosApiInstance.post("support/chat", {
        message: question,
        language,
        history,
      });
      setMessages((current) => [...current, { role: "assistant", text: response.data.reply }]);
      if (response.data.action === "contact_admin") {
        setSupportIssue(question);
        setShowEscalation(true);
      }
    } catch (error) {
      setMessages((current) => [...current, {
        role: "assistant",
        text: error.response?.data?.message || "I’m unable to reply just now. Please try again or contact our team.",
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[60] sm:bottom-7 sm:right-7">
      {open ? (
        <section aria-label="Shree SS property assistant" className="w-[min(370px,calc(100vw-2.5rem))] overflow-hidden border border-[#c8b47f]/45 bg-[#f8f6f0] text-[#28261f] shadow-[0_24px_80px_rgba(20,18,13,0.3)]">
          <header className="flex items-center justify-between bg-[#211f1a] px-5 py-4 text-[#f8f6f0]">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c8b47f]/50 text-[#d6bd7e]"><FaComments /></span>
              <div><p className="font-serif text-lg">Property concierge</p><p className="text-[9px] uppercase tracking-[0.22em] text-[#d6bd7e]">Shree SS assistant</p></div>
            </div>
            <button type="button" aria-label="Close assistant" onClick={() => setOpen(false)} className="p-2 text-white/70 transition hover:text-white"><FaTimes /></button>
          </header>

          <label className="block border-b border-[#e5e0d5] px-4 py-3 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#827a68]">
            Preferred language
            <select value={language} onChange={(event) => setLanguage(event.target.value)} className="mt-1 block w-full bg-transparent py-1 text-sm font-normal normal-case tracking-normal text-[#28261f] outline-none">
              <option value="hinglish">Hinglish</option>
              <option value="hi">Hindi</option>
              <option value="en">English</option>
            </select>
          </label>

          <div aria-live="polite" className="flex h-72 flex-col gap-3 overflow-y-auto bg-[#f1efe9] p-4">
            {messages.map((message, index) => (
              <p key={index} className={`max-w-[88%] whitespace-pre-wrap px-4 py-3 text-sm leading-6 ${message.role === "user" ? "self-end bg-[#29271f] text-white" : "border border-[#e1dbce] bg-[#fbfaf7] text-[#484438]"}`}>
                {message.text}
              </p>
            ))}
            {loading && <p className="self-start text-xs text-[#827a68]">Preparing a response…</p>}
          </div>

          {showEscalation && <form onSubmit={sendIssueToAdmin} className="space-y-2 border-t border-[#e5e0d5] bg-[#fbfaf7] p-3">
            <p className="text-xs text-[#827a68]">Send this conversation to our admin team. They will reply within 24 hours.</p>
            <input required maxLength={100} value={supportName} onChange={(event) => setSupportName(event.target.value)} placeholder="Your name" className="w-full border border-[#e1dbce] bg-white px-3 py-2 text-sm" />
            <input required type="email" maxLength={254} value={supportEmail} onChange={(event) => setSupportEmail(event.target.value)} placeholder="Your email" className="w-full border border-[#e1dbce] bg-white px-3 py-2 text-sm" />
            <textarea required minLength={5} maxLength={2000} value={supportIssue} onChange={(event) => setSupportIssue(event.target.value)} placeholder="Describe the issue" className="min-h-20 w-full resize-y border border-[#e1dbce] bg-white px-3 py-2 text-sm" />
            <div className="flex gap-2">
              <button disabled={escalationBusy} className="bg-[#b4955b] px-3 py-2 text-xs font-semibold text-[#211f1a] disabled:opacity-50">{escalationBusy ? "Sending…" : "Send to admin"}</button>
              <button type="button" onClick={() => setShowEscalation(false)} className="border border-[#e1dbce] px-3 py-2 text-xs">Cancel</button>
            </div>
          </form>}
          {ticketNotice && <p role="status" className="border-t border-[#e5e0d5] bg-[#fbfaf7] px-3 py-2 text-xs text-[#8c7040]">{ticketNotice}</p>}

          <div className="border-t border-[#e5e0d5] bg-[#fbfaf7] p-3">
            <form onSubmit={sendMessage} className="flex gap-2">
              <input value={input} onChange={(event) => setInput(event.target.value)} aria-label="Ask the property assistant" placeholder="Ask about a property…" className="min-w-0 flex-1 border border-[#e1dbce] bg-[#fcfbf8] px-3 py-3 text-sm outline-none placeholder:text-[#9b9689] focus:border-[#b4955b]" />
              <button type="submit" disabled={loading || !input.trim()} aria-label="Send message" className="flex w-12 items-center justify-center bg-[#b4955b] text-[#211f1a] transition hover:bg-[#d1b879] disabled:opacity-50"><FaPaperPlane /></button>
            </form>
            <Link href="/contect-dropdown" className="mt-3 inline-block text-[9px] font-semibold uppercase tracking-[0.15em] text-[#8c7040] hover:text-[#211f1a]">Speak with our team ↗</Link>
          </div>
        </section>
      ) : (
        <button type="button" onClick={() => setOpen(true)} className="group flex items-center gap-3 border border-[#d5c18b]/60 bg-[#211f1a] px-5 py-3.5 text-[#f8f6f0] shadow-[0_12px_40px_rgba(20,18,13,0.28)] transition hover:bg-[#302d24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d5c18b]">
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#c8b47f]/50 text-[#d6bd7e]"><FaComments /></span>
          <span className="text-left"><span className="block text-[10px] font-semibold uppercase tracking-[0.17em]">Property concierge</span><span className="mt-0.5 block text-[10px] text-white/60">How may we help?</span></span>
        </button>
      )}
    </div>
  );
}
