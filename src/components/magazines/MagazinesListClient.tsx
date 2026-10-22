"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search, BookOpen, Sparkles, Download, Eye, Calendar, Layers, ArrowRight } from "lucide-react";
import { MAGAZINES, Magazine } from "@/data";
import { useLiveMagazines } from "@/lib/live-data";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function MagazinesListClient() {
  const magazines = useLiveMagazines(MAGAZINES);
  const searchParams = useSearchParams();
  const segmentFromUrl = searchParams.get("segment");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSegment, setSelectedSegment] = useState<string>("all");

  useEffect(() => {
    if (segmentFromUrl) {
      setSelectedSegment(segmentFromUrl);
    }
  }, [segmentFromUrl]);

  const filteredMagazines = magazines.filter((mag) => {
    // Segment filter
    if (selectedSegment !== "all") {
      if (selectedSegment === "special" && !mag.isSpecialEdition && mag.segment !== "special") return false;
      if (selectedSegment !== "special" && mag.segment !== selectedSegment) return false;
    }

    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      mag.title.toLowerCase().includes(q) ||
      mag.theme.toLowerCase().includes(q) ||
      mag.description.toLowerCase().includes(q)
    );
  });

  const latestIssue = magazines[0] || MAGAZINES[0];

  return (
    <div className="pt-28 pb-24 bg-gradient-to-b from-cream-50 via-white to-amber-50/30 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-saffron-100 border border-saffron-200 text-saffron-800 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-golden-500 fill-golden-400" />
            Digital Publication Hub
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-warm-900 leading-tight mb-4">
            Prerana Digital Magazine Archive
          </h1>
          <p className="text-lg text-warm-600 leading-relaxed">
            Every month, we publish exciting editions filled with interactive stories, moral values, STEM crafts, and young student contributions.
          </p>
        </div>

        {/* Featured Latest Issue Spotlight Banner */}
        {latestIssue && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16 bg-gradient-to-r from-saffron-600 via-saffron-500 to-golden-500 rounded-3xl p-6 sm:p-8 md:p-12 text-white shadow-xl relative overflow-hidden flex flex-col lg:flex-row items-center gap-8 lg:gap-12"
          >
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />

            {/* Spotlight Cover */}
            <div className="relative w-48 sm:w-60 md:w-72 aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border-4 border-white/30 shrink-0">
              <Image
                src={latestIssue.coverImage}
                alt={latestIssue.title}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute top-3 left-3 bg-white/95 text-saffron-800 text-xs font-bold px-3 py-1 rounded-full shadow">
                LATEST EDITION
              </div>
            </div>

            {/* Spotlight Info */}
            <div className="flex flex-col text-center lg:text-left z-10 flex-grow">
              <div className="inline-flex items-center justify-center lg:justify-start gap-2 text-golden-200 text-xs font-bold uppercase tracking-wider mb-2">
                <Calendar className="w-4 h-4" />
                <span>Issue #{latestIssue.issueNumber} • {latestIssue.monthYear}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-heading mb-3 leading-snug">
                {latestIssue.title}
              </h2>

              <p className="text-white/90 text-sm md:text-base leading-relaxed mb-6 max-w-2xl">
                {latestIssue.description}
              </p>

              {/* Quick highlights */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-8">
                {latestIssue.highlights.map((hl, idx) => (
                  <span
                    key={idx}
                    className="bg-white/20 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-lg font-medium border border-white/20"
                  >
                    ✦ {hl}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <Link
                  href={`/magazines/${latestIssue.slug}`}
                  className="bg-white text-saffron-800 hover:bg-amber-50 font-bold py-3.5 px-8 rounded-2xl shadow-lg flex items-center gap-2 text-sm md:text-base transition-all hover:scale-105 active:scale-95"
                >
                  <Eye className="w-5 h-5" />
                  Read Digital Magazine Online
                </Link>
                <a
                  href={latestIssue.pdfUrl}
                  download={`${latestIssue.slug}.pdf`}
                  className="bg-warm-900/40 hover:bg-warm-900/60 border border-white/30 text-white font-bold py-3.5 px-6 rounded-2xl flex items-center gap-2 text-sm transition-all"
                >
                  <Download className="w-5 h-5" />
                  Download PDF ({latestIssue.pagesCount} Pages)
                </a>
              </div>
            </div>
          </motion.div>
        )}

        {/* Search & Filter Bar */}
        <div className="mb-10 bg-white p-4 sm:p-6 rounded-2xl border border-saffron-200/80 shadow-sm flex flex-col gap-5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="relative w-full md:w-96">
              <Search className="w-5 h-5 text-warm-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by theme, topic, or issue..."
                aria-label="Search by theme, topic, or issue"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-warm-200 bg-cream-50/50 focus:outline-none focus:ring-2 focus:ring-saffron-400 text-sm text-warm-900"
              />
            </div>

            <div className="text-xs text-warm-500 font-medium">
              Showing <strong className="text-warm-900 font-bold">{filteredMagazines.length}</strong> Magazine Issues
            </div>
          </div>

          {/* Segment Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-warm-100">
            {[
              { id: "all", label: "All Editions" },
              { id: "toddlers", label: "Prerana Toddlers (Ages 4-7)" },
              { id: "juniors", label: "Prerana Juniors (Ages 8-15)" },
              { id: "genz", label: "Prerana GenZ (Ages 16+)" },
              { id: "special", label: "Special Editions" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedSegment(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  selectedSegment === tab.id
                    ? "bg-saffron-600 text-white shadow-sm"
                    : "bg-warm-50 text-warm-700 hover:bg-warm-100 border border-warm-200/80"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Empty State */}
        {filteredMagazines.length === 0 && (
          <div className="bg-white rounded-3xl p-12 text-center border border-saffron-100 max-w-md mx-auto shadow-sm">
            <BookOpen className="w-12 h-12 text-saffron-400 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-warm-900 mb-2">No Magazines Found</h3>
            <p className="text-xs text-warm-500 mb-6">
              We couldn&apos;t find any magazine editions matching your selected filter or search. Try clearing filters.
            </p>
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedSegment("all");
                }}
                className="py-2.5 px-6 rounded-xl bg-saffron-500 text-white font-bold text-xs hover:bg-saffron-600 transition-colors shadow-sm cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          </div>
        )}

        {/* Magazines Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMagazines.map((mag) => (
            <motion.div
              key={mag.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl p-5 shadow-sm border border-saffron-100 hover:shadow-xl hover:border-saffron-300 transition-all flex flex-col group"
            >
              {/* Cover Card */}
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-4 bg-gradient-to-br from-saffron-100 to-golden-100 shadow-inner">
                <Image
                  src={mag.coverImage}
                  alt={mag.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                <div className="absolute top-3 left-3 bg-white/95 px-3 py-1 rounded-full text-xs font-bold text-saffron-700 shadow-sm border border-saffron-100">
                  Issue #{mag.issueNumber} • {mag.monthYear}
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-warm-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <Link
                    href={`/magazines/${mag.slug}`}
                    className="w-full bg-white text-saffron-700 font-bold py-2.5 px-4 rounded-xl text-center text-xs shadow flex items-center justify-center gap-1.5 hover:bg-saffron-50 transition-colors"
                  >
                    <BookOpen className="w-4 h-4" />
                    Read Issue
                  </Link>
                </div>
              </div>

              {/* Card Meta */}
              <div className="flex flex-col flex-grow">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-golden-600 line-clamp-1">
                    Theme: {mag.theme}
                  </span>
                  {mag.segment && (
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border whitespace-nowrap ${
                      mag.segment === "toddlers"
                        ? "bg-pink-100 text-pink-700 border-pink-200"
                        : mag.segment === "juniors"
                        ? "bg-saffron-100 text-saffron-800 border-saffron-200"
                        : mag.segment === "genz"
                        ? "bg-purple-100 text-purple-700 border-purple-200"
                        : "bg-amber-100 text-amber-800 border-amber-200"
                    }`}>
                      {mag.segment === "toddlers" ? "Toddlers (4-7)" : mag.segment === "juniors" ? "Juniors (8-15)" : mag.segment === "genz" ? "GenZ (16+)" : "Special"}
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold font-heading text-warm-900 group-hover:text-saffron-600 transition-colors mb-2 line-clamp-1">
                  {mag.title}
                </h3>

                <p className="text-xs text-warm-600 leading-relaxed line-clamp-2 mb-4 flex-grow">
                  {mag.description}
                </p>

                {/* Table of contents snapshot */}
                {mag.tableOfContents && (
                  <div className="bg-amber-50/60 p-3 rounded-xl border border-amber-100 mb-4 text-[11px] text-warm-700 space-y-1">
                    <span className="font-bold text-saffron-800 uppercase tracking-wider text-[10px] block mb-1">
                      Inside this issue:
                    </span>
                    {mag.tableOfContents.slice(0, 2).map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center text-warm-600">
                        <span className="line-clamp-1">• {item.title}</span>
                        <span className="text-warm-400 font-mono">p.{item.page}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Bottom Bar */}
                <div className="pt-3 border-t border-warm-100 flex items-center justify-between text-xs mt-auto">
                  <span className="text-warm-500 font-medium">{mag.pagesCount} Pages • PDF</span>
                  
                  <Link
                    href={`/magazines/${mag.slug}`}
                    className="font-bold text-saffron-600 hover:text-saffron-700 inline-flex items-center gap-1"
                  >
                    Open Reader <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
