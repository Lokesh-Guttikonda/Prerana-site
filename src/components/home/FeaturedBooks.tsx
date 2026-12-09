"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Download, Star, BookMarked, CheckCircle2 } from "lucide-react";
import { BOOKS, Book } from "@/data";
import { useLiveBooks } from "@/lib/live-data";
import { SectionHeading } from "@/components/ui/SectionHeading";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 105, damping: 16 },
  },
};

export function FeaturedBooks() {
  const liveBooks = useLiveBooks(BOOKS);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadSuccessId, setDownloadSuccessId] = useState<string | null>(null);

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

      setTimeout(() => {
        setDownloadSuccessId(null);
      }, 3000);
    }, 650);
  };

  return (
    <section className="py-18 md:py-24 bg-ivory-50 relative overflow-hidden">
      <div className="absolute inset-0 pattern-dots opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Free E-Books & Workbooks"
          title="Digital Learning Library"
          subtitle="Empowering children, teachers, and parents with 100% free downloadable storybooks, STEM guides, and foundational activity books."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {liveBooks.slice(0, 4).map((book) => (
            <motion.div
              key={book.id}
              variants={itemVariants}
              className="botanical-card p-4 flex flex-col group relative"
            >
              <div className="flex items-center justify-between mb-3 text-xs">
                <span className="bg-sage-100 text-forest-800 font-bold px-2.5 py-0.5 rounded-full border border-sage-200 truncate max-w-[65%]">
                  {book.category}
                </span>
                <span className="bg-ivory-100 text-warm-700 font-semibold px-2 py-0.5 rounded-md border border-sage-200/70">
                  {book.ageGroup}
                </span>
              </div>

              <Link href={`/books/${book.slug}`} className="block">
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden mb-4 bg-sage-50 border border-sage-200 shadow-2xs group-hover:shadow-md transition-shadow">
                  <Image
                    src={book.coverImage}
                    alt={book.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />

                  <div className="absolute bottom-2 right-2 bg-forest-900/90 backdrop-blur-sm text-diya-300 text-xs font-bold px-2 py-1 rounded-lg flex items-center gap-1 shadow">
                    <Star className="w-3.5 h-3.5 fill-diya-400 text-diya-400" />
                    {book.rating}
                  </div>
                </div>
              </Link>

              <Link href={`/books/${book.slug}`}>
                <h3 className="font-bold text-base font-heading text-forest-950 line-clamp-1 group-hover:text-forest-700 transition-colors mb-1">
                  {book.title}
                </h3>
              </Link>
              <p className="text-xs text-warm-500 mb-2 font-medium">By {book.author}</p>

              <p className="text-xs text-warm-600 line-clamp-2 leading-relaxed mb-4 flex-grow">
                {book.description}
              </p>

              <div className="text-[11px] text-warm-500 flex items-center justify-between mb-4 pt-2 border-t border-sage-100">
                <span>{book.pages} Pages • PDF</span>
                <span className="font-bold text-forest-700">
                  {(book.downloadCount || 0).toLocaleString()}+ Downloads
                </span>
              </div>

              <button
                onClick={() => handleDownload(book)}
                disabled={downloadingId === book.id}
                className="w-full py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer btn-forest-primary disabled:opacity-75"
              >
                {downloadingId === book.id ? (
                  <>
                    <span className="animate-spin text-sm">⏳</span>
                    <span>Preparing PDF...</span>
                  </>
                ) : downloadSuccessId === book.id ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-white" />
                    <span>Download Started!</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4 text-diya-300" />
                    <span>Download Free E-Book</span>
                  </>
                )}
              </button>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-12 text-center">
          <Link
            href="/books"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl btn-forest-outline font-bold text-sm sm:text-base shadow-2xs"
          >
            <BookMarked className="w-4 h-4" />
            <span>Browse Entire Books Library ({liveBooks.length}+ Titles)</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
