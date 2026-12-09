"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Search, Download, Star, BookOpen, BookMarked, CheckCircle2 } from "lucide-react";
import { BOOKS, Book } from "@/data";
import { useLiveBooks } from "@/lib/live-data";
import { SectionHeading } from "@/components/ui/SectionHeading";

const CATEGORIES = [
  "All",
  "Moral Stories",
  "Science & Curiosity",
  "Activity & Workbook",
  "Cultural Heritage",
  "Language & Poetry",
] as const;

export function BooksListClient() {
  const books = useLiveBooks(BOOKS);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadSuccessId, setDownloadSuccessId] = useState<string | null>(null);

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || book.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleDownload = (book: Book) => {
    setDownloadingId(book.id);
    setTimeout(() => {
      setDownloadingId(null);
      setDownloadSuccessId(book.id);

      const link = document.createElement("a");
      link.href = book.downloadUrl;
      link.setAttribute("download", `${book.slug}.pdf`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setTimeout(() => setDownloadSuccessId(null), 3500);
    }, 650);
  };

  return (
    <div className="pt-28 pb-24 bg-gradient-to-b from-sage-100/70 via-ivory-50 to-ivory-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          as="h1"
          badge="100% Free Educational Downloads"
          title="Prerana Children's E-Book Library"
          subtitle="Download beautifully illustrated storybooks, STEM discovery guides, foundational math worksheets, and cultural tales."
        />

        {/* Search & Filter */}
        <div className="mb-12 space-y-5">
          <div className="bg-white p-4 rounded-2xl border border-sage-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="relative w-full sm:w-96">
              <Search className="w-5 h-5 text-warm-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by title, author, or keywords..."
                aria-label="Search by title, author, or keywords"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-sage-200 bg-ivory-50 focus:outline-none focus:ring-2 focus:ring-forest-600 text-sm text-forest-950"
              />
            </div>

            <div className="text-xs text-warm-500 font-medium self-end sm:self-center">
              Showing <strong className="text-forest-950 font-bold">{filteredBooks.length}</strong> E-Books
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`py-2 px-4 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-forest-700 text-white shadow-xs"
                    : "bg-white text-forest-800 hover:bg-sage-50 border border-sage-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Empty State */}
        {filteredBooks.length === 0 && (
          <div className="bg-white rounded-3xl p-12 text-center border border-sage-200 max-w-md mx-auto shadow-xs">
            <BookMarked className="w-12 h-12 text-forest-600 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-forest-950 mb-2">No E-Books Found</h3>
            <p className="text-xs text-warm-500 mb-6">
              No titles match your current search &quot;{searchQuery}&quot; or category &quot;{selectedCategory}&quot;.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="py-2.5 px-6 rounded-xl btn-forest-primary text-xs font-bold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Books Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredBooks.map((book) => (
            <motion.div
              key={book.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="botanical-card p-5 flex flex-col group relative"
            >
              <div className="flex items-center justify-between mb-3 text-xs">
                <span className="bg-sage-100 text-forest-800 font-bold px-2.5 py-0.5 rounded-full text-[11px] border border-sage-200 truncate max-w-[65%]">
                  {book.category}
                </span>
                <span className="bg-ivory-100 text-warm-700 font-semibold px-2 py-0.5 rounded-md text-[11px] border border-sage-200/70">
                  {book.ageGroup}
                </span>
              </div>

              <Link href={`/books/${book.slug}`} className="block">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-4 bg-sage-50 border border-sage-200 shadow-2xs group-hover:shadow-md transition-all">
                  <Image
                    src={book.coverImage}
                    alt={book.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  <div className="absolute bottom-2 right-2 bg-forest-900/90 text-diya-300 text-xs font-bold px-2 py-1 rounded-lg flex items-center gap-1 shadow">
                    <Star className="w-3.5 h-3.5 fill-diya-400 text-diya-400" />
                    {book.rating}
                  </div>
                </div>
              </Link>

              <Link href={`/books/${book.slug}`}>
                <h3 className="font-bold text-base font-heading text-forest-950 group-hover:text-forest-700 transition-colors line-clamp-1 mb-1">
                  {book.title}
                </h3>
              </Link>
              <p className="text-xs text-warm-500 font-medium mb-2">By {book.author}</p>

              <p className="text-xs text-warm-600 line-clamp-2 leading-relaxed mb-4 flex-grow">
                {book.description}
              </p>

              <div className="text-[11px] text-warm-500 flex items-center justify-between mb-4 pt-2 border-t border-sage-100">
                <span>{book.pages} Pages • {book.fileSize}</span>
                <span className="font-bold text-forest-700">{(book.downloadCount || 0).toLocaleString()}+ Downloads</span>
              </div>

              <div className="grid grid-cols-2 gap-2 mt-auto">
                <Link
                  href={`/books/${book.slug}`}
                  className="py-2.5 px-3 rounded-xl border border-sage-200 hover:bg-sage-50 text-forest-800 text-xs font-bold flex items-center justify-center gap-1 transition-colors"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  Details
                </Link>

                <button
                  onClick={() => handleDownload(book)}
                  disabled={downloadingId === book.id}
                  className="py-2.5 px-3 rounded-xl btn-forest-primary text-xs font-bold flex items-center justify-center gap-1 cursor-pointer disabled:opacity-75"
                >
                  {downloadingId === book.id ? (
                    <span className="animate-spin">⏳</span>
                  ) : downloadSuccessId === book.id ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                  ) : (
                    <Download className="w-3.5 h-3.5 text-diya-300" />
                  )}
                  <span>{downloadSuccessId === book.id ? "Done!" : "Download"}</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
