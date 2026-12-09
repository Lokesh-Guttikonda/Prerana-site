export const dynamic = 'force-dynamic';

import { NextResponse } from "next/server";
import { getDb, saveDb } from "@/lib/db";
import { BlogPost } from "@/data/blogs";

export async function GET() {
  try {
    const db = getDb();
    return NextResponse.json({ success: true, blogs: db.blogs });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch blogs" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.title || !body.content) {
      return NextResponse.json({ success: false, error: "Title and content are required" }, { status: 400 });
    }

    const db = getDb();
    const newBlog: BlogPost = {
      id: body.id || `blog-${Date.now()}`,
      slug: body.slug || body.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ''),
      title: body.title,
      summary: body.summary || "",
      content: body.content,
      category: body.category || "Foundational Literacy",
      author: body.author || {
        name: "G. Nareshkumar",
        role: "Director & Editor-in-Chief",
        image: "/images/editor-nareshkumar-portrait.jpg",
      },
      publishedAt: body.publishedAt || new Date().toISOString().slice(0, 10),
      readTime: body.readTime || "5 min read",
      coverImage: body.coverImage || "/images/act-reading-room-formal.jpg",
      tags: body.tags || ["Prerana Education"],
      status: body.status || "published",
    };

    const updated = [newBlog, ...db.blogs];
    saveDb({ blogs: updated });

    return NextResponse.json({ success: true, blog: newBlog, blogs: updated }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to create blog" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    if (!body.id) {
      return NextResponse.json({ success: false, error: "id is required" }, { status: 400 });
    }

    const db = getDb();
    const index = db.blogs.findIndex((b) => b.id === body.id);
    if (index === -1) {
      return NextResponse.json({ success: false, error: "Blog not found" }, { status: 404 });
    }
    const updated = db.blogs.map((b) => (b.id === body.id ? { ...b, ...body } : b));
    saveDb({ blogs: updated });

    return NextResponse.json({ success: true, blogs: updated });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to update blog" }, { status: 500 });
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
    const index = db.blogs.findIndex((b) => b.id === id);
    if (index === -1) {
      return NextResponse.json({ success: false, error: "Blog not found" }, { status: 404 });
    }
    const updated = db.blogs.filter((b) => b.id !== id);
    saveDb({ blogs: updated });

    return NextResponse.json({ success: true, blogs: updated });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to delete blog" }, { status: 500 });
  }
}
