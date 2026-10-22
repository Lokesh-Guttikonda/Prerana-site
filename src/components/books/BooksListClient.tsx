"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Search, Download, Star, BookOpen, BookMarked, CheckCircle2, ArrowRight, Sparkles, Filter } from "lucide-react";
import { BOOKS, Book } from "@/data";
import { useLiveBooks } from "@/lib/live-data";
import { Button } from "@/components/ui/Button";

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
    }, 700);
  };

  return (
    <div className="pt-28 pb-24 bg-gradient-to-b from-cream-50 via-white to-amber-50/30 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-golden-100 border border-golden-200 text-golden-900 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-golden-600 fill-golden-500" />
            100% Free Educational Downloads
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-warm-900 leading-tight mb-4">
            Prerana Children&apos;s E-Book Library
          </h1>
          <p className="text-lg text-warm-600 leading-relaxed">
            Download beautifully illustrated storybooks, STEM discovery guides, foundational math worksheets, and cultural tales curated by our educationists.
          </p>
        </div>

        {/* Search and Category Filter Bar */}
        <div className="mb-12 space-y-6">
          {/* Search bar */}
          <div className="bg-white p-4 rounded-2xl border border-saffron-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="relative w-full sm:w-96">
              <Search className="w-5 h-5 text-warm-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by title, author, or keywords..."
                aria-label="Search by title, author, or keywords"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-warm-200 bg-cream-50/50 focus:outline-none focus:ring-2 focus:ring-saffron-400 text-sm text-warm-900"
              />
            </div>

            <div className="text-xs text-warm-500 font-medium self-end sm:self-center">
              Showing <strong className="text-warm-900 font-bold">{filteredBooks.length}</strong> E-Books
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`py-2 px-4 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-saffron-500 text-white shadow-sm scale-105"
                    : "bg-white text-warm-700 hover:bg-saffron-50 border border-warm-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Empty State */}
        {filteredBooks.length === 0 && (
          <div className="bg-white rounded-3xl p-12 text-center border border-saffron-100 max-w-md mx-auto shadow-sm">
            <BookMarked className="w-12 h-12 text-saffron-400 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-warm-900 mb-2">No E-Books Found</h3>
            <p className="text-xs text-warm-500 mb-6">
              No titles match your current search &quot;{searchQuery}&quot; or category &quot;{selectedCategory}&quot;. Try resetting your filters.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="py-2.5 px-6 rounded-xl bg-saffron-500 text-white font-bold text-xs hover:bg-saffron-600 transition-colors shadow-sm cursor-pointer"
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
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl p-5 shadow-sm border border-saffron-100 hover:shadow-xl hover:border-saffron-300 transition-all flex flex-col group relative"
            >
              {/* Category & Age */}
              <div className="flex items-center justify-between mb-3 text-xs">
                <span className="bg-golden-100 text-golden-900 font-bold px-2.5 py-0.5 rounded-full text-[11px]">
                  {book.category}
                </span>
                <span className="bg-warm-100 text-warm-700 font-medium px-2 py-0.5 rounded-md text-[11px]">
                  {book.ageGroup}
                </span>
              </div>

              {/* Cover Preview */}
              <Link href={`/books/${book.slug}`} className="block">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-4 bg-gradient-to-tr from-saffron-50 to-golden-100 border border-saffron-100 shadow-inner group-hover:shadow-md transition-all">
                  <Image
                    src={book.coverImage}
                    alt={book.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  <div className="absolute bottom-2 right-2 bg-warm-900/90 text-golden-400 text-xs font-bold px-2 py-1 rounded-lg flex items-center gap-1 shadow">
                    <Star className="w-3.5 h-3.5 fill-golden-400" />
                    {book.rating}
                  </div>
                </div>
              </Link>

              {/* Title & Author */}
              <Link href={`/books/${book.slug}`}>
                <h3 className="font-bold text-base font-heading text-warm-900 group-hover:text-saffron-600 transition-colors line-clamp-1 mb-1">
                  {book.title}
                </h3>
              </Link>
              <p className="text-xs text-warm-500 font-medium mb-2">By {book.author}</p>

              <p className="text-xs text-warm-600 line-clamp-2 leading-relaxed mb-4 flex-grow">
                {book.description}
              </p>

              {/* Specs */}
              <div className="text-[11px] text-warm-500 flex items-center justify-between mb-4 pt-2 border-t border-warm-100">
                <span>{book.pages} Pages • {book.fileSize}</span>
                <span className="font-bold text-saffron-600">{(book.downloadCount || 0).toLocaleString()}+ Downloads</span>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-2 mt-auto">
                <Link
                  href={`/books/${book.slug}`}
                  className="py-2.5 px-3 rounded-xl border border-warm-200 hover:bg-warm-50 text-warm-800 text-xs font-bold flex items-center justify-center gap-1 transition-colors"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  Details
                </Link>

                <button
                  onClick={() => handleDownload(book)}
                  disabled={downloadingId === book.id}
                  className="py-2.5 px-3 rounded-xl bg-gradient-to-r from-saffron-500 to-golden-500 hover:from-saffron-600 hover:to-golden-600 text-white text-xs font-bold flex items-center justify-center gap-1 shadow-sm active:scale-95 transition-all cursor-pointer disabled:opacity-75"
                >
                  {downloadingId === book.id ? (
                    <span className="animate-spin">⏳</span>
                  ) : downloadSuccessId === book.id ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                  ) : (
                    <Download className="w-3.5 h-3.5" />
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
