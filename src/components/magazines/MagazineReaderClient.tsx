"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  BookOpen,
  Download,
  ChevronLeft,
  ChevronRight,
  Share2,
  CheckCircle2,
  Calendar,
  Layers,
  Users,
  ZoomIn,
  X,
} from "lucide-react";
import { Magazine } from "@/data";
import { useLiveMagazines } from "@/lib/live-data";

interface Props {
  magazine: Magazine;
}

export function MagazineReaderClient({ magazine: initialMag }: Props) {
  const liveMagazines = useLiveMagazines();
  const magazine = liveMagazines.find((m) => m.id === initialMag.id || m.slug === initialMag.slug) || initialMag;

  const [currentPage, setCurrentPage] = useState(1);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"reader" | "editorial" | "contents">("reader");
  const timersRef = useRef<NodeJS.Timeout[]>([]);

  useEffect(() => {
    if (!isZoomOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsZoomOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isZoomOpen]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  const readerPages =
    magazine.previewPages && magazine.previewPages.length > 0
      ? magazine.previewPages.map((img, idx) => ({
          pageNum: idx + 1,
          title:
            magazine.tableOfContents && magazine.tableOfContents[idx]
              ? magazine.tableOfContents[idx].title
              : `Page ${idx + 1}`,
          image: img,
        }))
      : [
          { pageNum: 1, title: "Cover Page", image: magazine.coverImage },
          { pageNum: 2, title: "Director's Message - Mrs. Parijatha", image: "/images/founder-parijatha.jpeg" },
          { pageNum: 3, title: "Editor's Letter - G. Nareshkumar", image: "/images/editor-nareshkumar.jpeg" },
          { pageNum: 4, title: "Feature Story: Eco Vinayaka Workshop", image: "/images/act-clay-workshop-formal.jpg" },
        ];

  const totalSimulatedPages = readerPages.length;

  const nextPage = () => setCurrentPage((p) => Math.min(p + 1, totalSimulatedPages));
  const prevPage = () => setCurrentPage((p) => Math.max(p - 1, 1));

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeTab !== "reader") return;
      if (e.key === "ArrowRight") setCurrentPage((p) => Math.min(p + 1, totalSimulatedPages));
      if (e.key === "ArrowLeft") setCurrentPage((p) => Math.max(p - 1, 1));
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeTab, totalSimulatedPages]);

  const handleDownload = () => {
    setIsDownloading(true);
    const t1 = setTimeout(() => {
      setIsDownloading(false);
      setDownloadSuccess(true);

      const link = document.createElement("a");
      link.href = magazine.pdfUrl;
      link.setAttribute("download", `${magazine.slug}.pdf`);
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
          <Link href="/magazines" className="hover:text-forest-700">Magazines</Link>
          <span>/</span>
          <span className="text-forest-800 font-bold">Issue #{magazine.issueNumber}</span>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sage-200 shadow-xs mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sage-100 text-forest-800 text-xs font-bold mb-2 border border-sage-200">
              <Calendar className="w-3.5 h-3.5 text-forest-700" />
              {magazine.monthYear} Edition • Issue #{magazine.issueNumber}
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold font-heading text-forest-950 leading-tight">
              {magazine.title}
            </h1>
            <p className="text-sm text-warm-500 font-medium mt-1">
              Theme: <span className="text-forest-800 font-bold">{magazine.theme}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <button
              onClick={handleShare}
              className="p-3 rounded-xl border border-sage-200 hover:bg-sage-50 text-forest-800 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span>{copiedLink ? "Link Copied!" : "Share Issue"}</span>
            </button>

            <button
              onClick={handleDownload}
              disabled={isDownloading}
              className="py-3 px-5 rounded-xl font-bold text-xs sm:text-sm btn-forest-primary flex items-center gap-2 cursor-pointer active:scale-95 disabled:opacity-75"
            >
              {isDownloading ? (
                <span>Downloading PDF...</span>
              ) : downloadSuccess ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-white" />
                  <span>PDF Downloaded!</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 text-diya-300" />
                  <span>Download Full PDF ({magazine.pagesCount} Pages)</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 mb-6 border-b border-sage-200 pb-2 overflow-x-auto">
          <button
            onClick={() => setActiveTab("reader")}
            className={`py-2 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeTab === "reader" ? "bg-forest-700 text-white shadow-xs" : "text-warm-600 hover:bg-sage-100"
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Interactive Reader
          </button>
          <button
            onClick={() => setActiveTab("editorial")}
            className={`py-2 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeTab === "editorial" ? "bg-forest-700 text-white shadow-xs" : "text-warm-600 hover:bg-sage-100"
            }`}
          >
            <Users className="w-4 h-4" />
            Founder &amp; Editor Notes
          </button>
          <button
            onClick={() => setActiveTab("contents")}
            className={`py-2 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeTab === "contents" ? "bg-forest-700 text-white shadow-xs" : "text-warm-600 hover:bg-sage-100"
            }`}
          >
            <Layers className="w-4 h-4" />
            Table of Contents
          </button>
        </div>

        {activeTab === "reader" && (
          <div className="bg-forest-950 rounded-3xl p-4 sm:p-8 shadow-2xl border border-forest-800 text-white">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10 text-xs sm:text-sm text-forest-200">
              <span className="font-mono">
                Page {currentPage} of {totalSimulatedPages} — {readerPages[currentPage - 1]?.title || `Spread ${currentPage}`}
              </span>
              <div className="flex items-center gap-3">
                <span className="hidden sm:inline text-forest-300 text-xs">Use arrow keys or click image to zoom</span>
                <button
                  type="button"
                  onClick={() => setIsZoomOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold cursor-pointer transition-colors"
                >
                  <ZoomIn className="w-3.5 h-3.5 text-diya-300" />
                  <span>Full Screen</span>
                </button>
              </div>
            </div>

            <div
              onClick={() => setIsZoomOpen(true)}
              title="Click to inspect page full screen"
              className="relative aspect-[3/4] max-w-xl mx-auto my-6 bg-white rounded-2xl overflow-hidden shadow-2xl border border-white/15 flex items-center justify-center cursor-zoom-in group"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPage}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.28 }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={readerPages[currentPage - 1]?.image || magazine.coverImage}
                    alt={`Page ${currentPage}`}
                    fill
                    className="object-contain bg-forest-950 group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </motion.div>
              </AnimatePresence>
              <span className="absolute bottom-3 right-3 bg-forest-900/85 text-white text-[11px] font-bold px-3 py-1.5 rounded-full flex items-center gap-1 shadow-md">
                <ZoomIn className="w-3.5 h-3.5 text-diya-300" />
                <span>Zoom Page</span>
              </span>
            </div>

            <div className="flex items-center justify-center gap-4 pt-4 border-t border-white/10">
              <button
                onClick={prevPage}
                disabled={currentPage === 1}
                className="py-2.5 px-5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm flex items-center gap-1.5 transition-all disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous Page
              </button>

              <div className="flex items-center gap-2">
                {readerPages.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentPage(idx + 1)}
                    aria-label={`Go to page ${idx + 1}`}
                    className={`w-3 h-3 rounded-full transition-all cursor-pointer ${
                      currentPage === idx + 1 ? "bg-diya-400 scale-125" : "bg-white/25 hover:bg-white/45"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextPage}
                disabled={currentPage === totalSimulatedPages}
                className="py-2.5 px-5 rounded-xl bg-white text-forest-950 hover:bg-diya-100 font-bold text-xs sm:text-sm flex items-center gap-1.5 transition-all disabled:opacity-40 cursor-pointer"
              >
                Next Page
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {activeTab === "editorial" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            <div className="botanical-card p-6 sm:p-8">
              <div className="flex items-center gap-4 mb-5">
                <div className="relative w-16 h-16 rounded-2xl overflow-hidden border-2 border-white ring-1 ring-sage-200 shrink-0 bg-[#F8F5EF]">
                  <Image src="/images/founder-parijatha-portrait.jpg" alt="Mrs. Parijatha" fill sizes="64px" className="object-cover object-top" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-forest-950 font-heading">Mrs. Parijatha Venkata Narendra</h3>
                  <p className="text-xs text-forest-700 font-bold uppercase">Director &amp; Founder Message</p>
                </div>
              </div>
              <h4 className="font-bold text-base text-forest-900 mb-3">
                {magazine.issueNumber === 8 ? "Teachers Day & Eco Friendly Vinayaka" : `${magazine.title} — Foundation Vision`}
              </h4>
              <p className="text-xs sm:text-sm text-warm-700 leading-relaxed">
                {magazine.issueNumber === 8 ? (
                  <>&ldquo;As we celebrate Teachers Day, let us also embrace the spirit of eco-friendly Vinayaka Chaturthi. Choose a clay Vinayaka lovingly shaped from natural clay, free from plaster of Paris or chemical colours — teaching our children sustainability and mindful celebration.&rdquo;</>
                ) : (
                  <>&ldquo;Every issue of Prerana is born from our dedication to rural and underprivileged children. With {magazine.title}, our mission continues: nurturing curious young minds with vibrant stories, cultural roots, and creative values.&rdquo;</>
                )}
              </p>
            </div>

            <div className="botanical-card p-6 sm:p-8">
              <div className="flex items-center gap-4 mb-5">
                <div className="relative w-16 h-16 rounded-2xl overflow-hidden border-2 border-white ring-1 ring-sage-200 shrink-0 bg-[#F8F5EF]">
                  <Image src="/images/editor-nareshkumar-portrait.jpg" alt="G. Nareshkumar" fill sizes="64px" className="object-cover object-top" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-forest-950 font-heading">G. Nareshkumar</h3>
                  <p className="text-xs text-diya-700 font-bold uppercase">Editor-in-Chief Letter</p>
                </div>
              </div>
              <h4 className="font-bold text-base text-forest-900 mb-3">
                {magazine.issueNumber === 8 ? "Dear Young Readers — \u201CMy First Guru\u201D" : `Editorial Note: ${magazine.title}`}
              </h4>
              <p className="text-xs sm:text-sm text-warm-700 leading-relaxed">
                {magazine.issueNumber === 8 ? (
                  <>&ldquo;A guru isn&apos;t only a teacher in the classroom. It can be your mother who teaches you kindness, your grandpa who tells you stories, or wisdom inspiring us to be gentle and brave every morning.&rdquo;</>
                ) : (
                  <>&ldquo;Dear Young Readers, dive into this edition with boundless curiosity! From science wonders and cultural heritage to puzzles, each page was crafted to celebrate your imagination.&rdquo;</>
                )}
              </p>
            </div>
          </div>
        )}

        {activeTab === "contents" && (
          <div className="botanical-card p-6 sm:p-8">
            <h3 className="text-xl font-bold font-heading text-forest-950 mb-6">
              Table of Contents &amp; Story Lineup
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {magazine.tableOfContents && magazine.tableOfContents.length > 0 ? (
                magazine.tableOfContents.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-sage-50 border border-sage-200 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-lg bg-forest-700 text-white font-bold text-xs flex items-center justify-center">
                        {item.page}
                      </span>
                      <div>
                        <h4 className="font-bold text-sm text-forest-950">{item.title}</h4>
                        <span className="text-[11px] text-warm-500 font-medium">{item.category}</span>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold text-forest-700">p. {item.page}</span>
                  </div>
                ))
              ) : (
                <div className="col-span-2 p-8 text-center bg-sage-50 rounded-2xl border border-sage-200 text-warm-600 text-sm">
                  Complete table of contents is available inside the downloadable PDF edition.
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Fullscreen Page Zoom Modal */}
      {isZoomOpen && (
        <div
          className="fixed inset-0 z-50 bg-forest-950/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsZoomOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${magazine.title} Page ${currentPage}`}
            className="relative max-w-3xl w-full bg-white rounded-3xl p-3 sm:p-4 shadow-2xl border border-sage-200"
          >
            <div className="flex items-center justify-between px-2 pb-2">
              <h4 className="font-bold font-heading text-sm sm:text-base text-forest-950 truncate pr-4">
                {magazine.title} — Page {currentPage}: {readerPages[currentPage - 1]?.title}
              </h4>
              <button
                onClick={() => setIsZoomOpen(false)}
                className="p-2 rounded-full bg-sage-100 hover:bg-sage-200 text-forest-900 cursor-pointer shrink-0"
                aria-label="Close page zoom"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative w-full h-[80vh] rounded-2xl overflow-hidden bg-forest-950">
              <Image
                src={readerPages[currentPage - 1]?.image || magazine.coverImage}
                alt={`Page ${currentPage}`}
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
