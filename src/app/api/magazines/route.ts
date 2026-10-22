export const dynamic = 'force-dynamic';

import { NextResponse } from "next/server";
import { getDb, saveDb } from "@/lib/db";
import { Magazine } from "@/data";

export async function GET() {
  try {
    const db = getDb();
    return NextResponse.json({ success: true, magazines: db.magazines });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch magazines" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.title) {
      return NextResponse.json({ success: false, error: "Title is required" }, { status: 400 });
    }

    const db = getDb();
    const newMag: Magazine = {
      id: body.id || `mag-${Date.now()}`,
      slug: body.slug || body.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ''),
      issueNumber: Number(body.issueNumber) || db.magazines.length + 1,
      monthYear: body.monthYear || "October 2026",
      title: body.title,
      theme: body.theme || "Cultural and Science Exploration",
      coverImage: body.coverImage || "/images/mag-cover-issue8.jpg",
      description: body.description || "",
      pagesCount: Number(body.pagesCount) || 24,
      pdfUrl: body.pdfUrl || "/files/prerana-magazine-issue-8.pdf",
      highlights: body.highlights || ["Special Children's Edition", "Curated Stories & Science Puzzles"],
      downloadCount: 0,
      segment: body.segment,
      ageGroup: body.ageGroup,
      isSpecialEdition: body.isSpecialEdition,
      isFeatured: body.isFeatured,
      featuredStory: body.featuredStory,
      tableOfContents: body.tableOfContents,
      previewPages: body.previewPages,
      editorialTeam: body.editorialTeam,
    };

    const updated = [newMag, ...db.magazines];
    saveDb({ magazines: updated });

    return NextResponse.json({ success: true, magazine: newMag, magazines: updated }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to create magazine" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    if (!body.id) {
      return NextResponse.json({ success: false, error: "id is required" }, { status: 400 });
    }

    const db = getDb();
    const index = db.magazines.findIndex((m) => m.id === body.id);
    if (index === -1) {
      return NextResponse.json({ success: false, error: "Magazine not found" }, { status: 404 });
    }
    const updated = db.magazines.map((m) => (m.id === body.id ? { ...m, ...body } : m));
    saveDb({ magazines: updated });

    return NextResponse.json({ success: true, magazines: updated });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to update magazine" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ success: false, error: "id param is required" }, { status: 400 });
    }

    const db = getDb();
    const index = db.magazines.findIndex((m) => m.id === id);
    if (index === -1) {
      return NextResponse.json({ success: false, error: "Magazine not found" }, { status: 404 });
    }
    const updated = db.magazines.filter((m) => m.id !== id);
    saveDb({ magazines: updated });

    return NextResponse.json({ success: true, magazines: updated });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to delete magazine" }, { status: 500 });
  }
}
