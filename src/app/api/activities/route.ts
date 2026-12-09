export const dynamic = 'force-dynamic';

import { NextResponse } from "next/server";
import { getDb, saveDb } from "@/lib/db";
import { Activity } from "@/data";

export async function GET() {
  try {
    const db = getDb();
    return NextResponse.json({ success: true, activities: db.activities });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch activities" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.title || !body.location) {
      return NextResponse.json({ success: false, error: "Title and location are required" }, { status: 400 });
    }

    const db = getDb();
    const newAct: Activity = {
      id: body.id || `act-${Date.now()}`,
      slug: body.slug || body.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ''),
      title: body.title,
      category: body.category || "Workshops",
      date: body.date || "November 2026",
      location: body.location,
      image: body.image || "/images/act-clay-workshop-formal.jpg",
      description: body.description || "",
      attendeesCount: body.attendeesCount !== undefined ? Number(body.attendeesCount) : 200,
      status: body.status || "Upcoming",
      highlights: body.highlights || ["Community participation", "Hands-on learning session"],
      gallery: body.gallery || [],
    };

    const updated = [newAct, ...db.activities];
    saveDb({ activities: updated });

    return NextResponse.json({ success: true, activity: newAct, activities: updated }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to create activity" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    if (!body.id) {
      return NextResponse.json({ success: false, error: "id is required" }, { status: 400 });
    }

    const db = getDb();
    const index = db.activities.findIndex((a) => a.id === body.id);
    if (index === -1) {
      return NextResponse.json({ success: false, error: "Activity not found" }, { status: 404 });
    }
    const updated = db.activities.map((a) => (a.id === body.id ? { ...a, ...body } : a));
    saveDb({ activities: updated });

    return NextResponse.json({ success: true, activities: updated });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to update activity" }, { status: 500 });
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
    const index = db.activities.findIndex((a) => a.id === id);
    if (index === -1) {
      return NextResponse.json({ success: false, error: "Activity not found" }, { status: 404 });
    }
    const updated = db.activities.filter((a) => a.id !== id);
    saveDb({ activities: updated });

    return NextResponse.json({ success: true, activities: updated });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to delete activity" }, { status: 500 });
  }
}
