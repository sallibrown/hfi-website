"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import type { DonationProject } from "@/lib/types";

const PRESET_AMOUNTS = [250, 500, 1000, 2500];

export default function DonatePage() {
  const [projects, setProjects] = useState<DonationProject[]>([]);
  const [projectId, setProjectId] = useState<number | "">("");
  const [amount, setAmount] = useState<number>(500);
  const [customAmount, setCustomAmount] = useState("");
  const [currency, setCurrency] = useState("GMD");
  const [frequency, setFrequency] = useState<"ONE_TIME" | "MONTHLY" | "ANNUAL">("ONE_TIME");
  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");

  useEffect(() => {
    api.get<DonationProject[]>("/api/donations/projects").then(setProjects).catch(() => setProjects([]));
  }, []);

  const finalAmount = customAmount ? Number(customAmount) : amount;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await api.post<{ paymentLink: string }>("/api/donations/initiate", {
        donorName: donorName || undefined,
        donorEmail,
        amount: finalAmount,
        currency,
        frequency,
        projectId: projectId || undefined,
      });
      window.location.href = res.paymentLink;
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="container-hfi py-16 max-w-xl">
      <p className="text-hfi-orange-500 font-semibold text-sm uppercase tracking-wide mb-2">Support Our Work</p>
      <h1 className="font-display text-4xl font-semibold text-hfi-green-700 mb-4">Make a donation</h1>
      <p className="text-gray-600 mb-10">
        Donations are processed securely by Flutterwave and support cards and mobile money. You&apos;ll be redirected
        to a secure checkout page to complete your gift.
      </p>

      <form onSubmit={handleSubmit} className="card-hfi p-6 space-y-6">
        <div>
          <p className="text-sm font-medium text-hfi-green-700 mb-2">Amount</p>
          <div className="grid grid-cols-4 gap-2 mb-3">
            {PRESET_AMOUNTS.map((a) => (
              <button
                type="button"
                key={a}
                onClick={() => { setAmount(a); setCustomAmount(""); }}
                className={`rounded-lg py-2 text-sm font-medium border transition-colors ${
                  !customAmount && amount === a ? "bg-hfi-green-500 text-white border-hfi-green-500" : "border-gray-300 text-gray-600"
                }`}
              >
                {a}
              </button>
            ))}
          </div>
          <input
            type="number" min="1" placeholder="Custom amount"
            value={customAmount}
            onChange={(e) => setCustomAmount(e.target.value)}
            className="w-full rounded-lg border border-gray-300 p-3 focus-ring"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-hfi-green-700 block mb-1">Currency</label>
            <select value={currency} onChange={(e) => setCurrency(e.target.value)} className="w-full rounded-lg border border-gray-300 p-3 focus-ring">
              <option value="GMD">GMD</option>
              <option value="USD">USD</option>
              <option value="GBP">GBP</option>
              <option value="EUR">EUR</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-hfi-green-700 block mb-1">Frequency</label>
            <select value={frequency} onChange={(e) => setFrequency(e.target.value as any)} className="w-full rounded-lg border border-gray-300 p-3 focus-ring">
              <option value="ONE_TIME">One-time</option>
              <option value="MONTHLY">Monthly</option>
              <option value="ANNUAL">Annual</option>
            </select>
          </div>
        </div>

        {projects.length > 0 && (
          <div>
            <label className="text-sm font-medium text-hfi-green-700 block mb-1">Direct my gift to (optional)</label>
            <select value={projectId} onChange={(e) => setProjectId(e.target.value ? Number(e.target.value) : "")} className="w-full rounded-lg border border-gray-300 p-3 focus-ring">
              <option value="">General Fund</option>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>
        )}

        <div className="grid sm:grid-cols-2 gap-4">
          <input placeholder="Full name (optional)" value={donorName} onChange={(e) => setDonorName(e.target.value)}
            className="rounded-lg border border-gray-300 p-3 focus-ring" />
          <input required type="email" placeholder="Email" value={donorEmail} onChange={(e) => setDonorEmail(e.target.value)}
            className="rounded-lg border border-gray-300 p-3 focus-ring" />
        </div>

        <button type="submit" disabled={status === "loading" || !finalAmount} className="btn-accent w-full">
          {status === "loading" ? "Redirecting to checkout…" : `Donate ${currency} ${finalAmount || ""}`}
        </button>
        {status === "error" && <p className="text-hfi-orange-500 text-sm">Something went wrong — please try again.</p>}

        <p className="text-xs text-gray-400 text-center">
          Interested in corporate sponsorship instead? <a href="/partnerships" className="underline">Visit our partnerships page</a>.
        </p>
      </form>
    </div>
  );
}
