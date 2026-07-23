import { api, Page } from "@/lib/api";
import type { SuccessStory } from "@/lib/types";
import ContentCard from "@/components/ContentCard";

export default async function SuccessStoriesPage() {
  const stories = await api.get<Page<SuccessStory>>("/api/success-stories?size=24");

  return (
    <div className="container-hfi py-16">
      <p className="text-hfi-orange-500 font-semibold text-sm uppercase tracking-wide mb-2">Impact</p>
      <h1 className="font-display text-4xl font-semibold text-hfi-green-700 mb-4">Stories from our community</h1>
      <p className="text-gray-600 max-w-2xl mb-10">
        Real stories from beneficiaries, volunteers, and partners — shared with their consent.
      </p>

      {stories.content.length === 0 ? (
        <p className="text-gray-500">Stories are coming soon.</p>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {stories.content.map((s) => (
            <ContentCard key={s.id} href={`/success-stories/${s.slug}`} title={s.title} description={s.narrative} imageUrl={s.photoUrl} eyebrow={s.programArea} />
          ))}
        </div>
      )}
    </div>
  );
}
