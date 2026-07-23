import Link from "next/link";
import Image from "next/image";
import { api } from "@/lib/api";
import type { Article } from "@/lib/types";
import { notFound } from "next/navigation";

export default async function ArticlePage({ params }: { params: { articleSlug: string } }) {
  let article: Article;
  try {
    article = await api.get<Article>(`/api/articles/${params.articleSlug}`);
  } catch {
    notFound();
  }

  return (
    <article className="container-hfi py-16 max-w-3xl">
      {article!.topic && (
        <Link href={`/health-hub/${article!.topic.slug}`} className="text-sm text-hfi-green-600 hover:underline">
          &larr; {article!.topic.name}
        </Link>
      )}
      <h1 className="font-display text-4xl font-semibold text-hfi-green-700 mt-3 mb-5">{article!.title}</h1>

      {article!.coverImageUrl && (
        <div className="relative w-full h-72 rounded-xl2 overflow-hidden mb-8 bg-hfi-green-100">
          <Image src={article!.coverImageUrl} alt="" fill className="object-cover" />
        </div>
      )}

      {article!.videoUrl && (
        <div className="aspect-video rounded-xl2 overflow-hidden mb-8 bg-black">
          <iframe src={article!.videoUrl} className="w-full h-full" allowFullScreen title={article!.title} />
        </div>
      )}

      <div className="prose prose-green max-w-none text-gray-700 whitespace-pre-line leading-relaxed">
        {article!.body}
      </div>

      {article!.tags && article!.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-8">
          {article!.tags.map((tag) => (
            <span key={tag} className="text-xs bg-hfi-green-50 text-hfi-green-700 rounded-full px-3 py-1">{tag}</span>
          ))}
        </div>
      )}

      {article!.resources && article!.resources.length > 0 && (
        <div className="mt-10">
          <h2 className="font-display text-xl font-semibold text-hfi-green-700 mb-3">Downloadable resources</h2>
          <ul className="space-y-2">
            {article!.resources.map((r) => (
              <li key={r.id}>
                <a href={r.fileUrl} target="_blank" rel="noreferrer" className="text-hfi-blue-500 hover:underline text-sm">
                  {r.title} {r.fileType && <span className="text-gray-400">({r.fileType})</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {article!.faqs && article!.faqs.length > 0 && (
        <div className="mt-12">
          <h2 className="font-display text-xl font-semibold text-hfi-green-700 mb-4">Frequently asked questions</h2>
          <div className="space-y-3">
            {article!.faqs.map((f) => (
              <details key={f.id} className="card-hfi p-4 group">
                <summary className="font-medium text-hfi-green-700 cursor-pointer focus-ring">{f.question}</summary>
                <p className="text-sm text-gray-600 mt-2">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      )}

      <div className="mt-14 card-hfi p-6 bg-hfi-blue-50 border-hfi-blue-100">
        <p className="font-display font-semibold text-hfi-blue-500 mb-1">Still have a question?</p>
        <p className="text-sm text-gray-600 mb-4">Ask us anonymously and a member of our health team will respond.</p>
        <Link href="/ask-hfi" className="btn-primary">Ask HFI</Link>
      </div>
    </article>
  );
}
