"use client";
import Link from "next/link";
import { useState } from "react";
import { hotel } from "@/data/hotel";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/chambres", label: "Chambres" },
  { href: "/restaurant", label: "Restaurant" },
  { href: "/lounge-evenements", label: "Lounge & Événements" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="bg-stone-900 text-white sticky top-0 z-50">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 py-4">
        <Link href="/" className="font-bold text-xl tracking-wide">
          {hotel.name} <span className="text-amber-400">★ ★</span>
        </Link>
        <button className="md:hidden text-2xl" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? "✕" : "☰"}
        </button>
        <ul className="hidden md:flex gap-6">
          {links.map((l) => (
            <li key={l.href}><Link href={l.href} className="hover:text-amber-400">{l.label}</Link></li>
          ))}
        </ul>
        <Link href="/reservation" className="hidden md:block bg-amber-500 text-stone-900 font-bold px-4 py-2 rounded">
          Réserver
        </Link>
      </nav>
      {open && (
        <ul className="md:hidden px-4 pb-4 space-y-3">
          {links.map((l) => (
            <li key={l.href}><Link href={l.href} onClick={() => setOpen(false)}>{l.label}</Link></li>
          ))}
          <li><Link href="/reservation" onClick={() => setOpen(false)} className="font-bold text-amber-400">Réserver</Link></li>
        </ul>
      )}
    </header>
  );
}