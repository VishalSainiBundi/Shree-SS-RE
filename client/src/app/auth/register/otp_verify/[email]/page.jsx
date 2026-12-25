"use client";

import { useEffect, useRef, useState } from "react";
import { Mail, ShieldCheck } from "lucide-react";
import { useParams } from "next/navigation";
import { axiosApiInstance, notify } from "@/helper/helper"
import { useRouter } from "next/navigation";

export default function VerifyOTP() {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timeLeft, setTimeLeft] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const [loading, setLoading] = useState(false);

  const inputs = useRef([]);

  const emaildata = useParams();
  const router = useRouter();
  const email = emaildata?.email
  ? decodeURIComponent(emaildata.email)
  : "";;



  useEffect(() => {
    inputs.current[0]?.focus();
  }, []);

  // Countdown Timer
  useEffect(() => {
    if (timeLeft === 0) {
      setCanResend(true);
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft]);

  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const updated = [...otp];
    updated[index] = value;
    setOtp(updated);

    if (value && index < otp.length - 1) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      if (otp[index]) {
        const updated = [...otp];
        updated[index] = "";
        setOtp(updated);
      } else if (index > 0) {
        inputs.current[index - 1]?.focus();
      }
    }
  };

  const handleVerify = async () => {
  const verifyCode = otp.join("");

  if (verifyCode.length !== 6) {
    return notify("Please enter the complete 6-digit OTP.",1);
  }

  try {
    setLoading(true);

    const res = await axiosApiInstance.post("/user/verify", {
      
      email,
      verifyCode,
    });
    // console.log(res.data.message)

    // notify(res.data.message);
    notify("Account verified successfuly",0)

    if (res.data.flag === 0) {
      router.push("/auth");
    }
  } catch (err) {
    notify( "OTP verification failed",1);
  } finally {
    setLoading(false);
  }
};

 const handleResend = async () => {
  if (!canResend) return;

  try {
    setLoading(true);

    const res = await axiosApiInstance.post("/user/resend-otp", {
      email,
    });

    // notify(res.data.message);

    notify("Resend otp sucessfully",0);

    setOtp(["", "", "", "", "", ""]);
    setTimeLeft(30);
    setCanResend(false);

    inputs.current[0]?.focus();
  } catch (err) {
    notify(err.response?.data?.message || "Failed to resend OTP",1);
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-sky-50 via-white to-indigo-100 flex items-center justify-center px-4 py-8 sm:py-12">
      {/* Background Blur */}
      <div className="absolute -top-32 -left-32 h-72 w-72 rounded-full bg-sky-300/30 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-violet-300/30 blur-3xl" />

      <div className="relative w-full max-w-lg">
        <div className="rounded-3xl bg-white/80 backdrop-blur-xl border border-white shadow-[0_20px_80px_rgba(0,0,0,.08)] p-5 sm:p-8 md:p-10">
          {/* Company */}
          <div className="text-center mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-sky-600 to-indigo-600 bg-clip-text text-transparent">
              Shree SS Real Estate
            </h1>
          </div>

          {/* Logo */}
          <div className="flex justify-center">
            <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-3xl bg-gradient-to-r from-sky-500 to-indigo-600 flex items-center justify-center shadow-lg">
             <Mail className="text-white" size={34} />
            </div>
          </div>

          {/* Heading */}
          <div className="text-center mt-6">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900">
              Verify your email
            </h2>

            <p className="mt-3 text-sm sm:text-base text-slate-500">
              We've sent a verification code to
            </p>

            <div className="mt-4 inline-flex max-w-full rounded-full bg-slate-100 px-4 py-2">
              <span className="truncate text-sm sm:text-base font-medium text-slate-700">
                {email}
              </span>
            </div>
          </div>

          {/* OTP Inputs */}
          <div className="mt-8 flex justify-center gap-2 sm:gap-3">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputs.current[index] = el)}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(e.target.value, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className="h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16 rounded-xl sm:rounded-2xl border-2 border-slate-200 bg-slate-50 text-center text-lg sm:text-xl md:text-2xl font-bold text-slate-900 outline-none transition-all duration-200 focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-100 focus:scale-105"
              />
            ))}
          </div>

          {/* Verify Button */}
         <button
  onClick={handleVerify}
  disabled={loading}
  className="mt-8 sm:mt-10 h-12 sm:h-14 w-full rounded-2xl bg-gradient-to-r from-sky-600 to-indigo-600 text-white text-base sm:text-lg font-semibold shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl disabled:opacity-60 disabled:cursor-not-allowed"
>
  {loading ? "Verifying..." : "Verify OTP"}
</button>

          {/* Security */}
          <div className="mt-6 flex justify-center items-center gap-2 text-center text-xs sm:text-sm text-slate-500">
            <ShieldCheck
              size={18}
              className="text-emerald-500 flex-shrink-0"
            />
            <span>End-to-end encrypted verification</span>
          </div>

          {/* Resend */}
          <div className="mt-8 text-center">
            {!canResend ? (
              <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2">
                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs sm:text-sm text-slate-600">
                  Resend in <strong>{timeLeft}s</strong>
                </span>
              </div>
            ) : (
              <button
  onClick={handleResend}
  disabled={loading}
  className="cursor-pointer text-sm sm:text-base font-semibold text-sky-600 hover:text-sky-700 transition disabled:opacity-50"
>
  {loading ? "Sending..." : "Resend OTP"}
</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}