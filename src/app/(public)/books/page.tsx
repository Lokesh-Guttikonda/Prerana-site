import { Metadata } from "next";
import { BooksListClient } from "@/components/books/BooksListClient";

export const metadata: Metadata = {
  title: "Free E-Books & Workbooks for Children | Prerana Digital Library",
  description:
    "Explore and download 100% free children's storybooks, STEM experiment guides, moral fables, and foundational literacy workbooks by Prerana Shiksha Foundation.",
};

export default function BooksPage() {
  return <BooksListClient />;
}
