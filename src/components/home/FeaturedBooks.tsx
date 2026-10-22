"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Download, Star, BookMarked, CheckCircle2, ArrowRight } from "lucide-react";
import { BOOKS, Book } from "@/data";
import { useLiveBooks } from "@/lib/live-data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 15,
    },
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
      
      // Trigger genuine browser download
      const link = document.createElement("a");
      link.href = book.downloadUrl;
      link.setAttribute("download", `${book.slug}.pdf`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setTimeout(() => {
        setDownloadSuccessId(null);
      }, 3000);
    }, 700);
  };

  return (
    <section className="py-20 md:py-28 bg-warm-50 relative overflow-hidden">
      {/* Background dotted grid */}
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
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {liveBooks.slice(0, 4).map((book) => (
            <motion.div
              key={book.id}
              variants={itemVariants}
              whileHover={{ y: -6 }}
              className="bg-white rounded-2xl p-4 shadow-sm border border-saffron-100/70 hover:shadow-xl hover:border-saffron-300 transition-all flex flex-col group relative"
            >
              {/* Age & Category Badges */}
              <div className="flex items-center justify-between mb-3 text-xs">
                <span className="bg-golden-100 text-golden-800 font-bold px-2.5 py-0.5 rounded-full">
                  {book.category}
                </span>
                <span className="bg-warm-100 text-warm-700 font-medium px-2 py-0.5 rounded-md">
                  {book.ageGroup}
                </span>
              </div>

              {/* Book Cover Container */}
              <Link href={`/books/${book.slug}`} className="block">
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden mb-4 bg-gradient-to-tr from-saffron-50 to-golden-100 border border-saffron-100 shadow-inner group-hover:shadow-md transition-shadow">
                  <Image
                    src={book.coverImage}
                    alt={book.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  
                  {/* Rating badge */}
                  <div className="absolute bottom-2 right-2 bg-warm-900/90 backdrop-blur-sm text-golden-400 text-xs font-bold px-2 py-1 rounded-lg flex items-center gap-1 shadow">
                    <Star className="w-3.5 h-3.5 fill-golden-400" />
                    {book.rating}
                  </div>
                </div>
              </Link>

              {/* Title and Author */}
              <Link href={`/books/${book.slug}`}>
                <h3 className="font-bold text-base font-heading text-warm-900 line-clamp-1 group-hover:text-saffron-600 transition-colors mb-1">
                  {book.title}
                </h3>
              </Link>
              <p className="text-xs text-warm-500 mb-2 font-medium">By {book.author}</p>
              
              <p className="text-xs text-warm-600 line-clamp-2 leading-relaxed mb-4 flex-grow">
                {book.description}
              </p>

              {/* Specs */}
              <div className="text-[11px] text-warm-500 flex items-center justify-between mb-4 pt-2 border-t border-warm-100">
                <span>{book.pages} Pages • PDF</span>
                <span className="font-bold text-saffron-600">{(book.downloadCount || 0).toLocaleString()}+ Downloads</span>
              </div>

              {/* Download CTA Button */}
              <button
                onClick={() => handleDownload(book)}
                disabled={downloadingId === book.id}
                className="w-full py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer bg-gradient-to-r from-saffron-500 to-golden-500 hover:from-saffron-600 hover:to-golden-600 text-white shadow-sm hover:shadow active:scale-95 disabled:opacity-75"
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
                    <Download className="w-4 h-4" />
                    <span>Download Free E-Book</span>
                  </>
                )}
              </button>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Books CTA */}
        <div className="mt-14 text-center flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            asChild
            size="lg"
            className="font-bold text-base shadow-warm px-8 rounded-2xl hover:scale-105 transition-transform"
          >
            <Link href="/books">
              <BookMarked className="w-5 h-5" />
              Browse Entire Books Library ({liveBooks.length}+ Titles)
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
