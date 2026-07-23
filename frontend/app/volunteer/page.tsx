"use client";

import { useState } from "react";
import { api } from "@/lib/api";

const INTEREST_AREAS = ["Community Outreach", "Content Creation", "Event Support", "Mentorship", "Health Education", "Fundraising"];

export default function VolunteerPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [availability, setAvailability] = useState("");
  const [skills, setSkills] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  function toggleInterest(area: string) {
    setInterests((prev) => (prev.includes(area) ? prev.filter((a) => a !== area) : [...prev, area]));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      await api.post("/api/volunteer/apply", {
        fullName,
        email,
        phone,
        areasOfInterest: interests.join(", "),
        availability,
        skills,
      });
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="container-hfi py-16 max-w-2xl">
      <p className="text-hfi-orange-500 font-semibold text-sm uppercase tracking-wide mb-2">Get Involved</p>
      <h1 className="font-display text-4xl font-semibold text-hfi-green-700 mb-4">Volunteer with us</h1>
      <p className="text-gray-600 mb-10">
        Join a growing community of volunteers delivering health education across The Gambia. Tell us how you&apos;d
        like to get involved and we&apos;ll follow up with next steps.
      </p>

      {status === "done" ? (
        <div className="card-hfi p-8 text-center">
          <p className="font-display text-xl font-semibold text-hfi-green-700 mb-2">Application received!</p>
          <p className="text-gray-600 text-sm">Our volunteer coordinator will reach out within a few business days.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="card-hfi p-6 space-y-5">
          <div className="grid sm:grid-cols-2 gap-4">
            <input required placeholder="Full name" value={fullName} onChange={(e) => setFullName(e.target.value)}
              className="rounded-lg border border-gray-300 p-3 focus-ring" />
            <input required type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}
              className="rounded-lg border border-gray-300 p-3 focus-ring" />
          </div>
          <input placeholder="Phone (optional)" value={phone} onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-lg border border-gray-300 p-3 focus-ring" />

          <div>
            <p className="text-sm font-medium text-hfi-green-700 mb-2">Areas of interest</p>
            <div className="flex flex-wrap gap-2">
              {INTEREST_AREAS.map((area) => (
                <button
                  type="button"
                  key={area}
                  onClick={() => toggleInterest(area)}
                  className={`text-sm rounded-full px-4 py-2 border transition-colors ${
                    interests.includes(area)
                      ? "bg-hfi-green-500 text-white border-hfi-green-500"
                      : "border-gray-300 text-gray-600 hover:border-hfi-green-300"
                  }`}
                >
                  {area}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-hfi-green-700 block mb-1">Availability</label>
            <input placeholder="e.g. Weekends, 5 hrs/week" value={availability} onChange={(e) => setAvailability(e.target.value)}
              className="w-full rounded-lg border border-gray-300 p-3 focus-ring" />
          </div>

          <div>
            <label className="text-sm font-medium text-hfi-green-700 block mb-1">Relevant skills or experience</label>
            <textarea rows={4} value={skills} onChange={(e) => setSkills(e.target.value)}
              className="w-full rounded-lg border border-gray-300 p-3 focus-ring" />
          </div>

          <button type="submit" disabled={status === "loading"} className="btn-primary w-full">
            {status === "loading" ? "Submitting…" : "Submit application"}
          </button>
          {status === "error" && <p className="text-hfi-orange-500 text-sm">Something went wrong — please try again.</p>}
        </form>
      )}
    </div>
  );
}
