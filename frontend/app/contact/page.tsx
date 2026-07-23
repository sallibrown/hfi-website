"use client";

import { useState } from "react";
import { api } from "@/lib/api";

export default function ContactPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [subjectCategory, setSubjectCategory] = useState("GENERAL");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      await api.post("/api/contact", { fullName, email, subjectCategory, message });
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="container-hfi py-16 max-w-xl">
      <p className="text-hfi-blue-500 font-semibold text-sm uppercase tracking-wide mb-2">Contact</p>
      <h1 className="font-display text-4xl font-semibold text-hfi-green-700 mb-4">Get in touch</h1>
      <p className="text-gray-600 mb-10">
        Have a question, media inquiry, or want to collaborate? Send us a message and we&apos;ll route it to the
        right team.
      </p>

      {status === "done" ? (
        <div className="card-hfi p-8 text-center">
          <p className="font-display font-semibold text-hfi-green-700 mb-2">Message sent!</p>
          <p className="text-gray-600 text-sm">We typically respond within 2–3 business days.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="card-hfi p-6 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <input required placeholder="Full name" value={fullName} onChange={(e) => setFullName(e.target.value)}
              className="rounded-lg border border-gray-300 p-3 focus-ring" />
            <input required type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}
              className="rounded-lg border border-gray-300 p-3 focus-ring" />
          </div>
          <select value={subjectCategory} onChange={(e) => setSubjectCategory(e.target.value)} className="w-full rounded-lg border border-gray-300 p-3 focus-ring">
            <option value="GENERAL">General inquiry</option>
            <option value="PARTNERSHIP">Partnership</option>
            <option value="MEDIA">Media</option>
            <option value="VOLUNTEER">Volunteering</option>
            <option value="DONOR">Donor relations</option>
          </select>
          <textarea required rows={5} placeholder="Your message" value={message} onChange={(e) => setMessage(e.target.value)}
            className="w-full rounded-lg border border-gray-300 p-3 focus-ring" />
          <button type="submit" disabled={status === "loading"} className="btn-primary w-full">
            {status === "loading" ? "Sending…" : "Send message"}
          </button>
          {status === "error" && <p className="text-hfi-orange-500 text-sm">Something went wrong — please try again.</p>}
        </form>
      )}
    </div>
  );
}
