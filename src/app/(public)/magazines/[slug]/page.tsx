import { notFound } from "next/navigation";
import { Metadata } from "next";
import { MAGAZINES, Magazine } from "@/data";
import { getDb } from "@/lib/db";
import { MagazineReaderClient } from "@/components/magazines/MagazineReaderClient";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

function getAllMagazines(): Magazine[] {
  try {
    const db = getDb();
    if (db && db.magazines && db.magazines.length > 0) {
      return db.magazines;
    }
  } catch (e) {}
  return MAGAZINES;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const magazines = getAllMagazines();
  const magazine = magazines.find((m) => m.slug === slug);
  if (!magazine) return { title: "Magazine Not Found" };

  return {
    title: `${magazine.title} (Issue #${magazine.issueNumber}) | Prerana Digital Magazine`,
    description: magazine.description,
    openGraph: {
      title: magazine.title,
      description: magazine.description || `Read ${magazine.title} - Prerana Digital Magazine`,
      images: [magazine.coverImage],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: magazine.title,
      description: magazine.description || `Read ${magazine.title}`,
      images: [magazine.coverImage],
    },
  };
}

export async function generateStaticParams() {
  const magazines = getAllMagazines();
  return magazines.map((mag) => ({
    slug: mag.slug,
  }));
}

export default async function MagazineDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const magazines = getAllMagazines();
  const magazine = magazines.find((m) => m.slug === slug);

  if (!magazine) {
    notFound();
  }

  return <MagazineReaderClient magazine={magazine} />;
}
