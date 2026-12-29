"use client";

import { useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useSelector } from "react-redux";
import { axiosApiInstance, notify } from "@/helper/helper";

export default function EmailForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const agentId = searchParams.get("agentId") || "";
  const agentEmail = searchParams.get("agentEmail") || "sainisss1244@gmail.com";
  const user = useSelector((state) => state.user.user);
  const status = useSelector((state) => state.user.status);
  const messageRef = useRef(null);
  const submissionIdRef = useRef(`${Date.now()}_${Math.random().toString(36).slice(2)}`);

  const goToLogin = () => {
    notify("Please log in with your Client account to send a message.", 1);
    const returnTo = `/contect-dropdown/EmailForm?${searchParams.toString()}`;
    router.push(`/auth?redirect=${encodeURIComponent(returnTo)}`);
  };
  const sendMessage = async (e) => {
    e.preventDefault();

    const sessionToken = sessionStorage.getItem("userSessionToken");
    if (!user?.email || user.type !== "Client" || !sessionToken) {

      goToLogin();
      return;

    }

    try {
      const response = await axiosApiInstance.post("/user/send-email", {
        message: messageRef.current.value,
        agentId,
        submissionId: submissionIdRef.current,
      }, {
        headers: { Authorization: `Bearer ${sessionToken}` },
      });
      notify(response.data.notificationMessage || response.data.message || "Message sent successfully.", 0);
      messageRef.current.value = "";
      submissionIdRef.current = `${Date.now()}_${Math.random().toString(36).slice(2)}`;
    } catch (error) {
      if (error.response?.status === 401 || error.response?.status === 403) {
        goToLogin();
        return;
      }
      notify(error.response?.data?.message || "Unable to send your message. Please try again.", 1);
    }
  };

  if (status === "loading") {
    return <div className="py-16 text-center text-gray-600">Loading...</div>;
  }

  if (!user?.email || user.type !== "Client") {
    return (
      <div className="mx-auto my-16 max-w-lg rounded-3xl bg-[#fcfbf8] p-8 text-center shadow-xl">
        <h2 className="text-2xl font-bold">Login required</h2>
        <p className="mt-3 text-gray-600">Please log in with your client account to contact us.</p>
        <button
          type="button"

          onClick={goToLogin}

          className="mt-6 rounded-2xl bg-[#24231e] px-6 py-3 font-semibold text-white"
        >
          Login to continue
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-lg mx-auto bg-[#fcfbf8] p-8 rounded-3xl shadow-2xl border border-[#e5e0d5]">
      <h2 className="text-3xl font-bold text-center mb-6">Contact Shree S S Real Estate</h2>
      <form onSubmit={sendMessage} className="flex flex-col gap-5">
        <div>
          <label className="block mb-2 font-medium text-gray-700">Your Name</label>
          <input type="text" value={user.name || ""} readOnly className="w-full p-4 rounded-2xl border border-gray-300 bg-gray-100" />
        </div>
        <div>
          <label className="block mb-2 font-medium text-gray-700">Your Email</label>
          <input type="email" value={user.email} readOnly className="w-full p-4 rounded-2xl border border-gray-300 bg-gray-100" />
        </div>
        <div>
          <label className="block mb-2 font-medium text-gray-700">Contact Email</label>
          <input type="email" value={agentEmail} readOnly className="w-full p-4 rounded-2xl border border-gray-300 bg-gray-100" />
        </div>
        <div>
          <label className="block mb-2 font-medium text-gray-700">Message</label>
          <textarea ref={messageRef} required rows={5} placeholder="Write your message..." className="w-full p-4 rounded-2xl border border-gray-300 outline-none focus:ring-2 focus:ring-black resize-none" />
        </div>
        <button type="submit" className="w-full py-4 rounded-2xl bg-[#24231e] text-white font-semibold hover:scale-105 transition-all duration-300">
          Send Message
        </button>
      </form>
    </div>
  );
}
