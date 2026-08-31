import Image from "next/image";
import Link from "next/link";
import { HeartPulse, Soup, Baby, Building2 } from "lucide-react";

const stats = [
  { n: "180+", l: "Families reached" },
  { n: "40+", l: "Hospital visits" },
  { n: "12", l: "Communities served" },
  { n: "2021", l: "Founded" },
];

const impactMetrics = [
  { icon: HeartPulse, label: "GHS 50", desc: "Provides essential medications for a mother or baby." },
  { icon: Soup, label: "GHS 100", desc: "Provides a hot meal for a child in need for one month." },
  { icon: Baby, label: "GHS 150", desc: "Provides diapers and essentials for a baby for one month." },
  { icon: Building2, label: "GHS 200", desc: "Supports a family through a hospital ward visit." },
];

export default function ImpactPage() {
  return (
    <>
      <section className="bg-forest px-6 py-16 text-center text-white">
        <span className="section-label text-gold/90">Our Impact</span>
        <h1 className="mt-2 font-display text-4xl">
          The Difference We&apos;re Making Together
        </h1>
      </section>

      <section className="bg-cream px-6 py-16">
        <div className="container-page">
          <div className="flex flex-wrap justify-center rounded-sm border border-forest/10 bg-white">
            {stats.map((s) => (
              <div
                key={s.l}
                className="flex-1 min-w-[140px] border-r border-forest/10 px-6 py-8 text-center last:border-r-0"
              >
                <span className="block font-display text-3xl text-forest">
                  {s.n}
                </span>
                <span className="text-[11px] uppercase tracking-[0.1em] text-mist">
                  {s.l}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="container-page grid gap-10 md:grid-cols-2 md:items-center">
          <div className="overflow-hidden rounded-sm border-l-4 border-forest-mid">
            <div className="relative h-80 w-full">
              <Image
                src="/images/memorial/mama-1.jpg"
                alt="Ms. Gladys Aforo"
                fill
                className="object-cover object-top"
              />
            </div>
          </div>
          <div>
            <span className="section-label">Where Your Gift Goes</span>
            <h2 className="mt-2 font-display text-3xl text-forest">
              Every cedi, in Mama&apos;s honor
            </h2>
            <div className="my-5 divider" />
            <p className="leading-relaxed text-stone">
              Every gift to the Gladys Aforo Foundation is a continuation of the
              sacrificial love Mama Gladys showed her family and community — now
              reaching mothers and children across Accra&apos;s public hospitals.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {impactMetrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-sm border border-forest/10 bg-white p-5"
                >
                  <m.icon size={20} className="mb-2 text-gold" />
                  <p className="font-display text-lg text-forest">{m.label}</p>
                  <p className="mt-1 text-sm leading-relaxed text-stone">{m.desc}</p>
                </div>
              ))}
            </div>
            <Link
              href="/donate"
              className="mt-8 inline-block rounded-sm bg-gold px-7 py-3 text-xs font-bold uppercase tracking-[0.1em] text-white hover:bg-gold/90"
            >
              Give Today
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
