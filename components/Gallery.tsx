"use client";

import Image from "next/image";
import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

type Photo = { src: string; caption: string };

export default function Gallery({ photos }: { photos: Photo[] }) {
  const [active, setActive] = useState<number | null>(null);

  const close = () => setActive(null);
  const next = () =>
    setActive((i) => (i === null ? null : (i + 1) % photos.length));
  const prev = () =>
    setActive((i) =>
      i === null ? null : (i - 1 + photos.length) % photos.length
    );

  return (
    <section className="bg-sage px-6 py-16">
      <div className="container-page grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {photos.map((p, i) => (
          <button
            key={p.src}
            onClick={() => setActive(i)}
            className="group relative aspect-[4/3] overflow-hidden rounded-sm border border-forest/10 focus:outline-none"
          >
            <Image
              src={p.src}
              alt={p.caption}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      {active !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/90 px-4"
          onClick={close}
        >
          <button
            aria-label="Close"
            onClick={close}
            className="absolute right-5 top-5 text-white hover:text-gold"
          >
            <X size={28} />
          </button>
          <button
            aria-label="Previous photo"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            className="absolute left-3 text-white hover:text-gold md:left-8"
          >
            <ChevronLeft size={32} />
          </button>
          <button
            aria-label="Next photo"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            className="absolute right-3 text-white hover:text-gold md:right-8"
          >
            <ChevronRight size={32} />
          </button>

          <div
            className="relative h-[70vh] w-full max-w-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={photos[active].src}
              alt={photos[active].caption}
              fill
              className="object-contain"
            />
          </div>
          <p className="absolute bottom-6 left-1/2 -translate-x-1/2 px-4 text-center text-sm text-white/80">
            {photos[active].caption}
          </p>
        </div>
      )}
    </section>
  );
}
