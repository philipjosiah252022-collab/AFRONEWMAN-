"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Heart, ChevronDown } from "lucide-react";
import { site } from "@/lib/site-config";

const ourStoryLinks = [
  { href: "/about", label: "Our Story" },
  { href: "/request-support", label: "Our Support" },
  { href: "/impact", label: "See Our Impact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [storyOpen, setStoryOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-forest">
      <div className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold text-white font-display text-lg">
            ✝
          </span>
          <span className="leading-tight text-white">
            <span className="block text-sm font-semibold">{site.name}</span>
            <span className="block text-[10px] text-white/70">
              {site.tagline}
            </span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-5">
          <div
            className="relative"
            onMouseEnter={() => setStoryOpen(true)}
            onMouseLeave={() => setStoryOpen(false)}
          >
            <button
              onClick={() => setStoryOpen((v) => !v)}
              className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80 hover:text-gold transition-colors"
              aria-expanded={storyOpen}
            >
              Our Story
              <ChevronDown className={`h-3 w-3 transition-transform ${storyOpen ? "rotate-180" : ""}`} />
            </button>
            {storyOpen && (
              <div className="absolute left-0 top-full pt-2">
                <div className="w-44 overflow-hidden rounded-sm border border-forest-mid/20 bg-forest-dark shadow-xl">
                  {ourStoryLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setStoryOpen(false)}
                      className="block px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-white/85 hover:bg-white/5 hover:text-gold"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80 hover:text-gold transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/donate"
            className="flex items-center gap-1.5 rounded-sm bg-gold px-4 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-white hover:bg-gold/90 transition-colors"
          >
            <Heart size={13} /> Donate
          </Link>
        </nav>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          className="lg:hidden text-white"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-white/10 bg-forest-dark">
          <div className="container-page flex flex-col gap-1 py-3">
            <span className="pt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-gold">
              Our Story
            </span>
            {ourStoryLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-2 pl-2 text-sm font-semibold uppercase tracking-wide text-white/85 hover:text-gold"
              >
                {item.label}
              </Link>
            ))}
            <div className="my-1 border-t border-white/10" />
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-2 text-sm font-semibold uppercase tracking-wide text-white/85 hover:text-gold"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
