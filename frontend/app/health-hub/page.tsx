import Link from "next/link";
import { api } from "@/lib/api";
import type { HealthTopic } from "@/lib/types";

export const metadata = { title: "Health Learning Hub — Healthy Futures Initiative" };

export default async function HealthHubPage() {
  const topics = await api.get<HealthTopic[]>("/api/health-topics");

  return (
    <div className="container-hfi py-16">
      <p className="text-hfi-orange-500 font-semibold text-sm uppercase tracking-wide mb-2">Health Learning Hub</p>
      <h1 className="font-display text-4xl font-semibold text-hfi-green-700 mb-4">Evidence-based health education, by topic</h1>
      <p className="text-gray-600 max-w-2xl mb-10">
        Every topic includes articles, videos, downloadable resources, an FAQ section, and a Myth vs. Fact module —
        written in plain language and reviewed by our health team.
      </p>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
        {topics.map((t) => (
          <Link key={t.id} href={`/health-hub/${t.slug}`} className="card-hfi p-6 hover:border-hfi-green-300 transition-colors focus-ring">
            <h2 className="font-display font-semibold text-lg text-hfi-green-700 mb-2">{t.name}</h2>
            {t.description && <p className="text-sm text-gray-600 line-clamp-3">{t.description}</p>}
          </Link>
        ))}
      </div>
    </div>
  );
}
