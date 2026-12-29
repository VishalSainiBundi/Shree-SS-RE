"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FaComments, FaMicrophone, FaPaperPlane, FaStop, FaTimes, FaVolumeMute, FaVolumeUp } from "react-icons/fa";
import { axiosApiInstance } from "@/helper/helper";

export default function HomeAssistant() {
  const router = useRouter();
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [language, setLanguage] = useState("hinglish");
  const [loading, setLoading] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [voiceNotice, setVoiceNotice] = useState("");
  const recognitionRef = useRef(null);
  const [showEscalation, setShowEscalation] = useState(false);
  const [supportName, setSupportName] = useState("");
  const [supportEmail, setSupportEmail] = useState("");
  const [supportIssue, setSupportIssue] = useState("");
  const [escalationBusy, setEscalationBusy] = useState(false);
  const [ticketNotice, setTicketNotice] = useState("");
  const [messages, setMessages] = useState([
    { role: "assistant", text: isAdmin ? "Namaste. I can help you manage the admin panel and open its sections." : "Namaste. I can help you explore properties, buying, renting, or getting in touch with our team." },
  ]);

  useEffect(() => {
    try {
      setVoiceEnabled(localStorage.getItem("assistantVoiceEnabled") !== "false");
      const user = JSON.parse(sessionStorage.getItem("authenticatedUser") || "null");
      if (user?.name) setSupportName(user.name);
      if (user?.email) setSupportEmail(user.email);
    } catch {}
  }, []);

  const speak = useCallback((text) => {
    if (!voiceEnabled || typeof window === "undefined" || !window.speechSynthesis || typeof SpeechSynthesisUtterance === "undefined") return;
    window.speechSynthesis.cancel();
    const spokenText = String(text || "").replace(/[*_`#]/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[🙏🚩]/gu, "").trim();
    if (!spokenText) return;
    const utterance = new SpeechSynthesisUtterance(spokenText);
    utterance.lang = language === "en" ? "en-IN" : "hi-IN";
    utterance.rate = 0.94;
    utterance.pitch = 1;
    const voice = window.speechSynthesis.getVoices().find((item) => item.lang?.toLowerCase().startsWith(language === "en" ? "en-in" : "hi-in"));
    if (voice) utterance.voice = voice;
    utterance.onstart = () => { setSpeaking(true); setVoiceNotice(""); };
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => { setSpeaking(false); setVoiceNotice("Voice playback is unavailable in this browser."); };
    window.speechSynthesis.speak(utterance);
  }, [language, voiceEnabled]);

  useEffect(() => () => {
    recognitionRef.current?.stop();
    window.speechSynthesis?.cancel();
  }, []);

  const toggleListening = () => {
    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) {
      setVoiceNotice("Voice input is not supported by this browser. Try Chrome or use the text box.");
      return;
    }
    const recognition = new Recognition();
    recognition.lang = language === "en" ? "en-IN" : "hi-IN";
    recognition.interimResults = true;
    recognition.continuous = false;
    recognition.onstart = () => { setListening(true); setVoiceNotice("Listening…"); };
    recognition.onresult = (event) => {
      const transcript = Array.from(event.results).map((result) => result[0]?.transcript || "").join(" ").trim();
      if (transcript) setInput(transcript);
    };
    recognition.onerror = (event) => {
      setListening(false);
      setVoiceNotice(event.error === "not-allowed" ? "Allow microphone access in your browser to use voice input." : "Could not hear that. Tap the microphone and try again.");
    };
    recognition.onend = () => setListening(false);
    recognitionRef.current = recognition;
    setVoiceNotice("");
    try {
      recognition.start();
    } catch {
      setListening(false);
      setVoiceNotice("Microphone could not start. Allow microphone access and try again.");
    }
  };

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

  const sendMessage = async (event, suggestedQuestion) => {
    event?.preventDefault();
    const question = (suggestedQuestion || input).trim();
    if (!question || loading) return;
    const normalizedQuestion = question.toLowerCase();
    const sanwriyaGreeting = /(?:jai\s*(?:shree|shri)\s*(?:sanwriya|sanwariya|sanwaliya|sawariya)\s*seth(?:\s*ji)?|जय\s*(?:श्री|श्रि)\s*(?:सांवरिया|संवरिया)\s*सेठ)/i.test(normalizedQuestion);
    if (sanwriyaGreeting) {
      const reply = language === "hi"
        ? "जय श्री सांवरिया सेठ जी! जय श्री सांवरिया सेठ जी! जय श्री गढ़ मंडफिया नरेश! 🙏🚩"
        : language === "en"
          ? "Jai Shree Sanwriya Seth Ji! Jai Shree Sanwriya Seth Ji! Jai Shree Garh Mandfiya Naresh! 🙏🚩"
          : "Jai Shree Sanwriya Seth Ji! Jai Shree Sanwriya Seth Ji! Jai Shree Garh Mandfiya Naresh! 🙏🚩";
      setMessages((current) => [...current, { role: "user", text: question }, { role: "assistant", text: reply }]);
      setInput("");
      speak(reply);
      return;
    }
    const navigationRequest = /\b(move|go|open|take me|navigate|show me)\b/.test(normalizedQuestion);
    const adminDestination = isAdmin && navigationRequest
      ? /\b(dashboard|home)\b/.test(normalizedQuestion) ? "/admin"
        : /\b(properties|property|listings)\b/.test(normalizedQuestion) ? "/admin/property"
          : /\bagents?\b/.test(normalizedQuestion) ? "/admin/agent"
            : /\bowners?\b/.test(normalizedQuestion) ? "/admin/owner"
              : /\b(clients?|customers?)\b/.test(normalizedQuestion) ? "/admin/client"
                : /\b(payments?|transactions?)\b/.test(normalizedQuestion) ? "/admin/payment"
                  : /\b(support|tickets?)\b/.test(normalizedQuestion) ? "/admin/support"
                    : null
      : null;
    const destination = adminDestination || (!isAdmin && navigationRequest && /\bagents?\b/.test(normalizedQuestion) ? "/agent"
      : !isAdmin && navigationRequest && /\b(login|sign[ -]?in)\b/.test(normalizedQuestion) ? "/auth"
      : !isAdmin && navigationRequest && /\b(register|registration|sign[ -]?up)\b/.test(normalizedQuestion) ? "/auth/register"
      : !isAdmin && navigationRequest && /\b(rent|rental|kiraye|kiraya)\b/.test(normalizedQuestion) ? "/rent"
      : !isAdmin && navigationRequest && /\b(buy|purchase|sale)\b/.test(normalizedQuestion) ? "/Buy"
      : !isAdmin && navigationRequest && /\b(properties|property listings|listings)\b/.test(normalizedQuestion) ? "/properties"
      : !isAdmin && navigationRequest && /\b(contact|speak to|talk to)\b/.test(normalizedQuestion) ? "/contect"
      : null);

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
        adminMode: isAdmin,
      });
      const reply = response.data.degraded && isAdmin
        ? `${response.data.reply}\n\nAdmin assistant is in limited mode because the AI service is not configured. You can still say “open agents”, “open properties”, “open owners”, “open clients”, “open payments”, or “open support”.`
        : response.data.reply;
      setMessages((current) => [...current, { role: "assistant", text: reply, suggestions: response.data.suggestions || [] }]);
      speak(reply);
      if (response.data.action === "contact_admin" && !isAdmin) {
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
    <div className="pointer-events-none fixed bottom-5 right-5 z-[9999] sm:bottom-7 sm:right-7">
      {open ? (
        <section aria-label={isAdmin ? "Shree SS admin assistant" : "Shree SS property assistant"} className="pointer-events-auto w-[min(370px,calc(100vw-2.5rem))] overflow-hidden border border-[#c8b47f]/45 bg-[#f8f6f0] text-[#28261f] shadow-[0_24px_80px_rgba(20,18,13,0.3)]">
          <header className="flex items-center justify-between bg-[#211f1a] px-5 py-4 text-[#f8f6f0]">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c8b47f]/50 text-[#d6bd7e]"><FaComments /></span>
              <div><p className="font-serif text-lg">{isAdmin ? "Admin assistant" : "Property concierge"}</p><p className="text-[9px] uppercase tracking-[0.22em] text-[#d6bd7e]">Shree SS assistant</p></div>
            </div>
            <div className="flex items-center gap-1">
              <button type="button" aria-label={voiceEnabled ? "Turn voice replies off" : "Turn voice replies on"} title={voiceEnabled ? "Voice replies on" : "Voice replies off"} onClick={() => { const next = !voiceEnabled; localStorage.setItem("assistantVoiceEnabled", String(next)); setVoiceEnabled(next); window.speechSynthesis?.cancel(); setSpeaking(false); }} className="p-2 text-white/70 transition hover:text-white">{voiceEnabled ? <FaVolumeUp /> : <FaVolumeMute />}</button>
              {speaking && <button type="button" aria-label="Stop voice reply" onClick={() => { window.speechSynthesis?.cancel(); setSpeaking(false); }} className="p-2 text-white/70 transition hover:text-white"><FaStop /></button>}
              <button type="button" aria-label="Close assistant" onClick={() => setOpen(false)} className="p-2 text-white/70 transition hover:text-white"><FaTimes /></button>
            </div>
          </header>

          <label className="block border-b border-[#e5e0d5] px-4 py-3 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#827a68]">
            Preferred language
            <select value={language} onChange={(event) => { window.speechSynthesis?.cancel(); setSpeaking(false); setLanguage(event.target.value); }} className="mt-1 block w-full bg-transparent py-1 text-sm font-normal normal-case tracking-normal text-[#28261f] outline-none">
              <option value="hinglish">Hinglish</option>
              <option value="hi">Hindi</option>
              <option value="en">English</option>
            </select>
          </label>

          <div aria-live="polite" className="flex h-72 flex-col gap-3 overflow-y-auto bg-[#f1efe9] p-4">
            {messages.map((message, index) => (
              <div key={index} className={`max-w-[88%] ${message.role === "user" ? "self-end" : "self-start"}`}>
                <p className={`whitespace-pre-wrap px-4 py-3 text-sm leading-6 ${message.role === "user" ? "bg-[#29271f] text-white" : "border border-[#e1dbce] bg-[#fbfaf7] text-[#484438]"}`}>
                  {message.text}
                </p>
                {message.role === "assistant" && <button type="button" onClick={() => speak(message.text)} className="mt-1 inline-flex items-center gap-1 px-1 text-[10px] text-[#8c7040] hover:text-[#211f1a]" aria-label="Play this reply"><FaVolumeUp /> Listen</button>}
                {message.role === "assistant" && message.suggestions?.length > 0 && <div className="mt-2 flex flex-wrap gap-1.5">{message.suggestions.map((suggestion) => <button key={suggestion} type="button" disabled={loading} onClick={() => sendMessage(null, suggestion)} className="rounded-full border border-[#b4955b]/50 bg-white px-2.5 py-1.5 text-left text-[10px] leading-4 text-[#625231] transition hover:bg-[#eee7d7] disabled:opacity-50">{suggestion}</button>)}</div>}
              </div>
            ))}
            {loading && <p className="self-start text-xs text-[#827a68]">Preparing a response…</p>}
          </div>
          {voiceNotice && <p role="status" className="border-t border-[#e5e0d5] bg-[#fbfaf7] px-3 py-2 text-xs text-[#8c7040]">{voiceNotice}</p>}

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
              <input
                autoFocus
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onFocus={() => {
                  if (listening) {
                    recognitionRef.current?.stop();
                    setListening(false);
                    setVoiceNotice("");
                  }
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    if (input.trim() && !loading) event.currentTarget.form?.requestSubmit();
                  }
                }}
                type="text"
                aria-label={isAdmin ? "Ask the admin assistant" : "Ask the property assistant"}
                placeholder={isAdmin ? "Ask or type: open agents…" : "Ask about a property…"}
                className="pointer-events-auto min-w-0 flex-1 border border-[#e1dbce] bg-[#fcfbf8] px-3 py-3 text-sm text-[#28261f] outline-none placeholder:text-[#9b9689] focus:border-[#b4955b]"
              />
              <button type="button" onClick={toggleListening} aria-label={listening ? "Stop voice input" : "Speak your question"} title={listening ? "Stop listening" : "Speak your question"} className={`flex w-11 items-center justify-center border border-[#e1dbce] transition ${listening ? "animate-pulse bg-red-100 text-red-700" : "bg-white text-[#8c7040] hover:bg-[#f1efe9]"}`}>{listening ? <FaStop /> : <FaMicrophone />}</button>
              <button type="submit" disabled={loading || !input.trim()} aria-label="Send message" className="flex w-12 items-center justify-center bg-[#b4955b] text-[#211f1a] transition hover:bg-[#d1b879] disabled:opacity-50"><FaPaperPlane /></button>
            </form>
            <Link href="/contect-dropdown" className="mt-3 inline-block text-[9px] font-semibold uppercase tracking-[0.15em] text-[#8c7040] hover:text-[#211f1a]">Speak with our team ↗</Link>
          </div>
        </section>
      ) : (
        <button type="button" onClick={() => setOpen(true)} className="pointer-events-auto group flex items-center gap-3 border border-[#d5c18b]/60 bg-[#211f1a] px-5 py-3.5 text-[#f8f6f0] shadow-[0_12px_40px_rgba(20,18,13,0.28)] transition hover:bg-[#302d24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d5c18b]">
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#c8b47f]/50 text-[#d6bd7e]"><FaComments /></span>
          <span className="text-left"><span className="block text-[10px] font-semibold uppercase tracking-[0.17em]">{isAdmin ? "Admin assistant" : "Property concierge"}</span><span className="mt-0.5 block text-[10px] text-white/60">How may we help?</span></span>
        </button>
      )}
    </div>
  );
}
