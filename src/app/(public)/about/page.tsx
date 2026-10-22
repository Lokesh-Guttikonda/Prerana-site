import { Metadata } from "next";
import { AboutPageClient } from "@/components/about/AboutPageClient";

export const metadata: Metadata = {
  title: "About Us | Prerana Shiksha Foundation & Digital Magazine",
  description:
    "Learn about Prerana Shiksha Foundation (Section 8 Non-Profit), our founders Mrs. Parijatha and Mr. G. Nareshkumar, our mission for children's education, Rural Reading Rooms, and digital magazines.",
};

export default function AboutPage() {
  return <AboutPageClient />;
}
