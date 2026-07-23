"use client";

import { useState } from "react";
import { api } from "@/lib/api";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      await api.post("/api/newsletter/subscribe", { email });
      setStatus("done");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return <p className="text-white font-medium">You&apos;re subscribed — thank you!</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-sm gap-2">
      <input
        type="email"
        required
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="flex-1 rounded-full px-4 py-2.5 text-hfi-green-700 focus-ring"
      />
      <button type="submit" disabled={status === "loading"} className="btn-accent whitespace-nowrap">
        {status === "loading" ? "Sending…" : "Subscribe"}
      </button>
      {status === "error" && <p className="text-hfi-orange-400 text-xs mt-1">Something went wrong. Try again.</p>}
    </form>
  );
}
