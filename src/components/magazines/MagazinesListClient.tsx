"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search, BookOpen, Download, Eye, Calendar, ArrowRight } from "lucide-react";
import { MAGAZINES } from "@/data";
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
    <div className="pt-28 pb-24 bg-gradient-to-b from-sage-100/70 via-ivory-50 to-ivory-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          as="h1"
          badge="Digital Publication Hub"
          title="Prerana Digital Magazine Archive"
          subtitle="Monthly bilingual editions filled with interactive stories, moral values, home STEM crafts, and student creations."
        />

        {/* Featured Latest Issue Spotlight Banner */}
        {latestIssue && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-14 bg-gradient-to-br from-forest-800 via-forest-900 to-forest-950 rounded-3xl p-6 sm:p-8 md:p-12 text-white shadow-xl border border-forest-700 relative overflow-hidden flex flex-col lg:flex-row items-center gap-8 lg:gap-12"
          >
            <div className="relative w-48 sm:w-60 md:w-72 aspect-[2/3] rounded-2xl overflow-hidden shadow-2xl border-2 border-white/25 shrink-0 bg-forest-900">
              <Image
                src={latestIssue.coverImage}
                alt={latestIssue.title}
                fill
                sizes="(max-width: 768px) 240px, 288px"
                className="object-contain"
                priority
              />
            </div>

            <div className="flex flex-col text-center lg:text-left z-10 flex-grow">
              <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 text-diya-300 text-xs font-bold uppercase tracking-wider mb-2">
                <span className="bg-diya-400 text-forest-950 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold tracking-wider">
                  LATEST EDITION
                </span>
                <Calendar className="w-4 h-4" />
                <span>Issue #{latestIssue.issueNumber} • {latestIssue.monthYear}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-heading mb-3 leading-snug">
                {latestIssue.title}
              </h2>

              <p className="text-forest-100/90 text-sm md:text-base leading-relaxed mb-6 max-w-2xl">
                {latestIssue.description}
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-8">
                {latestIssue.highlights.map((hl, idx) => (
                  <span
                    key={idx}
                    className="bg-white/10 text-forest-50 text-xs px-3 py-1.5 rounded-lg font-medium border border-white/15"
                  >
                    ✦ {hl}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <Link
                  href={`/magazines/${latestIssue.slug}`}
                  className="bg-white text-forest-900 hover:bg-diya-100 font-bold py-3.5 px-7 rounded-xl shadow-lg flex items-center gap-2 text-sm md:text-base transition-transform active:scale-95"
                >
                  <Eye className="w-4 h-4" />
                  Read Digital Magazine Online
                </Link>
                <a
                  href={latestIssue.pdfUrl}
                  download={`${latestIssue.slug}.pdf`}
                  className="bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold py-3.5 px-6 rounded-xl flex items-center gap-2 text-sm transition-all"
                >
                  <Download className="w-4 h-4" />
                  Download PDF ({latestIssue.pagesCount} Pages)
                </a>
              </div>
            </div>
          </motion.div>
        )}

        {/* Search & Segment Filters */}
        <div className="mb-10 bg-white p-4 sm:p-6 rounded-2xl border border-sage-200 shadow-xs flex flex-col gap-5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="relative w-full md:w-96">
              <Search className="w-5 h-5 text-warm-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by theme, topic, or issue..."
                aria-label="Search by theme, topic, or issue"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-sage-200 bg-ivory-50 focus:outline-none focus:ring-2 focus:ring-forest-600 text-sm text-forest-950"
              />
            </div>

            <div className="text-xs text-warm-500 font-medium">
              Showing <strong className="text-forest-950 font-bold">{filteredMagazines.length}</strong> Magazine Issues
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-sage-100">
            {[
              { id: "all", label: "All Editions" },
              { id: "toddlers", label: "Prerana Toddlers (Ages 4–7)" },
              { id: "juniors", label: "Prerana Juniors (Ages 8–15)" },
              { id: "genz", label: "Prerana GenZ (Ages 16+)" },
              { id: "special", label: "Special Editions" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedSegment(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedSegment === tab.id
                    ? "bg-forest-700 text-white shadow-xs"
                    : "bg-sage-50 text-forest-800 hover:bg-sage-100 border border-sage-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Empty State */}
        {filteredMagazines.length === 0 && (
          <div className="bg-white rounded-3xl p-12 text-center border border-sage-200 max-w-md mx-auto shadow-xs">
            <BookOpen className="w-12 h-12 text-forest-600 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-forest-950 mb-2">No Magazines Found</h3>
            <p className="text-xs text-warm-500 mb-6">
              We couldn&apos;t find editions matching your filter. Try clearing your filters below.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedSegment("all");
              }}
              className="py-2.5 px-6 rounded-xl btn-forest-primary text-xs font-bold cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        )}

        {/* Magazines Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredMagazines.map((mag) => (
            <motion.div
              key={mag.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="botanical-card p-5 flex flex-col group"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="bg-sage-100 px-3 py-1 rounded-full text-xs font-bold text-forest-800 border border-sage-200">
                  Issue #{mag.issueNumber} • {mag.monthYear}
                </span>
                {mag.segment && (
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-sage-200 bg-ivory-100 text-forest-800 whitespace-nowrap">
                    {mag.segment === "toddlers"
                      ? "Toddlers (4–7)"
                      : mag.segment === "juniors"
                      ? "Juniors (8–15)"
                      : mag.segment === "genz"
                      ? "GenZ (16+)"
                      : "Special"}
                  </span>
                )}
              </div>

              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-4 bg-gradient-to-b from-ivory-50 to-sage-50/70 border border-sage-200 shadow-2xs">
                <Image
                  src={mag.coverImage}
                  alt={mag.title}
                  fill
                  sizes="(max-width: 768px) 90vw, 360px"
                  className="object-contain p-1 group-hover:scale-[1.03] transition-transform duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <Link
                    href={`/magazines/${mag.slug}`}
                    className="w-full bg-white text-forest-900 font-bold py-2.5 px-4 rounded-xl text-center text-xs shadow flex items-center justify-center gap-1.5 hover:bg-diya-100 transition-colors"
                  >
                    <BookOpen className="w-4 h-4" />
                    Read Issue
                  </Link>
                </div>
              </div>

              <div className="flex flex-col flex-grow">
                <div className="mb-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-diya-700 line-clamp-1">
                    Theme: {mag.theme}
                  </span>
                </div>

                <h3 className="text-lg font-bold font-heading text-forest-950 group-hover:text-forest-700 transition-colors mb-2 line-clamp-1">
                  {mag.title}
                </h3>

                <p className="text-xs text-warm-600 leading-relaxed line-clamp-2 mb-4 flex-grow">
                  {mag.description}
                </p>

                {mag.tableOfContents && (
                  <div className="bg-sage-50 p-3 rounded-xl border border-sage-200/80 mb-4 text-[11px] text-warm-700 space-y-1">
                    <span className="font-bold text-forest-800 uppercase tracking-wider text-[10px] block mb-1">
                      Inside this issue
                    </span>
                    {mag.tableOfContents.slice(0, 2).map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center text-warm-600">
                        <span className="line-clamp-1">• {item.title}</span>
                        <span className="text-warm-400 font-mono">p.{item.page}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="pt-3 border-t border-sage-100 flex items-center justify-between text-xs mt-auto">
                  <span className="text-warm-500 font-medium">{mag.pagesCount} Pages • PDF</span>

                  <Link
                    href={`/magazines/${mag.slug}`}
                    className="font-bold text-forest-700 hover:text-forest-900 inline-flex items-center gap-1"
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
