import Link from "next/link";
import { api } from "@/lib/api";
import type { HealthTopic, HfiEvent, SuccessStory, BlogPost, Partner } from "@/lib/types";
import ContentCard from "@/components/ContentCard";
import NewsletterForm from "@/components/NewsletterForm";
import StatsBand from "@/components/StatsBand";

async function safe<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn();
  } catch {
    return fallback;
  }
}

export default async function HomePage() {
  const [topics, events, stories, posts, partners] = await Promise.all([
    safe(() => api.get<HealthTopic[]>("/api/health-topics"), []),
    safe(() => api.get<{ content: HfiEvent[] }>("/api/events?size=3"), { content: [] }),
    safe(() => api.get<{ content: SuccessStory[] }>("/api/success-stories?size=3"), { content: [] }),
    safe(() => api.get<{ content: BlogPost[] }>("/api/blog?size=3"), { content: [] }),
    safe(() => api.get<Partner[]>("/api/partners"), []),
  ]);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-hfi-green-700 text-white">
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: "radial-gradient(circle at 20% 20%, white 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }} />
        <div className="container-hfi relative py-20 md:py-28 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="uppercase tracking-widest text-hfi-orange-400 text-sm font-semibold mb-4">The Gambia &amp; Beyond</p>
            <h1 className="font-display text-4xl md:text-5xl font-semibold leading-tight mb-6">
              Health knowledge that reaches young people where they are.
            </h1>
            <p className="text-hfi-green-50 text-lg mb-8 max-w-md">
              Healthy Futures Initiative delivers evidence-based health education, community programs, and
              trusted answers — built with and for young people across The Gambia.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/health-hub" className="btn-accent">Learn More</Link>
              <Link href="/volunteer" className="btn-primary bg-white text-hfi-green-700 hover:bg-hfi-green-50">Join Us</Link>
              <Link href="/donate" className="btn-outline border-white text-white hover:bg-white/10">Donate</Link>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="aspect-[4/3] rounded-xl2 bg-hfi-green-600 border border-hfi-green-500/50 flex items-center justify-center">
              <span className="font-display text-hfi-green-100 text-lg px-8 text-center">
                Hero photo/video placeholder — community outreach imagery
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Impact stats band */}
      <StatsBand />

      {/* Health Learning Hub preview */}
      <section className="container-hfi py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-hfi-orange-500 font-semibold text-sm uppercase tracking-wide mb-1">Health Learning Hub</p>
            <h2 className="font-display text-3xl font-semibold text-hfi-green-700">Explore topics that matter to you</h2>
          </div>
          <Link href="/health-hub" className="btn-outline hidden md:inline-flex">View all topics</Link>
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
          {topics.slice(0, 8).map((t) => (
            <Link key={t.id} href={`/health-hub/${t.slug}`} className="card-hfi p-5 hover:border-hfi-green-300 transition-colors focus-ring">
              <p className="font-display font-semibold text-hfi-green-700">{t.name}</p>
              {t.description && <p className="text-sm text-gray-600 mt-1 line-clamp-2">{t.description}</p>}
            </Link>
          ))}
        </div>
      </section>

      {/* Events preview */}
      {events.content.length > 0 && (
        <section className="bg-hfi-blue-50 py-16">
          <div className="container-hfi">
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="text-hfi-blue-500 font-semibold text-sm uppercase tracking-wide mb-1">Upcoming</p>
                <h2 className="font-display text-3xl font-semibold text-hfi-green-700">Events &amp; outreach</h2>
              </div>
              <Link href="/events" className="btn-outline hidden md:inline-flex">See all events</Link>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {events.content.map((e) => (
                <ContentCard key={e.id} href={`/events/${e.slug}`} title={e.title} description={e.description} imageUrl={e.coverImageUrl} eyebrow={e.eventType} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Success stories preview */}
      {stories.content.length > 0 && (
        <section className="container-hfi py-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-hfi-orange-500 font-semibold text-sm uppercase tracking-wide mb-1">Impact</p>
              <h2 className="font-display text-3xl font-semibold text-hfi-green-700">Stories from our community</h2>
            </div>
            <Link href="/success-stories" className="btn-outline hidden md:inline-flex">Read more stories</Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {stories.content.map((s) => (
              <ContentCard key={s.id} href={`/success-stories/${s.slug}`} title={s.title} description={s.narrative} imageUrl={s.photoUrl} eyebrow={s.programArea} />
            ))}
          </div>
        </section>
      )}

      {/* Blog preview */}
      {posts.content.length > 0 && (
        <section className="bg-hfi-green-50 py-16">
          <div className="container-hfi">
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="text-hfi-green-600 font-semibold text-sm uppercase tracking-wide mb-1">From the blog</p>
                <h2 className="font-display text-3xl font-semibold text-hfi-green-700">Latest news &amp; updates</h2>
              </div>
              <Link href="/blog" className="btn-outline hidden md:inline-flex">Visit the blog</Link>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {posts.content.map((p) => (
                <ContentCard key={p.id} href={`/blog/${p.slug}`} title={p.title} description={p.summary} imageUrl={p.coverImageUrl} eyebrow={p.category} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Partner strip */}
      {partners.length > 0 && (
        <section className="container-hfi py-14 border-t border-hfi-green-100">
          <p className="text-center text-sm text-gray-500 mb-6">Trusted by our partners</p>
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-80">
            {partners.map((p) => (
              <span key={p.id} className="text-hfi-green-700 font-display font-medium">{p.name}</span>
            ))}
          </div>
        </section>
      )}

      {/* Newsletter */}
      <section className="container-hfi pb-20">
        <div className="card-hfi bg-hfi-green-700 text-white p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl font-semibold mb-1">Stay in the loop</h3>
            <p className="text-hfi-green-50 text-sm">Monthly health tips, event invites, and impact updates.</p>
          </div>
          <NewsletterForm />
        </div>
      </section>
    </div>
  );
}
