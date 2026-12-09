import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Fraunces } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Prerana Shiksha Foundation & Digital Children's Magazine | Lighting Young Minds",
    template: "%s | Prerana Shiksha Foundation",
  },
  description:
    "Empowering children (7+ years), parents, and teachers across Government and Private schools through Daily Words of Wisdom, Moral Picture Stories, Amazing Facts, Prerana Handwriting workshops, Women Empowerment, and free magazines.",
  keywords: [
    "Prerana Shiksha Foundation",
    "Prerana Digital Magazine",
    "Word of Wisdom kids",
    "Moral picture stories",
    "Amazing facts for children",
    "Prerana Handwriting",
    "Prerana Akshara Abhyas",
    "Women Empowerment",
    "Khammam",
    "Telangana",
  ],
  authors: [{ name: "Prerana Shiksha Foundation" }],
  creator: "Prerana Shiksha Foundation",
  publisher: "Prerana Shiksha Foundation",
  metadataBase: new URL("https://www.preranashikshafoundation.com"),
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.preranashikshafoundation.com",
    siteName: "Prerana Digital Children's Magazine",
    title: "Prerana Shiksha Foundation | Lighting Young Minds",
    description:
      "Daily Words of Wisdom, Moral Picture Stories, Amazing Kids Facts, Handwriting Workshops, Women Empowerment, and free digital magazines for curious students 7+.",
    images: [
      {
        url: "/images/hero-diya-child.jpg",
        width: 1260,
        height: 900,
        alt: "Young learner cradling a glowing clay diya at golden hour — Prerana Shiksha Foundation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prerana Shiksha Foundation | Inspire • Explore • Empower",
    description: "Daily wisdom, moral stories, handwriting camps & free learning for curious young minds 7+.",
    images: ["/images/hero-diya-child.jpg"],
  },
  icons: {
    icon: "/images/prerana-logo.jpeg",
    apple: "/images/prerana-logo.jpeg",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        {children}
      </body>
    </html>
  );
}
