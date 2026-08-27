import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { posts } from "@/lib/posts";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export default function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) return notFound();

  return (
    <article>
      <section className="relative h-72 w-full md:h-96">
        <Image src={post.image} alt={post.title} fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
        <div className="container-page absolute bottom-8 left-1/2 -translate-x-1/2 text-white">
          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-gold">
            {post.tag}
          </span>
          <h1 className="mt-2 max-w-2xl font-display text-3xl md:text-4xl">
            {post.title}
          </h1>
          <p className="mt-2 text-xs uppercase tracking-wide text-white/70">
            {post.date}
          </p>
        </div>
      </section>

      <section className="bg-cream px-6 py-16">
        <div className="container-page max-w-2xl">
          <Link
            href="/blog"
            className="mb-8 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-forest hover:text-gold"
          >
            <ArrowLeft size={14} /> Back to Stories
          </Link>

          {post.content.map((para, i) => (
            <p key={i} className="mb-4 leading-relaxed text-stone">
              {para}
            </p>
          ))}

          <div className="mt-10 rounded-sm border border-forest/10 bg-white p-6 text-center">
            <p className="text-sm text-stone">
              Know a family who could use our support?
            </p>
            <Link
              href="/request-support"
              className="mt-3 inline-block rounded-sm bg-forest px-6 py-2.5 text-xs font-bold uppercase tracking-wide text-white hover:bg-forest-mid"
            >
              Submit a Request
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
