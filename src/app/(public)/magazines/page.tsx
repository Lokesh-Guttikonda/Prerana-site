import { Suspense } from "react";
import { Metadata } from "next";
import { MagazinesListClient } from "@/components/magazines/MagazinesListClient";

export const metadata: Metadata = {
  title: "Prerana Digital Magazines | Monthly Children's Editions",
  description:
    "Explore and read monthly issues of Prerana Digital Children's Magazine. Packed with stories, moral values, science crafts, puzzles, and art for kids.",
};

export default function MagazinesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen pt-32 text-center text-warm-500">Loading Magazines...</div>}>
      <MagazinesListClient />
    </Suspense>
  );
}
