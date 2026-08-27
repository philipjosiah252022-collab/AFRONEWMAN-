import Image from "next/image";
import Link from "next/link";
import { posts } from "@/lib/posts";

export default function BlogPage() {
  return (
    <>
      <section className="bg-forest px-6 py-16 text-center text-white">
        <span className="section-label text-gold/90">News &amp; Stories</span>
        <h1 className="mt-2 font-display text-4xl">From the Field</h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-white/80">
          Updates from our ward visits, partnerships, and the families we
          walk alongside.
        </p>
      </section>

      <section className="bg-cream px-6 py-16">
        <div className="container-page grid gap-6 md:grid-cols-3">
          {posts.map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="group overflow-hidden rounded-sm border border-forest/10 bg-white transition-shadow hover:shadow-lg"
            >
              <div className="relative h-44 w-full">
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
                <h2 className="mt-2 font-display text-lg leading-snug text-forest">
                  {p.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-stone">
                  {p.excerpt}
                </p>
                <span className="mt-3 block text-[11px] uppercase tracking-wide text-mist">
                  {p.date}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
