import { Metadata } from "next";
import { DailyLearningClient } from "@/components/daily/DailyLearningClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Daily Learning Fun: Word of Wisdom, Moral Stories, Facts & Gita | Prerana",
  description:
    "Explore Prerana's daily activities for students 7+ and parents: illustrated Word of Wisdom flashcards, Panchatantra Moral Picture Stories, Amazing India & World Facts, and daily Bhagavad Gita slokhas.",
  openGraph: {
    title: "Daily Learning Fun | Prerana Digital Children's Magazine",
    description:
      "Daily Word of Wisdom, Moral Picture Stories, Amazing Kids Facts, and Bhagavad Gita Wisdom.",
    url: "https://www.preranashikshafoundation.com/daily-learning",
  },
};

export default function DailyLearningPage() {
  return <DailyLearningClient />;
}
