import Link from "next/link";
import { api, Page } from "@/lib/api";
import type { HealthTopic, Article, MythFact } from "@/lib/types";
import ContentCard from "@/components/ContentCard";
import MythVsFact from "@/components/MythVsFact";
import { notFound } from "next/navigation";

export default async function TopicPage({ params }: { params: { slug: string } }) {
  let topic: HealthTopic;
  try {
    topic = await api.get<HealthTopic>(`/api/health-topics/${params.slug}`);
  } catch {
    notFound();
  }

  const [articles, mythFacts] = await Promise.all([
    api.get<Page<Article>>(`/api/articles?topicSlug=${params.slug}&size=20`),
    api.get<MythFact[]>(`/api/health-topics/${params.slug}/myth-vs-fact`).catch(() => []),
  ]);

  return (
    <div className="container-hfi py-16">
      <Link href="/health-hub" className="text-sm text-hfi-green-600 hover:underline">&larr; All topics</Link>
      <h1 className="font-display text-4xl font-semibold text-hfi-green-700 mt-3 mb-3">{topic!.name}</h1>
      {topic!.description && <p className="text-gray-600 max-w-2xl mb-10">{topic!.description}</p>}

      <h2 className="font-display text-xl font-semibold text-hfi-green-700 mb-4">Articles &amp; resources</h2>
      {articles.content.length === 0 ? (
        <p className="text-gray-500 mb-12">Content for this topic is coming soon.</p>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 mb-12">
          {articles.content.map((a) => (
            <ContentCard key={a.id} href={`/health-hub/article/${a.slug}`} title={a.title} description={a.summary} imageUrl={a.coverImageUrl} />
          ))}
        </div>
      )}

      {mythFacts.length > 0 && (
        <>
          <h2 className="font-display text-xl font-semibold text-hfi-green-700 mb-4">Myth or Fact?</h2>
          <MythVsFact items={mythFacts} />
        </>
      )}
    </div>
  );
}
