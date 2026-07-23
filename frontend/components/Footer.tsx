import Link from "next/link";

const columns = [
  {
    title: "Explore",
    links: [
      { href: "/health-hub", label: "Health Learning Hub" },
      { href: "/blog", label: "Blog" },
      { href: "/resources", label: "Resource Library" },
      { href: "/success-stories", label: "Success Stories" },
    ],
  },
  {
    title: "Get Involved",
    links: [
      { href: "/volunteer", label: "Volunteer" },
      { href: "/events", label: "Events" },
      { href: "/partnerships", label: "Partnerships" },
      { href: "/donate", label: "Donate" },
    ],
  },
  {
    title: "Organization",
    links: [
      { href: "/about", label: "About HFI" },
      { href: "/contact", label: "Contact" },
      { href: "/ask-hfi", label: "Ask HFI" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-hfi-green-700 text-hfi-green-50 mt-24">
      <div className="container-hfi py-14 grid grid-cols-2 md:grid-cols-4 gap-10">
        <div className="col-span-2 md:col-span-1">
          <p className="font-display text-lg font-bold text-white mb-2">Healthy Futures Initiative</p>
          <p className="text-sm text-hfi-green-100 max-w-xs">
            Evidence-based health education and community programs for young people across The Gambia and beyond.
          </p>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <p className="font-semibold text-white mb-3 text-sm">{col.title}</p>
            <ul className="space-y-2 text-sm text-hfi-green-100">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white focus-ring">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-hfi-green-600">
        <div className="container-hfi py-5 text-xs text-hfi-green-100 flex flex-col sm:flex-row justify-between gap-2">
          <p>&copy; {new Date().getFullYear()} Healthy Futures Initiative. All rights reserved.</p>
          <p>Educational content only — not a substitute for professional medical advice.</p>
        </div>
      </div>
    </footer>
  );
}
