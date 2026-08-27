import Image from "next/image";

const programs = [
  {
    title: "Maternity Ward Outreach",
    status: "Ongoing",
    img: "/images/new_1.jpg",
    text: "Weekly bedside visits to new and expecting mothers in public hospital maternity wards, providing baby essentials, nutrition support, and encouragement during and after delivery.",
  },
  {
    title: "Children's Surgical Ward Support",
    status: "Ongoing",
    img: "/images/new_2.jpg",
    text: "Standing with families through a child's surgical journey — covering gaps in medication, transport, and daily needs while offering prayer and emotional support.",
  },
  {
    title: "Emergency Family Relief Fund",
    status: "Ongoing",
    img: "/images/site_1.jpg",
    text: "Rapid, dignity-preserving financial relief for families facing a sudden medical bill, hospital discharge fee, or domestic emergency they cannot cover alone.",
  },
  {
    title: "Early Childhood Health Screening",
    status: "New",
    img: "/images/site_7.jpg",
    text: "Partnering with hospital staff to support early screening initiatives — including sickle cell disease awareness — and connecting families to follow-up care.",
  },
  {
    title: "Community Family Visits",
    status: "Ongoing",
    img: "/images/site_9.jpg",
    text: "Home and community visits to families referred by nurses and hospital staff, extending hospital-based care into the household.",
  },
  {
    title: "Nurses' Request Program",
    status: "New",
    img: "/images/site_13.jpg",
    text: "A direct channel for nurses and hospital staff to flag families in urgent need, so support reaches the ward as quickly as possible.",
  },
  {
    title: "Single Mothers & Widows Support",
    status: "Ongoing",
    img: "/images/site_2.jpg",
    text: "Practical and financial support for single mothers and widows caring for young children, including help with rent, school fees, and small business start-up costs.",
  },
  {
    title: "Discharge & Follow-Up Care",
    status: "New",
    img: "/images/site_3.jpg",
    text: "Bridging the gap between hospital discharge and home — arranging transport, follow-up appointments, and check-in visits so recovery doesn't stall once families leave the ward.",
  },
  {
    title: "Prayer & Pastoral Care",
    status: "Ongoing",
    img: "/images/site_8.jpg",
    text: "Chaplaincy-style visits offering prayer, counsel, and a listening ear to mothers, fathers, and children walking through illness, grief, or hardship.",
  },
];

export default function ProgramsPage() {
  return (
    <>
      <section className="bg-forest px-6 py-16 text-center text-white">
        <span className="section-label text-gold/90">What We Do</span>
        <h1 className="mt-2 font-display text-4xl">Our Programs</h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-white/80">
          Every program is built around one commitment: to be present with
          mothers and children exactly where they need us most.
        </p>
      </section>

      <section className="bg-cream px-6 py-16">
        <div className="container-page grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((p) => (
            <div
              key={p.title}
              className="overflow-hidden rounded-sm border border-forest/10 bg-white transition-shadow hover:shadow-lg"
            >
              <div className="relative h-48 w-full">
                <Image src={p.img} alt={p.title} fill className="object-cover" />
                <span
                  className={`absolute right-2 top-2 rounded-sm px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-white ${
                    p.status === "New" ? "bg-gold" : "bg-forest"
                  }`}
                >
                  {p.status}
                </span>
              </div>
              <div className="p-5">
                <h3 className="text-sm font-bold uppercase tracking-wide text-forest">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone">
                  {p.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
