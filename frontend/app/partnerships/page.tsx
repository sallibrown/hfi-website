"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import type { Partner } from "@/lib/types";

export default function PartnershipsPage() {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [organizationName, setOrganizationName] = useState("");
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [partnershipModel, setPartnershipModel] = useState("FUNDING");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  useEffect(() => {
    api.get<Partner[]>("/api/partners").then(setPartners).catch(() => setPartners([]));
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      await api.post("/api/partnerships/inquire", { organizationName, contactName, contactEmail, partnershipModel, message });
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="container-hfi py-16">
      <p className="text-hfi-blue-500 font-semibold text-sm uppercase tracking-wide mb-2">Partnerships</p>
      <h1 className="font-display text-4xl font-semibold text-hfi-green-700 mb-4">Partner with Healthy Futures Initiative</h1>
      <p className="text-gray-600 max-w-2xl mb-12">
        We collaborate with NGOs, government agencies, health institutions, and corporations through funding,
        technical, in-kind, research, and advocacy partnerships.
      </p>

      {partners.length > 0 && (
        <div className="mb-14">
          <h2 className="font-display text-xl font-semibold text-hfi-green-700 mb-4">Our current partners</h2>
          <div className="flex flex-wrap gap-4">
            {partners.map((p) => (
              <div key={p.id} className="card-hfi px-5 py-3 text-hfi-green-700 font-medium">{p.name}</div>
            ))}
          </div>
        </div>
      )}

      <div className="max-w-xl">
        <h2 className="font-display text-xl font-semibold text-hfi-green-700 mb-4">Start a conversation</h2>
        {status === "done" ? (
          <div className="card-hfi p-8 text-center">
            <p className="font-display font-semibold text-hfi-green-700 mb-2">Thank you for your interest!</p>
            <p className="text-gray-600 text-sm">Our partnerships team will be in touch shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="card-hfi p-6 space-y-4">
            <input required placeholder="Organization name" value={organizationName} onChange={(e) => setOrganizationName(e.target.value)}
              className="w-full rounded-lg border border-gray-300 p-3 focus-ring" />
            <div className="grid sm:grid-cols-2 gap-4">
              <input required placeholder="Contact name" value={contactName} onChange={(e) => setContactName(e.target.value)}
                className="rounded-lg border border-gray-300 p-3 focus-ring" />
              <input required type="email" placeholder="Contact email" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)}
                className="rounded-lg border border-gray-300 p-3 focus-ring" />
            </div>
            <select value={partnershipModel} onChange={(e) => setPartnershipModel(e.target.value)} className="w-full rounded-lg border border-gray-300 p-3 focus-ring">
              <option value="FUNDING">Funding partnership</option>
              <option value="TECHNICAL">Technical partnership</option>
              <option value="IN_KIND">In-kind partnership</option>
              <option value="RESEARCH">Research partnership</option>
              <option value="ADVOCACY">Advocacy partnership</option>
            </select>
            <textarea rows={4} placeholder="Tell us more" value={message} onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-lg border border-gray-300 p-3 focus-ring" />
            <button type="submit" disabled={status === "loading"} className="btn-primary w-full">
              {status === "loading" ? "Sending…" : "Send inquiry"}
            </button>
            {status === "error" && <p className="text-hfi-orange-500 text-sm">Something went wrong — please try again.</p>}
          </form>
        )}
      </div>
    </div>
  );
}
