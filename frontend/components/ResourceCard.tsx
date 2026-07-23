"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import type { HfiResource } from "@/lib/types";

export default function ResourceCard({ resource }: { resource: HfiResource }) {
  const [email, setEmail] = useState("");
  const [showEmailField, setShowEmailField] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");

  async function download() {
    if (resource.gated && !showEmailField) {
      setShowEmailField(true);
      return;
    }
    setStatus("loading");
    try {
      const fileUrl = await api.post<string>(`/api/resources/${resource.id}/download`, resource.gated ? { email } : {});
      window.open(fileUrl, "_blank");
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="card-hfi p-5 flex flex-col">
      {resource.category && <p className="text-xs font-semibold uppercase tracking-wide text-hfi-blue-500 mb-1">{resource.category.replace(/_/g, " ")}</p>}
      <h3 className="font-display font-semibold text-hfi-green-700 mb-1">{resource.title}</h3>
      {resource.description && <p className="text-sm text-gray-600 mb-4 flex-1">{resource.description}</p>}

      {showEmailField && (
        <input
          type="email"
          required
          placeholder="Your email to unlock this resource"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="rounded-lg border border-gray-300 p-2 text-sm mb-3 focus-ring"
        />
      )}

      <button onClick={download} disabled={status === "loading"} className="btn-outline text-sm w-fit">
        {status === "loading" ? "Preparing…" : resource.gated && !showEmailField ? "Unlock & Download" : "Download"}
        {resource.fileFormat && <span className="text-gray-400 ml-1">({resource.fileFormat})</span>}
      </button>
      {status === "error" && <p className="text-hfi-orange-500 text-xs mt-2">Couldn&apos;t start download — try again.</p>}
    </div>
  );
}
