import { notFound } from "next/navigation";
import { Metadata } from "next";
import { ACTIVITIES, Activity } from "@/data";
import { getDb } from "@/lib/db";
import { ActivityDetailClient } from "@/components/activities/ActivityDetailClient";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

function getAllActivities(): Activity[] {
  try {
    const db = getDb();
    if (db && db.activities && db.activities.length > 0) {
      return db.activities;
    }
  } catch (e) {}
  return ACTIVITIES;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const activities = getAllActivities();
  const activity = activities.find((a) => a.slug === slug);
  if (!activity) return { title: "Activity Not Found" };

  return {
    title: `${activity.title} | Prerana Shiksha Foundation Activities`,
    description: activity.description,
    openGraph: {
      title: activity.title,
      description: activity.description || `Explore ${activity.title} - Prerana Shiksha Foundation Activities`,
      images: [activity.image],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: activity.title,
      description: activity.description || `Explore ${activity.title}`,
      images: [activity.image],
    },
  };
}

export async function generateStaticParams() {
  const activities = getAllActivities();
  return activities.map((act) => ({
    slug: act.slug,
  }));
}

export default async function ActivityDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const activities = getAllActivities();
  const activity = activities.find((a) => a.slug === slug);

  if (!activity) {
    notFound();
  }

  const relatedActivities = activities.filter((a) => a.id !== activity.id).slice(0, 2);

  return <ActivityDetailClient activity={activity} relatedActivities={relatedActivities} />;
}
