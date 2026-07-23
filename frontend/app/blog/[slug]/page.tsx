import Image from "next/image";
import { api } from "@/lib/api";
import type { BlogPost } from "@/lib/types";
import { notFound } from "next/navigation";
import BlogComments from "@/components/BlogComments";

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  let post: BlogPost;
  try {
    post = await api.get<BlogPost>(`/api/blog/${params.slug}`);
  } catch {
    notFound();
  }

  return (
    <article className="container-hfi py-16 max-w-3xl">
      {post!.category && <p className="text-hfi-green-600 font-semibold text-sm uppercase tracking-wide mb-2">{post!.category}</p>}
      <h1 className="font-display text-4xl font-semibold text-hfi-green-700 mb-3">{post!.title}</h1>
      {post!.readTimeMinutes && <p className="text-sm text-gray-500 mb-8">{post!.readTimeMinutes} min read</p>}

      {post!.coverImageUrl && (
        <div className="relative w-full h-80 rounded-xl2 overflow-hidden mb-10 bg-hfi-green-100">
          <Image src={post!.coverImageUrl} alt="" fill className="object-cover" />
        </div>
      )}

      <div className="prose max-w-none text-gray-700 whitespace-pre-line leading-relaxed">{post!.body}</div>

      {post!.tags && post!.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-8">
          {post!.tags.map((tag) => (
            <span key={tag} className="text-xs bg-hfi-green-50 text-hfi-green-700 rounded-full px-3 py-1">{tag}</span>
          ))}
        </div>
      )}

      <BlogComments slug={params.slug} />
    </article>
  );
}
