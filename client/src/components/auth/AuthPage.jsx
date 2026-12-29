"use client"

import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { axiosApiInstance, notify } from "@/helper/helper"
import { FaEye, FaEyeSlash } from "react-icons/fa"
import { FaComments, FaPaperPlane, FaTimes } from "react-icons/fa"
import { useDispatch } from "react-redux"
import { login, logout } from "@/redux/userSlice"


export default function LoginAuthPage({ agentData, adminOnly = false }) {

const [showPassword, setShowPassword] = useState(false);
  const [loginSubmitting, setLoginSubmitting] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatLanguage, setChatLanguage] = useState("hinglish");
  const [chatLoading, setChatLoading] = useState(false);
  const [ticketId, setTicketId] = useState("");
  const [ticketResolved, setTicketResolved] = useState(false);
  const [showEscalation, setShowEscalation] = useState(false);
  const [supportName, setSupportName] = useState("");
  const [supportEmail, setSupportEmail] = useState("");
  const [supportIssue, setSupportIssue] = useState("");
  const [escalationBusy, setEscalationBusy] = useState(false);
  const [ticketNotice, setTicketNotice] = useState("");
  const [awaitingSatisfaction, setAwaitingSatisfaction] = useState(false);
  const [chatMessages, setChatMessages] = useState([{ role: "assistant", text: "Namaste! Main Shree SS support assistant hoon. Login, property search ya account se judi help chahiye?" }]);

  useEffect(() => {
    try {
      const user = JSON.parse(sessionStorage.getItem("authenticatedUser") || "null")
      if (user?.name) setSupportName(user.name)
      if (user?.email) setSupportEmail(user.email)
    } catch {}
  }, [])

  useEffect(() => {
    if (!supportEmail) return
    const savedTicket = localStorage.getItem(`supportTicketId:${supportEmail.trim().toLowerCase()}`)
    if (savedTicket) setTicketId(savedTicket)
  }, [supportEmail])

  useEffect(() => {
    if (!ticketId || !chatOpen) return
    const checkReply = async () => {
      try {
        const response = await axiosApiInstance.get(`support/tickets/${ticketId}/reply`)
        setTicketResolved(response.data.status === "resolved")
        if (!response.data?.reply) {
          if (response.data.status === "resolved") setTicketNotice("Aapka support issue admin ne close kar diya hai.")
          return
        }
        setTicketResolved(response.data.status === "resolved")
        setChatMessages((messages) => messages.some((item) => item.ticketId === ticketId) ? messages : [...messages, { role: "assistant", source: "admin", ticketId, text: response.data.reply }])
        setTicketNotice("Admin ne aapke issue ka jawab chat mein bhej diya hai.")
      } catch {}
    }
    checkReply()
    const timer = setInterval(checkReply, 15000)
    return () => clearInterval(timer)
  }, [ticketId, chatOpen])

  const playVoiceReply = (text) => {
    if (typeof window === "undefined" || !window.speechSynthesis) return
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = chatLanguage === "en" ? "en-IN" : "hi-IN"
    window.speechSynthesis.speak(utterance)
  }

  const sendIssueToAdmin = async (event) => {
    event.preventDefault()
    if (escalationBusy) return
    setEscalationBusy(true)
    setTicketNotice("")
    try {
      const response = await axiosApiInstance.post("support/tickets", { name: supportName.trim(), email: supportEmail.trim(), language: chatLanguage, messages: chatMessages, issue: supportIssue.trim(), satisfied: false })
      setTicketId(response.data.ticketId)
      localStorage.setItem(`supportTicketId:${supportEmail.trim().toLowerCase()}`, response.data.ticketId)
      setShowEscalation(false)
      setTicketNotice(response.data.message)
    } catch (error) {
      setTicketNotice(error.response?.data?.message || "Issue admin ko send nahi ho saka. Dobara try karein.")
    } finally { setEscalationBusy(false) }
  }
  const route = useRouter()
  const dispatch = useDispatch()

  // REFS
  const emailRef = useRef(null)
  const passwordRef = useRef(null)
  // console.log(emailRef.current.value,"Email")

  // LOGIN
  const handleLogin = async (e) => {

    e.preventDefault()
    if (loginSubmitting) return
    setLoginSubmitting(true)

    const email = emailRef.current?.value?.trim().toLowerCase() || ""
    const loginData = {
      email,
      password: passwordRef.current?.value || ""
    }
    try {

      const response = await axiosApiInstance.post("user/login", loginData)
      if (response.data?.needsAdminOtp) {
        sessionStorage.removeItem("authenticatedUser")
        sessionStorage.removeItem("userSessionToken")
        sessionStorage.removeItem("adminSessionToken")
        sessionStorage.removeItem("adminOtpVerified")
        dispatch(logout())
        route.push(`/admin-login/verify?email=${encodeURIComponent(email)}`)
        notify(response.data.message, 0)
        return
      }
      const user = response.data.user
      if (!user?.name || !user?.type) {
        throw new Error("Login response did not include user details")
      }
      if (adminOnly && user.type !== "Admin") throw new Error("This login is for admin accounts only.")
      if (!response.data.sessionToken) throw new Error("Login service did not create a session. Please try again.")
      sessionStorage.setItem("authenticatedUser", JSON.stringify(user))
      sessionStorage.setItem("userSessionToken", response.data.sessionToken)
      if (process.env.NODE_ENV !== "production") console.info("[Auth] Login successful", { accountType: user.type })
      dispatch(login(user))

      if (user.type === "Client") {
        const redirect = new URLSearchParams(window.location.search).get("redirect");
        route.push(redirect?.startsWith("/") && !redirect.startsWith("//") ? redirect : "/");
      }
      else if (user.type === "Admin") {
        route.push('/admin')
      }

       else if (user.type === "Property Owner") {
        route.push(`/property_owner/main/${email}`)
      }
      else if (user.type === "Agent") {
        route.push('/agent/dashboard')
      }



      notify(response.data.message, 0)

    } catch (error) {

      const response = error.response?.data
      notify(response?.message || "Unable to log in. Please try again.", 1)

      if (response?.needsVerification) {
        route.push(`/auth/register/otp_verify/${email}`)
      }

    } finally {
      setLoginSubmitting(false)
    }

  }

  const sendChatMessage = async (event) => {
    event.preventDefault()
    const question = chatInput.trim()
    if (!question || chatLoading) return

    setChatMessages((messages) => [...messages, { role: "user", text: question }])
    setAwaitingSatisfaction(false)
    setChatInput("")
    setChatLoading(true)

    try {
      const response = await axiosApiInstance.post("support/chat", {
        message: question,
        language: chatLanguage,
        history: chatMessages.slice(-10),
      })
      if (response.data.action === "contact_admin") {
        setChatMessages((messages) => [...messages, { role: "assistant", text: response.data.reply }])
        setSupportIssue(question)
        setShowEscalation(true)
        setAwaitingSatisfaction(false)
        return
      }
      setChatMessages((messages) => [
        ...messages,
        { role: "assistant", text: response.data.reply },
      ])
      setAwaitingSatisfaction(true)
    } catch (error) {
      const message = error.response?.data?.message || "Chat abhi jawab nahi de pa raha. Kripya thodi der baad dobara try karein."
      setChatMessages((messages) => [...messages, { role: "assistant", text: message }])
    } finally {
      setChatLoading(false)
    }
  }
  return (

    <div className="auth-login min-h-screen bg-[#020617] relative overflow-hidden flex items-center justify-center px-6 py-10">
     <Link
  href="/"
  className="absolute top-5 left-5 z-50"
>
  <button
    type="button"
    className="px-4 py-2 text-sm sm:text-base bg-black/80 backdrop-blur-md text-white rounded-xl shadow-lg border border-white/10 hover:bg-red-500 transition-all duration-300 cursor-pointer"
  >
    Back
  </button>
</Link>
      {/* BACKGROUND EFFECT */}
      <div className="absolute top-[-120px] left-[-120px] w-[400px] h-[400px] bg-amber-500/10 blur-[150px] rounded-full"></div>

      <div className="absolute bottom-[-120px] right-[-120px] w-[400px] h-[400px] bg-yellow-700/10 blur-[150px] rounded-full"></div>

      {/* GRID */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]"></div>

      {/* CARD */}
      <div className="relative z-10 w-full max-w-md rounded-[38px] border border-white/10 bg-white/[0.05] backdrop-blur-3xl shadow-[0_0_80px_rgba(0,0,0,0.45)] overflow-hidden">

        {/* TOP LINE */}
        <div className="h-2 bg-gradient-to-r from-[#92713d] via-[#f0d998] to-[#92713d]"></div>

        <div className="p-8 md:p-10">

          {/* COMPANY LOGO */}
          <div className="flex flex-col items-center">

            <div className="relative w-24 h-24 rounded-[32px] bg-gradient-to-br from-slate-700 via-slate-900 to-black flex items-center justify-center shadow-2xl shadow-black/50 border border-amber-400/50">

              <span className="font-serif text-amber-300 text-4xl font-bold italic tracking-[-0.12em]">
                SS
              </span>

            </div>

            {/* COMPANY NAME */}
            <h1 className="font-serif text-white text-4xl font-semibold mt-7 text-center leading-tight">

              Shree SS
              <span className="block text-amber-400">
                Real Estate
              </span>

            </h1>

            {/* SUB TITLE */}
            <p className="text-gray-400 text-center mt-5 leading-8 text-sm max-w-sm">

              India's trusted premium real estate platform for buying,
              selling, and managing luxury residential and commercial properties.

            </p>

          </div>

          {/* STATS */}
          <div className="grid grid-cols-3 gap-4 mt-10">

            <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 text-center">

              <h3 className="text-cyan-400 text-2xl font-black">
                500+
              </h3>

              <p className="text-gray-400 text-xs mt-2">
                Properties
              </p>

            </div>

            <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 text-center">

              <h3 className="text-cyan-400 text-2xl font-black">
                100+
              </h3>

              <p className="text-gray-400 text-xs mt-2">
                Trusted Agents
              </p>

            </div>

            <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 text-center">

              <h3 className="text-cyan-400 text-2xl font-black">
                24/7
              </h3>

              <p className="text-gray-400 text-xs mt-2">
                Support
              </p>

            </div>

          </div>

          {/* HEADING */}
          <div className="mt-10 text-center">

            <h2 className="text-white text-3xl font-black">
              {adminOnly ? "Admin Sign In" : "Welcome Back"}
            </h2>

            <p className="text-gray-400 mt-3 text-sm leading-7">

              {adminOnly ? "Sign in with your admin email and password. A one-time code will be sent to your email." : "Login to access your dashboard and manage your real estate business securely."}

            </p>

          </div>

          {/* FORM */}
          <form
            onSubmit={handleLogin}
            className="mt-10 space-y-6"
          >

            {/* EMAIL */}
            <div>

              <label className="text-sm text-gray-300 font-medium block mb-3">
                Email Address
              </label>

              <input
                ref={emailRef}
                type="email"
                required
                placeholder="Enter your email"
                className="w-full h-16 px-6 rounded-2xl bg-white/[0.05] border border-white/10 text-white placeholder:text-gray-500 outline-none focus:border-cyan-400 focus:bg-white/[0.07] transition-all"
              />

            </div>

            {/* PASSWORD */}
            <div>

              <div className="flex items-center justify-between mb-3">

                <label className="text-sm text-gray-300 font-medium">
                  Password
                </label>

                <Link href="/auth/forgot-password" className="text-cyan-400 text-sm hover:underline">
                  Forgot Password?
                </Link>

              </div>
<div className="relative">
  <input
    ref={passwordRef}
    type={showPassword ? "text" : "password"}
    required
    placeholder="Enter your password"
    className="w-full h-16 px-6 pr-14 rounded-2xl bg-white/[0.05] border border-white/10 text-white placeholder:text-gray-500 outline-none focus:border-cyan-400 focus:bg-white/[0.07] transition-all"
  />

  <button
    type="button"
    onClick={() => setShowPassword(!showPassword)}
    className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-cyan-400 transition cursor-pointer"
  >
    {showPassword ? (
      <FaEyeSlash size={20} />
    ) : (
      <FaEye size={20} />
    )}
  </button>
</div>
            </div>

            {/* OPTIONS */}
            <div className="flex items-center justify-between">

              <label className="flex items-center gap-3 text-gray-300 text-sm cursor-pointer">

                <input
                  type="checkbox"
                  className="w-5 h-5 accent-cyan-400"
                />

                Remember Me

              </label>

              <span className="text-gray-500 text-sm">
                Secure Login
              </span>

            </div>

            {/* BUTTON */}
            <button
              disabled={loginSubmitting}
              type="submit"
              className="cursor-pointer w-full h-16 rounded-2xl bg-gradient-to-r from-[#e5cc8b] to-[#ad8748] text-[#191711] text-lg font-black hover:scale-[1.02] transition-all shadow-2xl shadow-amber-500/20"
            >
              {loginSubmitting ? "Signing in…" : "Login Account"}
            </button>

          </form>

          {!adminOnly && <div className="mt-5 text-center"><Link href="/admin-login" className="text-sm text-cyan-300 hover:underline">Admin login</Link></div>}

          {/* FOOTER */}
          <div className="mt-10 border-t border-white/10 pt-6 text-center">

            <p className="text-gray-500 text-sm leading-7">

              Â© 2026 Shree SS Real Estate â€¢ Premium Property Solutions

            </p>

          </div>

        </div>

      </div>

      {!adminOnly && <div className="fixed bottom-5 right-5 z-50">
        {chatOpen ? <section className="w-[min(360px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-white/15 bg-slate-950 shadow-2xl">
          <header className="flex items-center justify-between bg-gradient-to-r from-[#92713d] to-[#c5a666] px-4 py-3 text-slate-950">
            <div><p className="font-bold">Customer Support</p><p className="text-xs opacity-80">Shree SS assistant</p></div>
            <button type="button" aria-label="Close support chat" onClick={() => setChatOpen(false)} className="rounded-lg p-2 hover:bg-black/10"><FaTimes /></button>
          </header>
          <label className="block px-4 pt-3 text-xs text-gray-400">Reply language
            <select value={chatLanguage} onChange={(event) => setChatLanguage(event.target.value)} className="mt-1 w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-2 text-sm text-white">
              <option value="hinglish">Hinglish</option>
              <option value="hi">Hindi</option>
              <option value="en">English</option>
            </select>
          </label>
          <div aria-live="polite" className="flex h-72 flex-col gap-3 overflow-y-auto p-4">
            {chatMessages.map((message, index) => <p key={index} className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-6 ${message.role === "user" ? "self-end bg-amber-500/20 text-amber-100" : "self-start bg-white/10 text-gray-200"}`}>{message.text}{message.source === "admin" && <button type="button" onClick={() => playVoiceReply(message.text)} className="mt-2 flex items-center gap-2 text-xs font-semibold text-amber-300 underline">Play voice reply</button>}</p>)}
            
            {chatLoading && <p className="self-start text-xs text-gray-400">Reply aa raha hai...</p>}
          </div>
          {awaitingSatisfaction && !ticketId && !showEscalation && <div className="mx-3 mb-3 rounded-xl border border-white/10 p-3"><p className="mb-2 text-xs text-gray-300">Kya is jawab se aapka issue solve hua?</p><div className="flex gap-2"><button type="button" onClick={() => { setAwaitingSatisfaction(false); setChatMessages((messages) => [...messages, { role: "assistant", text: "Achha laga ki aapka issue solve ho gaya. Aur koi sawal ho to poochhein." }]); }} className="rounded-lg bg-emerald-400/15 px-3 py-2 text-xs text-emerald-200">Haan, solve hua</button><button type="button" onClick={() => { setAwaitingSatisfaction(false); setShowEscalation(true); }} className="rounded-lg border border-amber-300/30 px-3 py-2 text-xs text-amber-200">Nahi, solve nahi hua</button></div></div>}
          {ticketNotice && <p role="status" className="px-4 pb-2 text-xs text-amber-200">{ticketNotice}</p>}
          {ticketResolved && !showEscalation && <button type="button" onClick={() => { if (supportEmail) localStorage.removeItem(`supportTicketId:${supportEmail.trim().toLowerCase()}`); setTicketId(""); setTicketResolved(false); setShowEscalation(true); }} className="mx-3 mb-3 rounded-lg border border-amber-300/30 px-3 py-2 text-xs text-amber-200 hover:bg-amber-400/10">Naya support issue bhejein</button>}
          {showEscalation && <form onSubmit={sendIssueToAdmin} className="mx-3 mb-3 space-y-2 rounded-xl border border-white/10 p-3"><p className="text-xs text-gray-300">Chat admin ko bhejein. Reply 24 hours ke andar isi chat mein aayega.</p><input required maxLength={100} value={supportName} onChange={(event) => setSupportName(event.target.value)} placeholder="Aapka naam" className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white"/><input required type="email" maxLength={254} value={supportEmail} onChange={(event) => setSupportEmail(event.target.value)} placeholder="Aapka email" className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white"/><label htmlFor="support-issue" className="block text-xs font-semibold text-amber-100">What issue are you facing?</label><textarea id="support-issue" required minLength={5} maxLength={2000} value={supportIssue} onChange={(event) => setSupportIssue(event.target.value)} placeholder="Tell us what went wrong and where it happened…" className="min-h-24 w-full resize-y rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-gray-400"/><div className="flex gap-2"><button disabled={escalationBusy} className="rounded-lg bg-amber-400 px-3 py-2 text-xs font-bold text-slate-950">{escalationBusy ? "Sending..." : "Send issue"}</button><button type="button" onClick={() => setShowEscalation(false)} className="rounded-lg border border-white/10 px-3 py-2 text-xs">Cancel</button></div></form>}
          <form onSubmit={sendChatMessage} className="flex gap-2 border-t border-white/10 p-3">
            <input value={chatInput} onChange={(event) => setChatInput(event.target.value)} aria-label="Your support question" placeholder="Ask your question..." className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-amber-400" />
            <button type="submit" disabled={chatLoading} aria-label="Send message" className="rounded-xl bg-amber-400 px-3 text-slate-950 hover:bg-amber-300 disabled:opacity-50"><FaPaperPlane /></button>
          </form>
          <p className="px-4 pb-3 text-xs text-gray-500">Customer support assistant</p>
        </section> : <button type="button" onClick={() => setChatOpen(true)} className="flex items-center gap-2 rounded-full bg-gradient-to-r from-[#e5cc8b] to-[#ad8748] px-5 py-3 font-bold text-slate-950 shadow-xl transition hover:scale-105"><FaComments /> AI Support Chat</button>}
      </div>}
    </div>
  )
}







