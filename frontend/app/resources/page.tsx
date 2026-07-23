import { api, Page } from "@/lib/api";
import type { HfiResource } from "@/lib/types";
import ResourceCard from "@/components/ResourceCard";

const CATEGORIES = ["HEALTH_GUIDE", "RESEARCH_REPORT", "TRAINING_MANUAL", "POSTER", "POLICY_DOCUMENT", "ADVOCACY"];

export default async function ResourcesPage({ searchParams }: { searchParams: { category?: string } }) {
  const category = searchParams.category;
  const resources = await api.get<Page<HfiResource>>(
    `/api/resources?size=30${category ? `&category=${category}` : ""}`
  );

  return (
    <div className="container-hfi py-16">
      <p className="text-hfi-blue-500 font-semibold text-sm uppercase tracking-wide mb-2">Resource Library</p>
      <h1 className="font-display text-4xl font-semibold text-hfi-green-700 mb-6">Guides, reports &amp; training materials</h1>

      <div className="flex flex-wrap gap-2 mb-10">
        <a href="/resources" className={`text-sm rounded-full px-4 py-2 border ${!category ? "bg-hfi-green-500 text-white border-hfi-green-500" : "border-gray-300 text-gray-600"}`}>All</a>
        {CATEGORIES.map((c) => (
          <a key={c} href={`/resources?category=${c}`} className={`text-sm rounded-full px-4 py-2 border ${category === c ? "bg-hfi-green-500 text-white border-hfi-green-500" : "border-gray-300 text-gray-600"}`}>
            {c.replace(/_/g, " ")}
          </a>
        ))}
      </div>

      {resources.content.length === 0 ? (
        <p className="text-gray-500">No resources in this category yet.</p>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
          {resources.content.map((r) => (
            <ResourceCard key={r.id} resource={r} />
          ))}
        </div>
      )}
    </div>
  );
}
