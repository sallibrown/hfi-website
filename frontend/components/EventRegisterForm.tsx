"use client";

import { useState } from "react";
import { api } from "@/lib/api";

export default function EventRegisterForm({ slug }: { slug: string }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "confirmed" | "waitlisted" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await api.post<{ status: string }>(`/api/events/${slug}/register`, { fullName, email, phone });
      setStatus(res.status === "WAITLISTED" ? "waitlisted" : "confirmed");
    } catch (err) {
      setStatus("error");
    }
  }

  if (status === "confirmed" || status === "waitlisted") {
    return (
      <div className="card-hfi p-6 bg-hfi-green-50 border-hfi-green-100">
        <p className="font-display font-semibold text-hfi-green-700">
          {status === "confirmed" ? "You're registered!" : "You're on the waitlist"}
        </p>
        <p className="text-sm text-gray-600 mt-1">
          {status === "confirmed"
            ? "A confirmation has been sent to your email."
            : "This event is at capacity — we'll notify you if a spot opens up."}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card-hfi p-6 space-y-4 max-w-md">
      <p className="font-display font-semibold text-hfi-green-700">Register for this event</p>
      <input required placeholder="Full name" value={fullName} onChange={(e) => setFullName(e.target.value)}
        className="w-full rounded-lg border border-gray-300 p-3 focus-ring" />
      <input required type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}
        className="w-full rounded-lg border border-gray-300 p-3 focus-ring" />
      <input placeholder="Phone (optional)" value={phone} onChange={(e) => setPhone(e.target.value)}
        className="w-full rounded-lg border border-gray-300 p-3 focus-ring" />
      <button type="submit" disabled={status === "loading"} className="btn-primary w-full">
        {status === "loading" ? "Registering…" : "Register"}
      </button>
      {status === "error" && <p className="text-hfi-orange-500 text-sm">Something went wrong — please try again.</p>}
    </form>
  );
}
