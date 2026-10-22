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
  const [activeTab, setActiveTab] = useState<"reader" | "editorial" | "contents">("reader");
  const timersRef = useRef<NodeJS.Timeout[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  // Dynamic or authentic magazine preview pages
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
          { pageNum: 4, title: "Feature Story: Eco Vinayaka Workshop", image: "/images/act-clay-ganesha.jpg" },
        ];

  const totalSimulatedPages = readerPages.length;

  const nextPage = () => {
    setCurrentPage((p) => Math.min(p + 1, totalSimulatedPages));
  };

  const prevPage = () => {
    setCurrentPage((p) => Math.max(p - 1, 1));
  };

  // Keyboard navigation for smooth flipbook experience
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeTab !== "reader") return;
      if (e.key === "ArrowRight") nextPage();
      if (e.key === "ArrowLeft") prevPage();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeTab]);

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
          <Link href="/magazines" className="hover:text-saffron-600">Magazines</Link>
          <span>/</span>
          <span className="text-saffron-700 font-bold">Issue #{magazine.issueNumber}</span>
        </div>

        {/* Top Header & Actions */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-saffron-200/80 shadow-sm mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-saffron-100 text-saffron-800 text-xs font-bold mb-2">
              <Calendar className="w-3.5 h-3.5 text-saffron-600" />
              {magazine.monthYear} Edition • Issue #{magazine.issueNumber}
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold font-heading text-warm-900 leading-tight">
              {magazine.title}
            </h1>
            <p className="text-sm text-warm-500 font-medium mt-1">
              Theme: <span className="text-saffron-700 font-bold">{magazine.theme}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <button
              onClick={handleShare}
              className="p-3 rounded-2xl border border-warm-200 hover:bg-warm-50 text-warm-700 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span>{copiedLink ? "Link Copied!" : "Share Issue"}</span>
            </button>

            <button
              onClick={handleDownload}
              disabled={isDownloading}
              className="py-3 px-5 rounded-2xl font-bold text-xs sm:text-sm bg-gradient-to-r from-saffron-500 to-golden-500 hover:from-saffron-600 hover:to-golden-600 text-white shadow-warm flex items-center gap-2 transition-all cursor-pointer active:scale-95 disabled:opacity-75"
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
                  <Download className="w-4 h-4" />
                  <span>Download Full PDF ({magazine.pagesCount} Pages)</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Tab Navigation (Digital Reader vs Editorial Messages vs Table of Contents) */}
        <div className="flex items-center gap-2 mb-6 border-b border-warm-200 pb-2 overflow-x-auto">
          <button
            onClick={() => setActiveTab("reader")}
            className={`py-2 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeTab === "reader"
                ? "bg-saffron-500 text-white shadow-sm"
                : "text-warm-600 hover:bg-warm-100"
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Interactive Reader
          </button>
          <button
            onClick={() => setActiveTab("editorial")}
            className={`py-2 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeTab === "editorial"
                ? "bg-saffron-500 text-white shadow-sm"
                : "text-warm-600 hover:bg-warm-100"
            }`}
          >
            <Users className="w-4 h-4" />
            Founder & Editor Notes
          </button>
          <button
            onClick={() => setActiveTab("contents")}
            className={`py-2 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeTab === "contents"
                ? "bg-saffron-500 text-white shadow-sm"
                : "text-warm-600 hover:bg-warm-100"
            }`}
          >
            <Layers className="w-4 h-4" />
            Table of Contents
          </button>
        </div>

        {/* TAB 1: INTERACTIVE DIGITAL READER */}
        {activeTab === "reader" && (
          <div className="bg-warm-900 rounded-3xl p-4 sm:p-8 shadow-2xl border-4 border-warm-800 text-white">
            {/* Viewer Toolbar */}
            <div className="flex items-center justify-between pb-4 border-b border-warm-800 text-xs sm:text-sm text-warm-300">
              <span className="font-mono">
                Page {currentPage} of {totalSimulatedPages} (Full edition {magazine.pagesCount} pages)
              </span>
              <div className="flex items-center gap-2">
                <span className="hidden sm:inline text-warm-400 text-xs">Use arrows or buttons to flip</span>
              </div>
            </div>

            {/* Page Display Area */}
            <div className="relative aspect-[3/4] max-w-xl mx-auto my-6 bg-white rounded-2xl overflow-hidden shadow-2xl border-2 border-warm-700 flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPage}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={readerPages[currentPage - 1]?.image || magazine.coverImage}
                    alt={`Page ${currentPage}`}
                    fill
                    className="object-contain bg-warm-950"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Page Navigation Controls */}
            <div className="flex items-center justify-center gap-4 pt-4 border-t border-warm-800">
              <button
                onClick={prevPage}
                disabled={currentPage === 1}
                className="py-2.5 px-5 rounded-xl bg-warm-800 hover:bg-warm-700 text-white font-bold text-xs sm:text-sm flex items-center gap-1.5 transition-all disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous Page
              </button>

              {/* Page dots */}
              <div className="flex items-center gap-2">
                {readerPages.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentPage(idx + 1)}
                    aria-label={`Go to page ${idx + 1}`}
                    className={`w-3 h-3 rounded-full transition-all cursor-pointer ${
                      currentPage === idx + 1 ? "bg-saffron-500 scale-125" : "bg-warm-700 hover:bg-warm-600"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextPage}
                disabled={currentPage === totalSimulatedPages}
                className="py-2.5 px-5 rounded-xl bg-saffron-500 hover:bg-saffron-600 text-white font-bold text-xs sm:text-sm flex items-center gap-1.5 transition-all disabled:opacity-40 cursor-pointer"
              >
                Next Page
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: FOUNDER & EDITORIAL NOTES */}
        {activeTab === "editorial" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Director's Message */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-saffron-200 shadow-sm">
              <div className="flex items-center gap-4 mb-5">
                <div className="relative w-16 h-16 rounded-2xl overflow-hidden border-2 border-saffron-300">
                  <Image src="/images/founder-parijatha.jpeg" alt="Mrs. Parijatha" fill className="object-cover" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-warm-900">Mrs. Parijatha Venkata Narendra</h3>
                  <p className="text-xs text-saffron-600 font-bold uppercase">Director & Founder Message</p>
                </div>
              </div>
              <h4 className="font-bold text-base text-warm-800 mb-3">
                {magazine.issueNumber === 8 ? "Teachers Day & Eco Friendly Vinayaka" : `${magazine.title} — Foundation Vision`}
              </h4>
              <p className="text-xs sm:text-sm text-warm-700 leading-relaxed space-y-3">
                {magazine.issueNumber === 8 ? (
                  <>&ldquo;As we celebrate Teachers Day, let us also embrace the spirit of eco-friendly Vinayaka Chaturthi. This year, choose a clay Vinayaka — lovingly shaped from natural clay, free from harmful plaster of Paris or chemical colours. Introducing our children to eco-friendly Bappa is a beautiful way to teach them values of sustainability, respect for nature, and mindful celebrations.&rdquo;</>
                ) : (
                  <>&ldquo;Every issue of Prerana is born from our deep dedication to rural and underprivileged children. With {magazine.title}, our mission continues: nurturing curious young minds with vibrant stories, cultural roots, and creative values that empower children to dream big and build a brighter tomorrow.&rdquo;</>
                )}
              </p>
            </div>

            {/* Editor's Letter */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-golden-200 shadow-sm">
              <div className="flex items-center gap-4 mb-5">
                <div className="relative w-16 h-16 rounded-2xl overflow-hidden border-2 border-golden-300">
                  <Image src="/images/editor-nareshkumar.jpeg" alt="G. Nareshkumar" fill className="object-cover" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-warm-900">G. Nareshkumar</h3>
                  <p className="text-xs text-golden-600 font-bold uppercase">Editor in Chief Letter</p>
                </div>
              </div>
              <h4 className="font-bold text-base text-warm-800 mb-3">
                {magazine.issueNumber === 8 ? "Dear Young Readers — \u201CMy First Guru\u201D" : `Editorial Note: ${magazine.title}`}
              </h4>
              <p className="text-xs sm:text-sm text-warm-700 leading-relaxed">
                {magazine.issueNumber === 8 ? (
                  <>&ldquo;A guru isn&apos;t only a teacher in the classroom. It can be your mother who teaches you kindness, your grandpa who tells you stories, or even Lord Ganesha who reminds us to be wise, gentle, and brave. Just as Lord Ganesha is the remover of obstacles, our teachers help remove doubts and grow within courage.&rdquo;</>
                ) : (
                  <>&ldquo;Dear Young Readers, dive into this edition with boundless curiosity! From science wonders and cultural lore to creative puzzles, each page has been crafted to spark your imagination and celebrate the limitless potential within every child.&rdquo;</>
                )}
              </p>
            </div>
          </div>
        )}

        {/* TAB 3: TABLE OF CONTENTS & HIGHLIGHTS */}
        {activeTab === "contents" && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-warm-200 shadow-sm">
            <h3 className="text-xl font-bold font-heading text-warm-900 mb-6">
              Table of Contents & Story Lineup
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {magazine.tableOfContents && magazine.tableOfContents.length > 0 ? (
                magazine.tableOfContents.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-cream-50/70 border border-saffron-100 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-lg bg-saffron-500 text-white font-bold text-xs flex items-center justify-center">
                        {item.page}
                      </span>
                      <div>
                        <h4 className="font-bold text-sm text-warm-900">{item.title}</h4>
                        <span className="text-[11px] text-warm-500 font-medium">{item.category}</span>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold text-saffron-600">p. {item.page}</span>
                  </div>
                ))
              ) : (
                <div className="col-span-2 p-8 text-center bg-cream-50/50 rounded-2xl border border-warm-100 text-warm-500 text-sm">
                  Complete table of contents is available in the downloadable PDF edition.
                </div>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
