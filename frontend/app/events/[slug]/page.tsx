import { api } from "@/lib/api";
import type { HfiEvent } from "@/lib/types";
import { notFound } from "next/navigation";
import EventRegisterForm from "@/components/EventRegisterForm";

export default async function EventDetailPage({ params }: { params: { slug: string } }) {
  let event: HfiEvent;
  try {
    event = await api.get<HfiEvent>(`/api/events/${params.slug}`);
  } catch {
    notFound();
  }

  const start = new Date(event!.startDatetime);

  return (
    <div className="container-hfi py-16 max-w-3xl">
      {event!.eventType && <p className="text-hfi-blue-500 font-semibold text-sm uppercase tracking-wide mb-2">{event!.eventType.replace(/_/g, " ")}</p>}
      <h1 className="font-display text-4xl font-semibold text-hfi-green-700 mb-4">{event!.title}</h1>

      <div className="flex flex-wrap gap-6 text-sm text-gray-600 mb-8">
        <div>
          <p className="font-semibold text-hfi-green-700">When</p>
          <p>{start.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric", year: "numeric" })} at{" "}
            {start.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}</p>
        </div>
        <div>
          <p className="font-semibold text-hfi-green-700">Where</p>
          <p>{event!.online ? "Online" : event!.venueOrLink || "TBA"}</p>
        </div>
        {event!.organizerName && (
          <div>
            <p className="font-semibold text-hfi-green-700">Organizer</p>
            <p>{event!.organizerName}</p>
          </div>
        )}
      </div>

      <p className="text-gray-700 whitespace-pre-line leading-relaxed mb-10">{event!.description}</p>

      {event!.status === "UPCOMING" ? (
        <EventRegisterForm slug={params.slug} />
      ) : (
        <p className="text-sm text-gray-500">This event has already taken place.</p>
      )}
    </div>
  );
}
