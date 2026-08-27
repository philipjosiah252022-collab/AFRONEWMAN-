export type Post = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string[];
  image: string;
  tag: string;
};

export const posts: Post[] = [
  {
    slug: "sickle-cell-screening-partnership",
    title: "Partnering on Early Sickle Cell Screening",
    date: "July 14, 2026",
    tag: "Health Screening",
    image: "/images/site_7.jpg",
    excerpt:
      "This month we joined hospital staff in supporting an early childhood sickle cell disease screening drive — and saw firsthand why early detection changes everything.",
    content: [
      "Sickle cell disease affects a significant number of newborns in Ghana, and early screening is one of the clearest ways to change a child's health outcomes before symptoms even appear.",
      "Our team spent the week alongside hospital staff, helping parents understand the screening process, answering questions in the waiting area, and following up with families whose children needed further care.",
      "For many parents, this was the first time anyone had explained what the test actually meant for their child's future. We're grateful to the nurses who invited us into this work, and to every parent who trusted us with their questions.",
    ],
  },
  {
    slug: "discharge-day-transport",
    title: "The Ride Home Nobody Talks About",
    date: "June 2, 2026",
    tag: "Discharge & Follow-Up",
    image: "/images/site_3.jpg",
    excerpt:
      "A baby ready for discharge, a mother recovering from delivery, and no way to get home — this is a gap our Discharge & Follow-Up program exists to close.",
    content: [
      "It's a scene that repeats itself more often than people realize: a mother and newborn are cleared for discharge, everything has gone well medically, and then the family simply has no way to get home.",
      "Through referrals from ward nurses, our team now arranges transport for families in exactly this situation, along with a short follow-up visit in the days after to make sure both mother and baby are settling in well.",
      "It's a small thing on paper. In practice, it's often the difference between a smooth recovery and a family in crisis a few days later.",
    ],
  },
  {
    slug: "why-nurses-request-program",
    title: "Why We Built a Direct Line for Nurses",
    date: "April 22, 2026",
    tag: "Nurses' Request Program",
    image: "/images/site_13.jpg",
    excerpt:
      "Nurses see need first — often hours or days before anyone else does. Our new request form gives them a direct, fast way to flag a family who needs help.",
    content: [
      "Before this program existed, a nurse who noticed a family struggling had to rely on word of mouth or a personal phone call to get support moving. That worked, but it was slow and easy to lose track of.",
      "The Nurses' Request Program on our website changes that: a short form goes straight to our team's inbox, and every submission is reviewed within days, often the same day.",
      "If you're a nurse or hospital staff member reading this, thank you for everything you already do — and please don't hesitate to use the form the next time you see a family who needs a hand.",
    ],
  },
];
