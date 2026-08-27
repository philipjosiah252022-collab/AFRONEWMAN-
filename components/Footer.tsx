import Link from "next/link";
import { MapPin, Mail, Phone } from "lucide-react";
import { site } from "@/lib/site-config";

export default function Footer() {
  return (
    <footer className="bg-ink text-white/60">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <span className="block font-display text-lg text-gold">
              ✝ {site.name}
            </span>
            <p className="mt-2 text-[11px] uppercase tracking-[0.14em] text-white/40">
              {site.tagline}
            </p>
            <p className="mt-4 text-sm italic text-white/50">
              {site.verse.text}
              <br />
              <span className="not-italic text-gold text-xs">
                — {site.verse.ref}
              </span>
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-[11px] font-bold uppercase tracking-[0.14em] text-white/80">
              Navigate
            </h3>
            <ul className="space-y-2 text-sm">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-gold">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-[11px] font-bold uppercase tracking-[0.14em] text-white/80">
              Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
                <span>{site.address}</span>
              </li>
              <li className="flex gap-2">
                <Phone size={16} className="mt-0.5 shrink-0 text-gold" />
                <span>
                  {site.phones[0]} · {site.phones[1]}
                </span>
              </li>
              <li className="flex gap-2">
                <Mail size={16} className="mt-0.5 shrink-0 text-gold" />
                <span className="break-all">
                  {site.emails.primary}
                  <br />
                  {site.emails.secondary}
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-[11px] font-bold uppercase tracking-[0.14em] text-white/80">
              Support Our Work
            </h3>
            <p className="text-sm">
              Nurses can submit a request for funds or supplies, and donors
              can give directly by mobile money.
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <Link
                href="/request-support"
                className="rounded-sm border border-white/20 px-4 py-2 text-center text-[11px] font-bold uppercase tracking-[0.1em] text-white hover:border-gold hover:text-gold"
              >
                Request Support
              </Link>
              <Link
                href="/donate"
                className="rounded-sm bg-gold px-4 py-2 text-center text-[11px] font-bold uppercase tracking-[0.1em] text-white hover:bg-gold/90"
              >
                Donate Now
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-[11px] text-white/30">
          © {new Date().getFullYear()} {site.name}. All rights reserved. ·
          Serving mothers &amp; children in the name of Christ.
        </div>
      </div>
    </footer>
  );
}
