import Image from "next/image";
import { api } from "@/lib/api";
import type { SuccessStory } from "@/lib/types";
import { notFound } from "next/navigation";

export default async function SuccessStoryDetailPage({ params }: { params: { slug: string } }) {
  let story: SuccessStory;
  try {
    story = await api.get<SuccessStory>(`/api/success-stories/${params.slug}`);
  } catch {
    notFound();
  }

  return (
    <article className="container-hfi py-16 max-w-2xl">
      {story!.programArea && <p className="text-hfi-orange-500 font-semibold text-sm uppercase tracking-wide mb-2">{story!.programArea}</p>}
      <h1 className="font-display text-4xl font-semibold text-hfi-green-700 mb-6">{story!.title}</h1>

      {story!.photoUrl && (
        <div className="relative w-full h-80 rounded-xl2 overflow-hidden mb-8 bg-hfi-green-100">
          <Image src={story!.photoUrl} alt="" fill className="object-cover" />
        </div>
      )}

      {story!.videoUrl && (
        <div className="aspect-video rounded-xl2 overflow-hidden mb-8 bg-black">
          <iframe src={story!.videoUrl} className="w-full h-full" allowFullScreen title={story!.title} />
        </div>
      )}

      <p className="text-gray-700 whitespace-pre-line leading-relaxed">{story!.narrative}</p>
    </article>
  );
}
