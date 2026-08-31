export const site = {
  name: "Gladys Aforo Foundation",
  tagline: "Holy-Charity Ministry · Accra, Ghana",
  verse: {
    text: `"Whoever gives to the poor will not want, but he who hides his eyes will get many a curse."`,
    ref: "Proverbs 28:27",
  },
  address: "66th Patrice Lumumba Street, Airport Residential, Accra, Ghana",
  emails: {
    primary: "philipjosiah252022@gmail.com",
    secondary: "ayamusah@yahoo.com",
  },
  phones: ["0555 296 706", "0540 127 253"],
  momo: {
    networks: [
      { id: "mtn", label: "MTN Mobile Money" },
      { id: "vodafone", label: "Telecel Cash (Vodafone)" },
      { id: "airteltigo", label: "AirtelTigo Money" },
    ],
    merchantName: "Gladys Aforo Foundation",
    // Replace with the foundation's real registered mobile money number(s).
    number: "0555 296 706",
  },
  nav: [
    { href: "/about", label: "About" },
    { href: "/programs", label: "Programs" },
    { href: "/gallery", label: "Gallery" },
    { href: "/blog", label: "Stories" },
    { href: "/request-support", label: "Request Support" },
    { href: "/donate", label: "Donate" },
    { href: "/contact", label: "Contact" },
  ],
};

// Photos of Ms. Gladys Aforo used in the homepage hero slideshow.
// Kept as a simple array so an admin panel can later add more entries
// (e.g. from a database) without changing how the slideshow itself works.
export const memorialPhotos = [
  { src: "/images/memorial/mama-1.jpg", alt: "Ms. Gladys Aforo smiling at home" },
  { src: "/images/memorial/mama-2.jpg", alt: "Ms. Gladys Aforo smiling among family" },
];
