import Gallery from "@/components/Gallery";
import { photos } from "@/lib/gallery-photos";

export default function GalleryPage() {
  return (
    <>
      <section className="bg-forest px-6 py-16 text-center text-white">
        <span className="section-label text-gold/90">Moments</span>
        <h1 className="mt-2 font-display text-4xl">Gallery</h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-white/80">
          Glimpses of ward visits, family support, and community outreach
          across our work in Accra.
        </p>
      </section>
      <Gallery photos={photos} />
    </>
  );
}
