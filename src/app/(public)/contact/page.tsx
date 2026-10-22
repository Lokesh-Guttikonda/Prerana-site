import { Metadata } from "next";
import { ContactPageClient } from "@/components/contact/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact Us | Prerana Shiksha Foundation",
  description:
    "Get in touch with Prerana Shiksha Foundation. Reach out for magazine subscriptions, school reading room setups, book distributions, and volunteer partnerships in Khammam, Telangana.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
