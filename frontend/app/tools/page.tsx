import Link from "next/link";

const TOOLS = [
  { href: "/tools/bmi", title: "BMI Calculator", description: "Estimate your body mass index and understand what it means." },
  { href: "/tools/water", title: "Water Intake Calculator", description: "Get a personalized daily hydration target." },
  { href: "/health-hub", title: "Myth vs. Fact", description: "Test your knowledge across our health topics." },
];

export default function ToolsPage() {
  return (
    <div className="container-hfi py-16">
      <p className="text-hfi-orange-500 font-semibold text-sm uppercase tracking-wide mb-2">Interactive Tools</p>
      <h1 className="font-display text-4xl font-semibold text-hfi-green-700 mb-4">Check in on your health</h1>
      <p className="text-gray-600 max-w-2xl mb-10">
        Quick, private, and educational — these tools run in your browser and never store personal health data.
      </p>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
        {TOOLS.map((t) => (
          <Link key={t.href} href={t.href} className="card-hfi p-6 hover:border-hfi-green-300 transition-colors focus-ring">
            <h2 className="font-display font-semibold text-lg text-hfi-green-700 mb-2">{t.title}</h2>
            <p className="text-sm text-gray-600">{t.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
