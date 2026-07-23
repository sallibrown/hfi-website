"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/lib/auth";

const NAV_LINKS = [
  { href: "/health-hub", label: "Health Learning Hub" },
  { href: "/ask-hfi", label: "Ask HFI" },
  { href: "/events", label: "Get Involved", isGetInvolved: true },
  { href: "/success-stories", label: "Impact" },
  { href: "/resources", label: "Resources" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-hfi-green-100">
      <div className="container-hfi flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2 font-display text-xl font-bold text-hfi-green-700 focus-ring">
          <span className="w-8 h-8 rounded-full bg-hfi-green-500 text-white flex items-center justify-center text-sm">HFI</span>
          Healthy Futures
        </Link>

        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-hfi-green-700">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-hfi-green-500 focus-ring">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          {user ? (
            <>
              <span className="text-sm text-hfi-green-700">Hi, {user.fullName.split(" ")[0]}</span>
              <button onClick={logout} className="btn-outline text-sm py-2 px-4">Log out</button>
            </>
          ) : (
            <Link href="/youth-community" className="btn-outline text-sm py-2 px-4">Youth Community</Link>
          )}
          <Link href="/donate" className="btn-accent text-sm">Donate</Link>
        </div>

        <button
          className="lg:hidden p-2 focus-ring"
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
        >
          <div className="w-6 h-0.5 bg-hfi-green-700 mb-1.5" />
          <div className="w-6 h-0.5 bg-hfi-green-700 mb-1.5" />
          <div className="w-6 h-0.5 bg-hfi-green-700" />
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-hfi-green-100 bg-white">
          <div className="container-hfi py-4 flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="py-1 text-hfi-green-700 focus-ring" onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
            <Link href="/volunteer" className="py-1 text-hfi-green-700 focus-ring" onClick={() => setOpen(false)}>Volunteer</Link>
            <Link href="/donate" className="btn-accent w-fit mt-2" onClick={() => setOpen(false)}>Donate</Link>
          </div>
        </div>
      )}
    </header>
  );
}
