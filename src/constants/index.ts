// Prerana Digital Magazine — Brand Constants
// =============================================

export const SITE_CONFIG = {
  name: "Prerana Digital Magazine",
  fullName: "Prerana Digital Children's Magazine",
  foundationName: "Prerana Shiksha Foundation",
  tagline: "Inspire • Explore • Empower",
  foundationTagline: "Empowering Minds. Inspiring Futures.",
  description:
    "Prerana Digital Children's Magazine — a creative initiative for students (7+ years), parents, and teachers to explore daily Words of Wisdom, Moral Picture Stories, Amazing Facts, Handwriting camps, Women Empowerment, and free magazines & e-books.",
  url: "https://www.preranashikshafoundation.com",
  email: "hello@preranashikshafoundation.com",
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
    email: "mailto:hello@preranashikshafoundation.com",
    whatsapp: "https://wa.me/919640888258",
    whatsappChannel: "https://whatsapp.com/channel/0029Vb7L8jxBadmadcRZdK2u",
  },
  legal: {
    cin: "U85499TS2026NPL215194",
    darpanId: "TS/2026/1087377",
    entityType: "Section 8 Company (Non-Profit)",
  },
  funding: {
    enabled: true,
    headline: "Support Young Learners & Rural Reading Rooms",
    notice:
      "We warmly welcome community sponsorships, educational kit donors, and CSR grants to expand Rural Reading Rooms, Prerana Handwriting Workshops, and Women Empowerment programs across government and private schools.",
    comingSoonNote: "Direct Online Donation / 80G Contribution Portal — Details Updating Soon!",
    contactPerson: "G. Nareshkumar & Mrs. Parijatha Venkata Narendra",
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
      description: "Passionate about empowering children, mothers, and rural communities through education, women empowerment, and reading hubs.",
    },
  ],
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Daily Fun", href: "/daily-learning" },
  { label: "Magazines", href: "/magazines" },
  { label: "E-Books", href: "/books" },
  { label: "Handwriting", href: "/#handwriting" },
  { label: "Activities", href: "/activities" },
  { label: "Women Power", href: "/#women-empowerment" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const FOOTER_LINKS = {
  explore: [
    { label: "Daily Word & Moral Stories", href: "/daily-learning" },
    { label: "Prerana Digital Magazines", href: "/magazines" },
    { label: "Prerana Handwriting Program", href: "/#handwriting" },
    { label: "Free E-Books Library", href: "/books" },
    { label: "Activities & Camps", href: "/activities" },
  ],
  foundation: [
    { label: "Women Empowerment Wing", href: "/#women-empowerment" },
    { label: "Support & Funding Mission", href: "/#support-mission" },
    { label: "About the Foundation", href: "/about" },
    { label: "Our Founders", href: "/about#team" },
    { label: "Contact & School Requests", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Educational Use", href: "/terms" },
  ],
} as const;
