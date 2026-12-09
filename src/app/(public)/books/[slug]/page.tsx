import { notFound } from "next/navigation";
import { Metadata } from "next";
import { BOOKS, Book } from "@/data";
import { getDb } from "@/lib/db";
import { BookDetailClient } from "@/components/books/BookDetailClient";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

function getAllBooks(): Book[] {
  try {
    const db = getDb();
    if (db && db.books && db.books.length > 0) {
      return db.books;
    }
  } catch (e) {}
  return BOOKS;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const books = getAllBooks();
  const book = books.find((b) => b.slug === slug);
  if (!book) return { title: "Book Not Found" };

  return {
    title: `${book.title} (Free Children's E-Book) | Prerana Library`,
    description: book.description,
    openGraph: {
      title: book.title,
      description: book.description || `Read ${book.title} - Prerana Library`,
      images: [book.coverImage],
      type: "book",
    },
    twitter: {
      card: "summary_large_image",
      title: book.title,
      description: book.description || `Read ${book.title}`,
      images: [book.coverImage],
    },
  };
}

export async function generateStaticParams() {
  const books = getAllBooks();
  return books.map((book) => ({
    slug: book.slug,
  }));
}

export default async function BookDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const books = getAllBooks();
  const book = books.find((b) => b.slug === slug);

  if (!book) {
    notFound();
  }

  const relatedBooks = books.filter((b) => b.id !== book.id && b.category === book.category).slice(0, 3);

  return <BookDetailClient book={book} relatedBooks={relatedBooks.length > 0 ? relatedBooks : books.filter((b) => b.id !== book.id).slice(0, 3)} />;
}
