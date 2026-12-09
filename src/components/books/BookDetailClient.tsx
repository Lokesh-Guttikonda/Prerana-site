"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Download,
  Star,
  CheckCircle2,
  Share2,
  Sparkles,
  GraduationCap,
} from "lucide-react";
import { Book } from "@/data";
import { useLiveBooks } from "@/lib/live-data";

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
    }, 650);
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
    <div className="pt-28 md:pt-32 pb-24 bg-gradient-to-b from-sage-100/60 via-ivory-50 to-ivory-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-xs font-semibold text-warm-500 mb-6">
          <Link href="/" className="hover:text-forest-700">Home</Link>
          <span>/</span>
          <Link href="/books" className="hover:text-forest-700">Books</Link>
          <span>/</span>
          <span className="text-forest-800 font-bold">{book.title}</span>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-sage-200 shadow-xs mb-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Cover Column */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative aspect-[3/4] w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl border-2 border-sage-200 bg-sage-50 mb-6">
              <Image
                src={book.coverImage}
                alt={book.title}
                fill
                className="object-cover"
                priority
              />

              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-forest-800 shadow border border-sage-200">
                {book.category}
              </div>
            </div>

            <div className="flex items-center justify-around w-full max-w-sm bg-sage-50 rounded-2xl p-4 border border-sage-200 text-center text-xs">
              <div>
                <span className="block text-warm-500 text-[10px] uppercase font-bold">Rating</span>
                <span className="font-bold text-forest-950 flex items-center justify-center gap-0.5 text-sm">
                  <Star className="w-4 h-4 fill-diya-500 text-diya-500" />
                  {book.rating} / 5
                </span>
              </div>
              <div className="w-px h-8 bg-sage-200" />
              <div>
                <span className="block text-warm-500 text-[10px] uppercase font-bold">Downloads</span>
                <span className="font-bold text-forest-800 text-sm">{(book.downloadCount || 0).toLocaleString()}+</span>
              </div>
              <div className="w-px h-8 bg-sage-200" />
              <div>
                <span className="block text-warm-500 text-[10px] uppercase font-bold">Pages</span>
                <span className="font-bold text-forest-950 text-sm">{book.pages}</span>
              </div>
            </div>
          </div>

          {/* Right Information Column */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sage-100 text-forest-800 text-xs font-bold w-fit mb-3 border border-sage-200">
              <Sparkles className="w-3.5 h-3.5 text-diya-500" />
              Recommended for {book.ageGroup}
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold font-heading text-forest-950 leading-tight mb-2">
              {book.title}
            </h1>

            <p className="text-sm font-medium text-warm-500 mb-6">
              Written by <strong className="text-forest-900">{book.author}</strong> • Published by Prerana Shiksha Foundation
            </p>

            <div className="space-y-4 text-warm-700 text-sm sm:text-base leading-relaxed mb-8">
              <p>{book.description}</p>
            </div>

            <div className="bg-sage-50 rounded-2xl p-5 border border-sage-200 mb-8">
              <h3 className="font-bold text-sm text-forest-900 flex items-center gap-1.5 mb-3">
                <GraduationCap className="w-4 h-4 text-forest-700" />
                Key Learning Outcomes &amp; Skills
              </h3>
              <ul className="space-y-2">
                {(book.learningOutcomes || []).map((outcome, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-warm-800 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-forest-600 shrink-0 mt-0.5" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs mb-8">
              <div className="p-3 bg-ivory-100 rounded-xl border border-sage-200">
                <span className="text-warm-500 block mb-0.5 font-medium">Format</span>
                <span className="font-bold text-forest-950">PDF E-Book</span>
              </div>
              <div className="p-3 bg-ivory-100 rounded-xl border border-sage-200">
                <span className="text-warm-500 block mb-0.5 font-medium">File Size</span>
                <span className="font-bold text-forest-950">{book.fileSize}</span>
              </div>
              <div className="p-3 bg-ivory-100 rounded-xl border border-sage-200">
                <span className="text-warm-500 block mb-0.5 font-medium">Language</span>
                <span className="font-bold text-forest-950">{book.language}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-sage-100">
              <button
                onClick={handleDownload}
                disabled={isDownloading}
                className="flex-grow py-4 px-8 rounded-xl font-bold text-sm sm:text-base btn-forest-primary flex items-center justify-center gap-2 cursor-pointer active:scale-95 disabled:opacity-75"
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
                    <Download className="w-5 h-5 text-diya-300" />
                    <span>Download Free E-Book ({book.fileSize})</span>
                  </>
                )}
              </button>

              <button
                onClick={handleShare}
                className="p-4 rounded-xl border border-sage-200 hover:bg-sage-50 text-forest-800 font-bold text-sm flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                <span>{copiedLink ? "Copied!" : "Share"}</span>
              </button>
            </div>
          </div>
        </div>

        {relatedBooks.length > 0 && (
          <div>
            <h3 className="text-2xl font-bold font-heading text-forest-950 mb-6">
              More Free Books in {book.category}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedBooks.map((rb) => (
                <Link
                  key={rb.id}
                  href={`/books/${rb.slug}`}
                  className="botanical-card p-4 flex items-center gap-4 group"
                >
                  <div className="relative w-16 aspect-[3/4] rounded-xl overflow-hidden bg-sage-50 shrink-0 border border-sage-200">
                    <Image src={rb.coverImage} alt={rb.title} fill className="object-cover" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-forest-950 group-hover:text-forest-700 transition-colors line-clamp-1">
                      {rb.title}
                    </h4>
                    <p className="text-xs text-warm-500">By {rb.author}</p>
                    <span className="text-[11px] font-bold text-forest-700 mt-1 inline-block">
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
