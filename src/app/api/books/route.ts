export const dynamic = 'force-dynamic';

import { NextResponse } from "next/server";
import { getDb, saveDb } from "@/lib/db";
import { Book } from "@/data";

export async function GET() {
  try {
    const db = getDb();
    return NextResponse.json({ success: true, books: db.books });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch books" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.title) {
      return NextResponse.json({ success: false, error: "Title is required" }, { status: 400 });
    }

    const db = getDb();
    const newBook: Book = {
      id: body.id || `book-${Date.now()}`,
      slug: body.slug || body.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ''),
      title: body.title,
      author: body.author || "G. Nareshkumar",
      category: body.category || "Moral Stories",
      coverImage: body.coverImage || "/images/book-river-riddles.jpg",
      description: body.description || "",
      ageGroup: body.ageGroup || "6-12 Years",
      pages: body.pages !== undefined ? Number(body.pages) : 36,
      language: body.language || "English & Telugu",
      fileSize: body.fileSize || "4.5 MB",
      downloadUrl: body.downloadUrl || "/files/books/chatur-tiger-river-riddles.pdf",
      downloadCount: 0,
      rating: body.rating !== undefined ? Number(body.rating) : 5.0,
      learningOutcomes: body.learningOutcomes || ["Creative Thinking", "Values & Character Building"],
      isFeatured: body.isFeatured,
    };

    const updated = [newBook, ...db.books];
    saveDb({ books: updated });

    return NextResponse.json({ success: true, book: newBook, books: updated }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to create book" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    if (!body.id) {
      return NextResponse.json({ success: false, error: "id is required" }, { status: 400 });
    }

    const db = getDb();
    const index = db.books.findIndex((b) => b.id === body.id);
    if (index === -1) {
      return NextResponse.json({ success: false, error: "Book not found" }, { status: 404 });
    }
    const updated = db.books.map((b) => (b.id === body.id ? { ...b, ...body } : b));
    saveDb({ books: updated });

    return NextResponse.json({ success: true, books: updated });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to update book" }, { status: 500 });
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
    const index = db.books.findIndex((b) => b.id === id);
    if (index === -1) {
      return NextResponse.json({ success: false, error: "Book not found" }, { status: 404 });
    }
    const updated = db.books.filter((b) => b.id !== id);
    saveDb({ books: updated });

    return NextResponse.json({ success: true, books: updated });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to delete book" }, { status: 500 });
  }
}
