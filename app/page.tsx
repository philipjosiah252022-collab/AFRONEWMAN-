import Link from "next/link";
import Image from "next/image";
import { HeartHandshake, Stethoscope, Baby, Users, ArrowRight } from "lucide-react";
import { site, memorialPhotos } from "@/lib/site-config";
import Testimonials from "@/components/Testimonials";
import HeroSlideshow from "@/components/HeroSlideshow";
import { posts } from "@/lib/posts";

const stats = [
  { n: "180+", l: "Families reached" },
  { n: "40+", l: "Hospital visits" },
  { n: "12", l: "Communities served" },
  { n: "2021", l: "Founded" },
];

const programs = [
  {
    icon: Stethoscope,
    title: "Maternity Ward Outreach",
    text: "Bedside visits, essentials, and encouragement for new and expecting mothers in public hospitals.",
    img: "/images/new_1.jpg",
  },
  {
    icon: Baby,
    title: "Children's Surgical Ward Support",
    text: "Walking alongside families of children in surgical care with prayer, provisions, and practical help.",
    img: "/images/new_2.jpg",
  },
  {
    icon: HeartHandshake,
    title: "Emergency Family Relief",
    text: "Rapid response funds for families facing sudden medical or domestic hardship.",
    img: "/images/site_1.jpg",
  },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-forest-dark via-forest to-forest-mid px-6 pb-16 pt-20 text-center text-white">
        <HeroSlideshow photos={memorialPhotos} />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-dark/80 via-forest/75 to-forest-mid/90" />
        <div className="relative">
        <span className="mb-4 block text-3xl text-gold">✝</span>
        <h1 className="mx-auto max-w-3xl font-display text-4xl leading-tight md:text-5xl">
          Serving <em className="text-gold not-italic font-medium italic">
            Mothers &amp; Children
          </em>
          <br />
          In the Name of Christ
        </h1>
        <p className="mt-3 text-sm uppercase tracking-[0.2em] text-white/75">
          {site.name} · Accra, Ghana
        </p>
        <p className="mx-auto mt-6 max-w-md rounded-sm border border-gold/40 px-6 py-3 text-sm italic text-white/85">
          <span className="not-italic font-semibold text-gold">
            {site.verse.ref}
          </span>{" "}
          — {site.verse.text}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/donate"
            className="rounded-sm bg-gold px-7 py-3 text-xs font-bold uppercase tracking-[0.1em] text-white hover:bg-gold/90"
          >
            Donate via Mobile Money
          </Link>
          <Link
            href="/programs"
            className="rounded-sm border border-white/40 px-7 py-3 text-xs font-bold uppercase tracking-[0.1em] text-white hover:border-gold hover:text-gold"
          >
            Our Programs
          </Link>
          <Link
            href="/impact"
            className="rounded-sm border border-white/40 px-7 py-3 text-xs font-bold uppercase tracking-[0.1em] text-white hover:border-gold hover:text-gold"
          >
            See Our Impact
          </Link>
        </div>
        </div>
      </section>

      {/* BANNER IMAGE */}
      <section className="relative h-72 w-full overflow-hidden border-t-4 border-gold md:h-96">
        <Image
          src="/images/site_4.jpg"
          alt="Foundation team visiting a family at the children's surgical ward"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-dark/70 via-forest-dark/20 to-transparent" />
        <div className="absolute bottom-6 left-6 text-white md:bottom-10 md:left-10">
          <h2 className="font-display text-xl md:text-2xl">
            Touching Lives, One Family at a Time
          </h2>
          <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-white/80">
            Hospital &amp; Community Outreach
          </p>
        </div>
      </section>

      {/* STATS */}
      <section className="flex flex-wrap justify-center bg-forest-dark">
        {stats.map((s) => (
          <div
            key={s.l}
            className="flex-1 min-w-[140px] border-r border-white/10 px-6 py-6 text-center last:border-r-0"
          >
            <span className="block font-display text-3xl text-gold">
              {s.n}
            </span>
            <span className="text-[11px] uppercase tracking-[0.1em] text-white/70">
              {s.l}
            </span>
          </div>
        ))}
      </section>

      {/* ABOUT PREVIEW */}
      <section className="bg-cream px-6 py-20">
        <div className="container-page grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <span className="section-label">Who We Are</span>
            <h2 className="mt-2 font-display text-3xl text-forest">
              A ministry built at the bedside
            </h2>
            <div className="my-5 divider" />
            <p className="leading-relaxed text-stone">
              The Gladys Aforo Foundation is a holy-charity ministry serving
              mothers and children across Accra&apos;s public hospitals and
              surrounding communities. We show up where the need is
              greatest &mdash; in maternity wards, children&apos;s surgical
              units, and homes facing sudden hardship &mdash; with practical
              support, prayer, and dignity.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-block border-b-2 border-gold pb-1 text-sm font-semibold text-forest hover:text-gold"
            >
              Read our story →
            </Link>
          </div>
          <div className="overflow-hidden rounded-sm border-l-4 border-forest-mid">
            <div className="relative h-72 w-full">
              <Image
                src="/images/site_11.jpg"
                alt="A mother and child supported by the foundation"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* PROGRAMS PREVIEW */}
      <section className="px-6 py-20">
        <div className="container-page">
          <span className="section-label">What We Do</span>
          <h2 className="mt-2 font-display text-3xl text-forest">
            Our core programs
          </h2>
          <div className="my-5 divider" />

          <div className="grid gap-6 md:grid-cols-3">
            {programs.map((p) => (
              <div
                key={p.title}
                className="overflow-hidden rounded-sm border border-forest/10 bg-white transition-shadow hover:shadow-lg"
              >
                <div className="relative h-44 w-full">
                  <Image src={p.img} alt={p.title} fill className="object-cover" />
                </div>
                <div className="p-5">
                  <p.icon size={20} className="mb-2 text-gold" />
                  <h3 className="font-body text-sm font-bold uppercase tracking-wide text-forest">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone">
                    {p.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/programs"
              className="inline-block rounded-sm border border-forest px-6 py-3 text-xs font-bold uppercase tracking-[0.1em] text-forest hover:bg-forest hover:text-white"
            >
              See All Programs
            </Link>
          </div>
        </div>
      </section>

      {/* LATEST STORIES */}
      <section className="bg-cream px-6 py-20">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="section-label">From the Field</span>
              <h2 className="mt-2 font-display text-3xl text-forest">
                Latest Stories
              </h2>
              <div className="my-5 divider" />
            </div>
            <Link
              href="/blog"
              className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-forest hover:text-gold"
            >
              All Stories <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {posts.slice(0, 3).map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="group overflow-hidden rounded-sm border border-forest/10 bg-white transition-shadow hover:shadow-lg"
              >
                <div className="relative h-40 w-full">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-gold">
                    {p.tag}
                  </span>
                  <h3 className="mt-2 font-display text-base leading-snug text-forest">
                    {p.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      {/* CTA STRIP */}
      <section className="bg-forest px-6 py-16 text-center text-white">
        <Users size={28} className="mx-auto mb-3 text-gold" />
        <h2 className="font-display text-2xl md:text-3xl">
          Are you a nurse or caregiver who has identified a family in need?
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm text-white/80">
          Submit a request for funds or support and our team will review it
          promptly.
        </p>
        <Link
          href="/request-support"
          className="mt-6 inline-block rounded-sm bg-gold px-7 py-3 text-xs font-bold uppercase tracking-[0.1em] text-white hover:bg-gold/90"
        >
          Submit a Request
        </Link>
      </section>
    </>
  );
}
