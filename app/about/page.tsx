import Image from "next/image";
import { site } from "@/lib/site-config";
import { board } from "@/lib/board";

export default function AboutPage() {
  return (
    <>
      <section className="bg-forest px-6 py-16 text-center text-white">
        <span className="section-label text-gold/90">About Us</span>
        <h1 className="mt-2 font-display text-4xl">
          The Story Behind the Foundation
        </h1>
      </section>

      <section className="bg-cream px-6 py-16">
        <div className="container-page grid gap-10 md:grid-cols-2 md:items-start">
          <div>
            <span className="section-label">Our Beginning</span>
            <h2 className="mt-2 font-display text-3xl text-forest">
              Named after a woman of faith
            </h2>
            <div className="my-5 divider" />
            <p className="leading-relaxed text-stone">
              The Gladys Aforo Foundation began as a quiet act of
              obedience &mdash; a decision to sit beside mothers on hospital
              benches, hold the hands of anxious fathers outside surgical
              wards, and bring practical relief to families who had nowhere
              else to turn. What started as informal ward visits has grown
              into a structured ministry serving communities across Accra.
            </p>
            <p className="mt-4 leading-relaxed text-stone">
              We are named in honor of Gladys Aforo, whose life of quiet
              generosity continues to inspire everything we do. Every visit,
              every gift, and every prayer carries her spirit of giving
              without counting the cost.
            </p>
            <blockquote className="my-6 border-l-4 border-gold bg-white px-6 py-4 font-display text-lg italic text-forest">
              &ldquo;{site.verse.text}&rdquo;
              <cite className="mt-2 block text-xs font-body font-bold not-italic uppercase tracking-[0.1em] text-gold">
                {site.verse.ref}
              </cite>
            </blockquote>
          </div>
          <div className="overflow-hidden rounded-sm border-l-4 border-forest-mid">
            <div className="relative h-96 w-full">
              <Image
                src="/images/site_9.jpg"
                alt="Foundation team on an outreach visit"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* IN LOVING MEMORY */}
      <section className="bg-forest px-6 py-16 text-white">
        <div className="container-page grid gap-10 md:grid-cols-2 md:items-center">
          <div className="order-2 overflow-hidden rounded-sm border-l-4 border-gold md:order-1">
            <div className="relative h-96 w-full">
              <Image
                src="/images/memorial/mama-2.jpg"
                alt="Ms. Gladys Aforo"
                fill
                className="object-cover object-top"
              />
            </div>
          </div>
          <div className="order-1 md:order-2">
            <span className="section-label text-gold/90">In Loving Memory</span>
            <h2 className="mt-2 font-display text-3xl">
              Mama Gladys, Our Angel
            </h2>
            <div className="my-5 divider" />
            <div className="space-y-4 text-sm leading-relaxed text-white/85">
              <p>
                My beloved Grandma was the heart of our family. No matter how busy
                life became or how far apart we drifted, she made sure we never lost
                sight of what mattered most — family. She kept us together with
                laughter and joy, yet she was also a strict disciplinarian who taught
                us the difference between right and wrong.
              </p>
              <p>
                Amira, her beloved granddaughter, was tied to her apron strings and
                never lacked for anything. Mama devoted her entire life to raising
                her, at any cost. To everyone, she was &ldquo;Mama&apos;s last
                born,&rdquo; and she protected her with all her might until the very
                end.
              </p>
              <p>
                At this point, the only thing that will bring me peace is to honor
                you — even in your passing — through the Gladys Aforo Foundation,
                created to bring hope, joy, and life to babies and young children
                through the love of Jesus Christ, just as you did for me and my very
                young mother, who struggled to come to terms with all her hardships
                and suffering.
              </p>
              <blockquote className="border-l-4 border-gold bg-white/5 px-5 py-4 font-display italic text-white">
                To you, Mama, my very own angel — thank you. I will always love you,
                even in death. Not a day goes by that I don&apos;t think of you. I am
                so proud of everything you achieved and of the transformation you
                brought to my life.
              </blockquote>
              <p className="font-display text-base italic text-gold">
                Mama, this is your foundation. I promise you — your legacy and your
                name will live on forever.
              </p>
              <p className="font-semibold text-white">
                Mama, you gave up everything, just so I could be comfortable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION / VISION */}
      <section className="px-6 py-16">
        <div className="container-page">
          <span className="section-label">Purpose</span>
          <h2 className="mt-2 font-display text-3xl text-forest">
            Mission &amp; Vision
          </h2>
          <div className="my-5 divider" />
          <div className="grid gap-6 md:grid-cols-2">
            <div className="relative rounded-sm border border-forest/10 bg-sage p-8">
              <div className="absolute inset-x-0 top-0 h-1 bg-forest-mid" />
              <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-forest-mid">
                Mission
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-stone">
                To provide compassionate, practical, and spiritual support to
                mothers, children, and vulnerable families across Ghana's
                public hospitals and underserved communities.
              </p>
            </div>
            <div className="relative rounded-sm border border-forest/10 bg-white p-8">
              <div className="absolute inset-x-0 top-0 h-1 bg-gold" />
              <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold">
                Vision
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-stone">
                A Ghana where no mother labors alone and no child faces
                illness without a caring hand nearby &mdash; families held
                together by community, faith, and generosity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section className="bg-cream px-6 py-16">
        <div className="container-page">
          <span className="section-label">Leadership</span>
          <h2 className="mt-2 font-display text-3xl text-forest">
            Who Leads Us
          </h2>
          <div className="my-5 divider" />
          <div className="grid gap-5 sm:grid-cols-3">
            {board.map((b) => (
              <div
                key={b.name}
                className="rounded-sm border border-forest/10 bg-white px-5 py-7 text-center"
              >
                <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full border-2 border-forest-mid bg-sage font-body text-base font-bold text-forest">
                  {b.name
                    .split(" ")
                    .map((w) => w[0])
                    .join("")}
                </div>
                <p className="text-sm font-bold text-forest">{b.name}</p>
                <p className="text-[11px] uppercase tracking-[0.08em] text-mist">
                  {b.role}
                </p>
                <p className="mt-3 text-left text-sm leading-relaxed text-stone">
                  {b.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
