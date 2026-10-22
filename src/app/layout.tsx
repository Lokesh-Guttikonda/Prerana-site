import type { Metadata } from "next";
import { Nunito, Poppins } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Prerana Digital Children's Magazine | Inspire • Explore • Empower",
    template: "%s | Prerana Magazine",
  },
  description:
    "Prerana Digital Children's Magazine — a creative initiative by Prerana Shiksha Foundation to inspire young minds through stories, knowledge, and imagination. Download free magazines, e-books, and discover exciting activities for children.",
  keywords: [
    "Prerana Magazine",
    "children's magazine",
    "digital magazine",
    "education",
    "Prerana Shiksha Foundation",
    "kids education",
    "e-books for children",
    "Khammam",
    "Telangana",
    "Inspire Explore Empower",
  ],
  authors: [{ name: "Prerana Shiksha Foundation" }],
  creator: "Prerana Shiksha Foundation",
  publisher: "Prerana Shiksha Foundation",
  metadataBase: new URL("https://www.preranamagazine.com"),
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.preranamagazine.com",
    siteName: "Prerana Digital Children's Magazine",
    title: "Prerana Digital Children's Magazine | Inspire • Explore • Empower",
    description:
      "A creative initiative by Prerana Shiksha Foundation to inspire young minds through stories, knowledge, and imagination.",
    images: [
      {
        url: "/images/prerana-logo.jpeg",
        width: 1200,
        height: 630,
        alt: "Prerana Digital Children's Magazine",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prerana Digital Children's Magazine",
    description: "Inspire • Explore • Empower — Empowering young minds through stories and knowledge.",
    images: ["/images/prerana-logo.jpeg"],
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
      className={`${nunito.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        {children}
      </body>
    </html>
  );
}
