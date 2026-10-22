// Prerana Digital Magazine — Brand Constants
// =============================================

export const SITE_CONFIG = {
  name: "Prerana Digital Magazine",
  fullName: "Prerana Digital Children's Magazine",
  foundationName: "Prerana Shiksha Foundation",
  tagline: "Inspire • Explore • Empower",
  foundationTagline: "Empowering Minds. Inspiring Futures.",
  description:
    "Prerana Digital Children's Magazine — a creative initiative by Prerana Shiksha Foundation to inspire young minds through stories, knowledge, and imagination.",
  url: "https://www.preranamagazine.com",
  email: "hello@preranamagazine.com",
  phone: "+91 9640888258",
  address: {
    street: "3-3-138, 139, Gandhi Nagar, Trunk Road",
    city: "Khammam",
    state: "Telangana",
    zip: "507003",
    country: "India",
  },
  social: {
    instagram: "https://www.instagram.com/prerana_children",
    email: "mailto:hello@preranamagazine.com",
    whatsapp: "https://wa.me/919640888258",
    whatsappChannel: "https://whatsapp.com/channel/0029Vb7L8jxBadmadcRZdK2u",
  },
  legal: {
    cin: "U85499TS2026NPL215194",
    darpanId: "TS/2026/1087377",
    entityType: "Section 8 Company (Non-Profit)",
  },
  founders: [
    {
      name: "G. Nareshkumar",
      role: "Director & Editor-in-Chief",
      description: "Educator & Children's Storyteller. Dedicated to inspiring young minds through stories, culture, and curiosity.",
    },
    {
      name: "Mrs. Parijatha Venkata Narendra",
      role: "Director & Founder",
      description: "Passionate about empowering communities through education and nurturing the next generation of learners.",
    },
  ],
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Magazines", href: "/magazines" },
  { label: "Books", href: "/books" },
  { label: "Daily Learning", href: "/daily-learning" },
  { label: "Activities", href: "/activities" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const FOOTER_LINKS = {
  explore: [
    { label: "Latest Magazine (Issue #9)", href: "/magazines" },
    { label: "Daily Learning & Slokhas", href: "/daily-learning" },
    { label: "E-Books Library", href: "/books" },
    { label: "Activities & Programs", href: "/activities" },
    { label: "Educational Blog", href: "/blog" },
  ],
  foundation: [
    { label: "About Us", href: "/about" },
    { label: "Our Team", href: "/about#team" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms" },
  ],
} as const;
