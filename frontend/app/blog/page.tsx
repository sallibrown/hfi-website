import { api, Page } from "@/lib/api";
import type { BlogPost } from "@/lib/types";
import ContentCard from "@/components/ContentCard";

export default async function BlogPage() {
  const posts = await api.get<Page<BlogPost>>("/api/blog?size=20");

  return (
    <div className="container-hfi py-16">
      <p className="text-hfi-green-600 font-semibold text-sm uppercase tracking-wide mb-2">Blog</p>
      <h1 className="font-display text-4xl font-semibold text-hfi-green-700 mb-10">News, tips &amp; updates</h1>

      {posts.content.length === 0 ? (
        <p className="text-gray-500">New posts are coming soon.</p>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {posts.content.map((p) => (
            <ContentCard key={p.id} href={`/blog/${p.slug}`} title={p.title} description={p.summary} imageUrl={p.coverImageUrl} eyebrow={p.category} />
          ))}
        </div>
      )}
    </div>
  );
}
