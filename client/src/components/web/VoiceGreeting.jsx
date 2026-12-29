"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { FaVolumeUp } from "react-icons/fa";
import { useTranslation } from "@/i18n/useTranslation";

const voiceForLanguage = (language) => language === "hi" ? "hi-IN-Wavenet-A" : "en-IN-Wavenet-A";
const diagnostic = (event, detail = {}) => {
  if (process.env.NODE_ENV !== "production") console.info(`[VoiceGreeting] ${event}`, detail);
};

export default function VoiceGreeting() {
  const { user, status, language } = useSelector((state) => state.user);
  const { t } = useTranslation();
  const [enabled, setEnabled] = useState(true);
  const [muted, setMuted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState("");
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);
  const objectUrlRef = useRef(null);
  const popupRef = useRef(null);
  const requestControllerRef = useRef(null);
  const requestRef = useRef(false);
  const hideTimerRef = useRef(null);
  const playedRef = useRef("");
  const autoPlayPendingRef = useRef(false);
  const greeting = t(user?.name ? "greeting.welcome" : "greeting.fallback", { name: user?.name || "" });

  const scheduleHide = useCallback((delay = 7000) => {
    window.clearTimeout(hideTimerRef.current);
    hideTimerRef.current = window.setTimeout(() => setVisible(false), delay);
  }, []);

  useEffect(() => {
    setEnabled(localStorage.getItem("voiceGreetingEnabled") !== "false");
    setMuted(localStorage.getItem("voiceGreetingMuted") === "true");
    diagnostic("component mounted");
  }, []);

  const releaseAudio = useCallback(() => {
    if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
    objectUrlRef.current = null;
    audioRef.current = null;
  }, []);

  const hideNow = useCallback(() => {
    window.clearTimeout(hideTimerRef.current);
    const sessionKey = sessionStorage.getItem("userSessionToken") || sessionStorage.getItem("adminSessionToken") || user?.email || "guest";
    sessionStorage.setItem("voiceGreetingAttempted", sessionKey);
    requestControllerRef.current?.abort();
    requestControllerRef.current = null;
    audioRef.current?.pause();
    releaseAudio();
    requestRef.current = false;
    setPlaying(false);
    setVisible(false);
    diagnostic("notification hidden after user interaction or playback completion");
  }, [releaseAudio, user]);

  const playGreeting = useCallback(async (manual = false) => {
    if (!user || requestRef.current || (!manual && (muted || !enabled))) return;
    const token = sessionStorage.getItem("userSessionToken") || sessionStorage.getItem("adminSessionToken");
    const key = token || user.email || "guest";
    if (!manual && (playedRef.current === key || sessionStorage.getItem("voiceGreetingPlayed") === key)) return;

    window.clearTimeout(hideTimerRef.current);
    requestControllerRef.current?.abort();
    audioRef.current?.pause();
    releaseAudio();
    setVisible(true);
    setMessage(t("voice.preparing"));
    requestRef.current = true;
    const controller = new AbortController();
    requestControllerRef.current = controller;
    diagnostic("TTS request started", { language, voice: voiceForLanguage(language) });
    try {
      if (!token) throw new Error(t("voice.signIn"));
      const base = process.env.NEXT_PUBLIC_APIBASE_URL?.replace(/\/+$/, "");
      if (!base) throw new Error(t("voice.unavailable"));
      const response = await fetch(`${base}/tts/greeting`, {
        method: "POST",
        signal: controller.signal,
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ language }),
      });
      const contentType = response.headers.get("content-type") || "";
      if (!response.ok) {
        let serverMessage = "";
        if (contentType.includes("application/json")) {
          try { serverMessage = (await response.json())?.message || ""; } catch {}
        }
        diagnostic("TTS request failed", { status: response.status });
        throw new Error(serverMessage || `${t("voice.unavailable")} (${response.status})`);
      }
      const audioBlob = await response.blob();
      if (controller.signal.aborted) return;
      diagnostic("TTS response received", { contentType, bytes: audioBlob.size });
      if (!contentType.includes("audio/mpeg") || !audioBlob.size) throw new Error(`${t("voice.unavailable")} (invalid audio response)`);
      objectUrlRef.current = URL.createObjectURL(audioBlob);
      const audio = new Audio(objectUrlRef.current);
      audioRef.current = audio;
      audio.onended = () => {
        setPlaying(false);
        diagnostic("audio playback ended", { language });
        releaseAudio();
        hideNow();
      };
      audio.onerror = () => {
        setPlaying(false);
        releaseAudio();
        setMessage(t("voice.unavailable"));
        hideNow();
      };
      await audio.play();
      setPlaying(true);
      diagnostic("audio playback started", { language });
      playedRef.current = key;
      sessionStorage.setItem("voiceGreetingPlayed", key);
      setMessage("");
    } catch (error) {
      if (controller.signal.aborted) return;
      setPlaying(false);
      releaseAudio();
      const blocked = error?.name === "NotAllowedError";
      if (!blocked && typeof window !== "undefined" && window.speechSynthesis && typeof SpeechSynthesisUtterance !== "undefined") {
        try {
          window.speechSynthesis.cancel();
          const utterance = new SpeechSynthesisUtterance(greeting);
          utterance.lang = language === "hi" ? "hi-IN" : "en-IN";
          utterance.onstart = () => { setPlaying(true); setMessage(""); };
          utterance.onend = () => { setPlaying(false); hideNow(); };
          utterance.onerror = () => { setPlaying(false); scheduleHide(); };
          window.speechSynthesis.speak(utterance);
          diagnostic("browser speech fallback started", { language });
          playedRef.current = key;
          sessionStorage.setItem("voiceGreetingPlayed", key);
          return;
        } catch (speechError) {
          diagnostic("browser speech fallback failed", { name: speechError?.name });
        }
      }
      setMessage(blocked ? t("voice.tapToPlay") : (error?.message || t("voice.unavailable")));
      if (blocked && !manual) autoPlayPendingRef.current = true;
      scheduleHide(blocked && !manual ? 30000 : 7000);
    } finally {
      requestRef.current = false;
      if (requestControllerRef.current === controller) requestControllerRef.current = null;
    }
  }, [enabled, hideNow, language, muted, releaseAudio, scheduleHide, t, user]);

  useEffect(() => {
    const resumeAfterGesture = (event) => {
      if (autoPlayPendingRef.current && enabled && !muted) {
        autoPlayPendingRef.current = false;
        window.clearTimeout(hideTimerRef.current);
        diagnostic("retrying greeting after browser user activation");
        playGreeting(true);
        return;
      }
      if (visible && !popupRef.current?.contains(event.target)) hideNow();
    };
    document.addEventListener("pointerdown", resumeAfterGesture, true);
    document.addEventListener("keydown", resumeAfterGesture, true);
    return () => {
      document.removeEventListener("pointerdown", resumeAfterGesture, true);
      document.removeEventListener("keydown", resumeAfterGesture, true);
    };
  }, [enabled, hideNow, muted, playGreeting, visible]);

  useEffect(() => {
    if (status !== "authenticated" || !user) return;
    const sessionKey = sessionStorage.getItem("userSessionToken") || sessionStorage.getItem("adminSessionToken") || user.email || "guest";
    if (sessionStorage.getItem("voiceGreetingAttempted") === sessionKey || sessionStorage.getItem("voiceGreetingPlayed") === sessionKey) return;
    setVisible(true);
    setMessage("");
    diagnostic("authenticated user session detected", { accountType: user.type || "user" });
    diagnostic("greeting notification displayed", { language });
    const timer = window.setTimeout(() => {
      if (sessionStorage.getItem("voiceGreetingAttempted") === sessionKey) return;
      sessionStorage.setItem("voiceGreetingAttempted", sessionKey);
      diagnostic("greeting trigger accepted", { language });
      if (enabled && !muted) playGreeting(false);
      else scheduleHide();
    }, 500);
    return () => window.clearTimeout(timer);
  }, [status, user, enabled, muted, language, playGreeting, scheduleHide]);

  useEffect(() => {
    if ((muted || !enabled) && audioRef.current) {
      audioRef.current.pause();
      setPlaying(false);
    }
  }, [muted, enabled]);
  useEffect(() => () => {
    window.clearTimeout(hideTimerRef.current);
    audioRef.current?.pause();
    window.speechSynthesis?.cancel();
    releaseAudio();
  }, [releaseAudio]);

  if (!user || status !== "authenticated" || !visible) return null;
  const setPreference = (key, value, setter) => { localStorage.setItem(key, String(value)); setter(value); };
  return <aside ref={popupRef} className="fixed bottom-24 right-4 z-40 w-[min(22rem,calc(100vw-2rem))] rounded-2xl border border-[#b99b5b]/45 bg-[#171611]/95 p-4 text-sm text-[#f8f4e9] shadow-[0_18px_55px_rgba(0,0,0,0.32)] backdrop-blur-xl sm:bottom-28" aria-live="polite">
    <div className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#c9ad6b]">
      <span className="h-px w-5 bg-[#c9ad6b]" aria-hidden="true" />
      Shree SS Real Estate
    </div>
    <p className="font-medium leading-relaxed">{greeting}</p>
    <div className="mt-2 flex items-center gap-2 text-xs text-[#d0c8b5]" aria-live="polite">
      <FaVolumeUp aria-hidden="true" className={playing ? "animate-pulse text-[#e6cf91]" : "text-[#c9ad6b]"} />
      {playing && <span aria-hidden="true" className="h-2 w-2 animate-pulse rounded-full bg-[#e6cf91]" />}
      {message ? <span>{message}</span> : playing ? <span>{t("voice.playing")}</span> : null}
    </div>
    <div className="mt-3 flex flex-wrap gap-2">
      <button type="button" className="rounded-lg bg-[#c9ad6b] px-3 py-2 font-medium text-[#171611] transition hover:bg-[#dac486] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6cf91]" onClick={() => playGreeting(true)}>{t("voice.play")}</button>
      <button type="button" className="rounded-lg border border-white/20 px-3 py-2 text-[#f8f4e9] transition hover:border-[#c9ad6b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6cf91]" onClick={() => setPreference("voiceGreetingMuted", !muted, setMuted)}>{muted ? t("voice.unmute") : t("voice.mute")}</button>
      <button type="button" className="rounded-lg border border-white/20 px-3 py-2 text-[#f8f4e9] transition hover:border-[#c9ad6b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6cf91]" onClick={() => setPreference("voiceGreetingEnabled", !enabled, setEnabled)}>{enabled ? t("voice.disable") : t("voice.enable")}</button>
    </div>
  </aside>;
}
