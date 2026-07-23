import Link from "next/link";
import { api, Page } from "@/lib/api";
import type { HfiEvent } from "@/lib/types";
import ContentCard from "@/components/ContentCard";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" });
}

export default async function EventsPage({ searchParams }: { searchParams: { when?: string } }) {
  const when = searchParams.when === "past" ? "past" : "upcoming";
  const events = await api.get<Page<HfiEvent>>(`/api/events?when=${when}&size=24`);

  return (
    <div className="container-hfi py-16">
      <p className="text-hfi-blue-500 font-semibold text-sm uppercase tracking-wide mb-2">Get Involved</p>
      <h1 className="font-display text-4xl font-semibold text-hfi-green-700 mb-6">Events &amp; outreach</h1>

      <div className="flex gap-2 mb-10">
        <Link href="/events?when=upcoming" className={when === "upcoming" ? "btn-primary" : "btn-outline"}>Upcoming</Link>
        <Link href="/events?when=past" className={when === "past" ? "btn-primary" : "btn-outline"}>Past</Link>
      </div>

      {events.content.length === 0 ? (
        <p className="text-gray-500">No {when} events right now — check back soon.</p>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {events.content.map((e) => (
            <ContentCard
              key={e.id}
              href={`/events/${e.slug}`}
              title={e.title}
              description={`${formatDate(e.startDatetime)} · ${e.online ? "Online" : e.venueOrLink || "In person"}`}
              imageUrl={e.coverImageUrl}
              eyebrow={e.eventType}
            />
          ))}
        </div>
      )}
    </div>
  );
}
