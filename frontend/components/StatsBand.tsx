"use client";

import { useEffect, useRef, useState } from "react";

const STATS = [
  { label: "Young people reached", value: 12500 },
  { label: "Outreach programs", value: 84 },
  { label: "Volunteers engaged", value: 310 },
  { label: "Partnerships", value: 22 },
  { label: "Projects completed", value: 47 },
];

function Counter({ target }: { target: number }) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const duration = 1200;
          const start = performance.now();
          function tick(now: number) {
            const progress = Math.min((now - start) / duration, 1);
            setValue(Math.floor(progress * target));
            if (progress < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="font-display text-3xl md:text-4xl font-semibold text-hfi-green-700">
      {value.toLocaleString()}+
    </div>
  );
}

// Note: these are placeholder figures for the MVP homepage. Wire this component to
// GET /api/impact/summary (Phase 2 Impact Dashboard) once impact_metrics is populated.
export default function StatsBand() {
  return (
    <section className="border-y border-hfi-green-100 bg-white">
      <div className="container-hfi py-10 grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
        {STATS.map((s) => (
          <div key={s.label}>
            <Counter target={s.value} />
            <p className="text-xs md:text-sm text-gray-600 mt-1">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
