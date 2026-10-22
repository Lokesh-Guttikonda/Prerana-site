import { Metadata } from "next";
import { DailyLearningClient } from "@/components/daily/DailyLearningClient";

export const metadata: Metadata = {
  title: "Daily Learning: Word of the Day & Bhagavad Gita Slokhas | Prerana",
  description:
    "Explore Prerana's daily activities for children and youth: Word of the Day with pronunciation, meaning, and day-to-day usage, plus daily Bhagavad Gita slokhas with moral lessons.",
  openGraph: {
    title: "Daily Learning: Word of the Day & Bhagavad Gita | Prerana Digital Magazine",
    description:
      "Empowering young minds through daily vocabulary building, cultural awareness, and values from the Bhagavad Gita.",
    url: "https://www.preranamagazine.com/daily-learning",
  },
};

export default function DailyLearningPage() {
  return <DailyLearningClient />;
}
