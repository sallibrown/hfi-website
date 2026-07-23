"use client";

import { useState } from "react";
import { api } from "@/lib/api";

export default function AskHfiPage() {
  const [question, setQuestion] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [consentToPublish, setConsentToPublish] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      await api.post("/api/ask-hfi/submit", { question, contactEmail: contactEmail || undefined, consentToPublish });
      setStatus("done");
      setQuestion("");
      setContactEmail("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="container-hfi py-16 max-w-2xl">
      <p className="text-hfi-orange-500 font-semibold text-sm uppercase tracking-wide mb-2">Ask HFI</p>
      <h1 className="font-display text-4xl font-semibold text-hfi-green-700 mb-4">Ask us anything about your health</h1>
      <p className="text-gray-600 mb-10">
        Your question is completely anonymous. Our health team reviews every submission and responds directly if you
        leave an email, or you may see your (never identified) question answered in our public archive.
      </p>

      {status === "done" ? (
        <div className="card-hfi p-8 text-center">
          <p className="font-display text-xl font-semibold text-hfi-green-700 mb-2">Thank you for reaching out.</p>
          <p className="text-gray-600 text-sm">Our team will review your question. If you left an email, we&apos;ll follow up there.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="card-hfi p-6 space-y-4">
          <div>
            <label className="text-sm font-medium text-hfi-green-700 block mb-1">Your question</label>
            <textarea
              required
              rows={5}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="w-full rounded-lg border border-gray-300 p-3 focus-ring"
              placeholder="Ask about anything — mental health, nutrition, reproductive health, and more."
            />
          </div>
          <div>
            <label className="text-sm font-medium text-hfi-green-700 block mb-1">Email (optional — for a direct reply)</label>
            <input
              type="email"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              className="w-full rounded-lg border border-gray-300 p-3 focus-ring"
              placeholder="you@example.com"
            />
          </div>
          <label className="flex items-center gap-2 text-sm text-gray-600">
            <input type="checkbox" checked={consentToPublish} onChange={(e) => setConsentToPublish(e.target.checked)} />
            I consent to my anonymized question and answer being published in the public archive
          </label>
          <button type="submit" disabled={status === "loading"} className="btn-primary w-full">
            {status === "loading" ? "Submitting…" : "Submit question"}
          </button>
          {status === "error" && <p className="text-hfi-orange-500 text-sm">Something went wrong — please try again.</p>}
        </form>
      )}
    </div>
  );
}
