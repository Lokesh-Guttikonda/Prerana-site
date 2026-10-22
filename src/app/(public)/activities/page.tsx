import { Metadata } from "next";
import { ActivitiesListClient } from "@/components/activities/ActivitiesListClient";

export const metadata: Metadata = {
  title: "Foundation Activities & Community Initiatives | Prerana Shiksha Foundation",
  description:
    "Discover workshops, Rural Reading Rooms launches, storytelling festivals, clay Ganesha crafting, and STEM science camps organized by Prerana Shiksha Foundation.",
};

export default function ActivitiesPage() {
  return <ActivitiesListClient />;
}
