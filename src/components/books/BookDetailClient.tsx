"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Download,
  Star,
  BookOpen,
  CheckCircle2,
  Share2,
  Sparkles,
  ArrowLeft,
  FileText,
  Clock,
  Globe2,
  GraduationCap,
} from "lucide-react";
import { Book } from "@/data";
import { useLiveBooks } from "@/lib/live-data";
import { Button } from "@/components/ui/Button";

interface Props {
  book: Book;
  relatedBooks: Book[];
}

export function BookDetailClient({ book: initialBook, relatedBooks }: Props) {
  const liveBooks = useLiveBooks();
  const book = liveBooks.find((b) => b.id === initialBook.id || b.slug === initialBook.slug) || initialBook;

  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const timersRef = useRef<NodeJS.Timeout[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  const handleDownload = () => {
    setIsDownloading(true);
    const t1 = setTimeout(() => {
      setIsDownloading(false);
      setDownloadSuccess(true);
      
      const link = document.createElement("a");
      link.href = book.downloadUrl;
      link.setAttribute("download", `${book.slug}.pdf`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      const t2 = setTimeout(() => setDownloadSuccess(false), 4000);
      timersRef.current.push(t2);
    }, 700);
    timersRef.current.push(t1);
  };

  const handleShare = () => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard
        .writeText(window.location.href)
        .then(() => {
          setCopiedLink(true);
          const t3 = setTimeout(() => setCopiedLink(false), 3000);
          timersRef.current.push(t3);
        })
        .catch(() => {});
    }
  };

  return (
    <div className="pt-28 md:pt-32 pb-24 bg-gradient-to-b from-cream-50 via-white to-amber-50/20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs font-semibold text-warm-500 mb-6">
          <Link href="/" className="hover:text-saffron-600">Home</Link>
          <span>/</span>
          <Link href="/books" className="hover:text-saffron-600">Books</Link>
          <span>/</span>
          <span className="text-saffron-700 font-bold">{book.title}</span>
        </div>

        {/* Main Book Card Showcase */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-saffron-200 shadow-sm mb-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Big Book Cover */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative aspect-[3/4] w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl border-4 border-amber-100 bg-gradient-to-tr from-saffron-100 to-golden-100 mb-6">
              <Image
                src={book.coverImage}
                alt={book.title}
                fill
                className="object-cover"
                priority
              />
              
              {/* Category pill */}
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-saffron-800 shadow">
                {book.category}
              </div>
            </div>

            {/* Quick stats ribbon */}
            <div className="flex items-center justify-around w-full max-w-sm bg-cream-50 rounded-2xl p-4 border border-saffron-100 text-center text-xs">
              <div>
                <span className="block text-warm-400 text-[10px] uppercase font-bold">Rating</span>
                <span className="font-bold text-warm-900 flex items-center justify-center gap-0.5 text-sm">
                  <Star className="w-4 h-4 fill-golden-500 text-golden-500" />
                  {book.rating} / 5
                </span>
              </div>
              <div className="w-px h-8 bg-warm-200" />
              <div>
                <span className="block text-warm-400 text-[10px] uppercase font-bold">Downloads</span>
                <span className="font-bold text-saffron-700 text-sm">{(book.downloadCount || 0).toLocaleString()}+</span>
              </div>
              <div className="w-px h-8 bg-warm-200" />
              <div>
                <span className="block text-warm-400 text-[10px] uppercase font-bold">Pages</span>
                <span className="font-bold text-warm-900 text-sm">{book.pages}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Information & Download Action */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-golden-100 text-golden-900 text-xs font-bold w-fit mb-3">
              <Sparkles className="w-3.5 h-3.5 text-golden-600 fill-golden-500" />
              Recommended for {book.ageGroup}
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold font-heading text-warm-900 leading-tight mb-2">
              {book.title}
            </h1>

            <p className="text-sm font-medium text-warm-500 mb-6">
              Written by <strong className="text-warm-800">{book.author}</strong> • Published by Prerana Shiksha Foundation
            </p>

            <div className="space-y-4 text-warm-700 text-sm sm:text-base leading-relaxed mb-8">
              <p>{book.description}</p>
            </div>

            {/* Learning Outcomes Checklist */}
            <div className="bg-amber-50/80 rounded-2xl p-5 border border-amber-200/60 mb-8">
              <h3 className="font-bold text-sm text-saffron-800 flex items-center gap-1.5 mb-3">
                <GraduationCap className="w-4 h-4" />
                Key Learning Outcomes & Skills
              </h3>
              <ul className="space-y-2">
                {(book.learningOutcomes || []).map((outcome, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-warm-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Specifications Details Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs mb-8">
              <div className="p-3 bg-warm-50 rounded-xl border border-warm-100">
                <span className="text-warm-400 block mb-0.5 font-medium">Format</span>
                <span className="font-bold text-warm-800">PDF E-Book</span>
              </div>
              <div className="p-3 bg-warm-50 rounded-xl border border-warm-100">
                <span className="text-warm-400 block mb-0.5 font-medium">File Size</span>
                <span className="font-bold text-warm-800">{book.fileSize}</span>
              </div>
              <div className="p-3 bg-warm-50 rounded-xl border border-warm-100">
                <span className="text-warm-400 block mb-0.5 font-medium">Language</span>
                <span className="font-bold text-warm-800">{book.language}</span>
              </div>
            </div>

            {/* CTA Buttons Bar */}
            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-warm-100">
              <button
                onClick={handleDownload}
                disabled={isDownloading}
                className="flex-grow py-4 px-8 rounded-2xl font-bold text-sm sm:text-base bg-gradient-to-r from-saffron-500 to-golden-500 hover:from-saffron-600 hover:to-golden-600 text-white shadow-warm flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-95 disabled:opacity-75"
              >
                {isDownloading ? (
                  <span>Generating Secure PDF...</span>
                ) : downloadSuccess ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-white" />
                    <span>Download Complete! Enjoy Reading.</span>
                  </>
                ) : (
                  <>
                    <Download className="w-5 h-5" />
                    <span>Download Free E-Book ({book.fileSize})</span>
                  </>
                )}
              </button>

              <button
                onClick={handleShare}
                className="p-4 rounded-2xl border border-warm-200 hover:bg-warm-50 text-warm-700 font-bold text-sm flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                <span>{copiedLink ? "Copied!" : "Share"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Related Books Showcase */}
        {relatedBooks.length > 0 && (
          <div>
            <h3 className="text-2xl font-bold font-heading text-warm-900 mb-6">
              More Free Books in {book.category}
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedBooks.map((rb) => (
                <Link
                  key={rb.id}
                  href={`/books/${rb.slug}`}
                  className="bg-white rounded-2xl p-4 border border-saffron-100 hover:shadow-lg hover:border-saffron-300 transition-all flex items-center gap-4 group"
                >
                  <div className="relative w-16 aspect-[3/4] rounded-xl overflow-hidden bg-amber-50 shrink-0">
                    <Image src={rb.coverImage} alt={rb.title} fill className="object-cover" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-warm-900 group-hover:text-saffron-600 transition-colors line-clamp-1">
                      {rb.title}
                    </h4>
                    <p className="text-xs text-warm-500">By {rb.author}</p>
                    <span className="text-[11px] font-bold text-saffron-600 mt-1 inline-block">
                      {(rb.downloadCount || 0).toLocaleString()}+ Downloads
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
