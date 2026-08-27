import { Quote } from "lucide-react";
import { testimonials } from "@/lib/testimonials";

export default function Testimonials() {
  return (
    <section className="bg-forest-dark px-6 py-20 text-white">
      <div className="container-page">
        <span className="section-label text-gold/90">In Their Words</span>
        <h2 className="mt-2 font-display text-3xl">
          Stories from the families we serve
        </h2>
        <div className="my-5 h-[3px] w-11 bg-gold" />

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="rounded-sm border border-white/10 bg-white/5 p-6"
            >
              <Quote className="mb-3 text-gold" size={22} />
              <blockquote className="text-sm leading-relaxed text-white/85">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-4 text-xs">
                <span className="block font-semibold text-gold">
                  {t.name}
                </span>
                <span className="text-white/50">{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
