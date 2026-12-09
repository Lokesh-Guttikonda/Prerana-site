"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, Sparkles, ArrowRight, Eye } from "lucide-react";
import { MAGAZINES } from "@/data";
import { useLiveMagazines } from "@/lib/live-data";
import { SectionHeading } from "@/components/ui/SectionHeading";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 110, damping: 16 },
  },
};

export function FeaturedMagazines() {
  const liveMagazines = useLiveMagazines(MAGAZINES);
  const featuredMagazines = liveMagazines.slice(0, 3);

  return (
    <section className="py-18 md:py-24 bg-ivory-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Monthly Digital Editions"
          title="Prerana Digital Magazine"
          subtitle="Inspiring curious young minds through rich cultural stories, interactive STEM discoveries, moral fables, and original student creations."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          {featuredMagazines.map((mag) => (
            <motion.div
              key={mag.id}
              variants={itemVariants}
              className="botanical-card p-5 flex flex-col group"
            >
              {/* Top Metadata Pill Bar — keeps magazine cover artwork 100% unobstructed */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 bg-sage-100 border border-sage-200 px-3 py-1 rounded-full text-xs font-bold text-forest-800">
                  <Sparkles className="w-3.5 h-3.5 text-diya-500" />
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

              {/* Cover Image */}
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-5 bg-gradient-to-b from-ivory-50 to-sage-50/70 border border-sage-200/80 shadow-xs">
                <Image
                  src={mag.coverImage}
                  alt={mag.title}
                  fill
                  sizes="(max-width: 768px) 90vw, 360px"
                  className="object-contain p-1 group-hover:scale-[1.03] transition-transform duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                  <Link
                    href={`/magazines/${mag.slug}`}
                    className="w-full bg-white text-forest-900 hover:bg-diya-100 font-bold py-2.5 px-4 rounded-xl text-center text-sm shadow-md flex items-center justify-center gap-2 transition-transform active:scale-95"
                  >
                    <Eye className="w-4 h-4" />
                    Open Digital Reader
                  </Link>
                </div>
              </div>

              {/* Metadata */}
              <div className="flex flex-col flex-grow">
                <div className="mb-1.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-diya-700 line-clamp-1">
                    Theme: {mag.theme}
                  </span>
                </div>

                <h3 className="text-xl font-bold font-heading text-forest-950 mb-2 line-clamp-1 group-hover:text-forest-700 transition-colors">
                  {mag.title}
                </h3>

                <p className="text-warm-600 text-sm mb-4 line-clamp-2 leading-relaxed flex-grow">
                  {mag.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {(mag.highlights || []).slice(0, 2).map((hl, i) => (
                    <span
                      key={i}
                      className="text-[11px] font-semibold bg-sage-50 text-forest-800 px-2.5 py-1 rounded-md border border-sage-200/80 line-clamp-1"
                    >
                      {hl}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-sage-100 flex items-center justify-between">
                  <div className="text-xs text-warm-500 font-medium">
                    <span className="font-bold text-forest-900">{mag.pagesCount}</span> Pages •{" "}
                    <span className="font-bold text-forest-900">
                      {mag.downloadCount > 0 ? `${mag.downloadCount}+ Reads` : "New Release"}
                    </span>
                  </div>

                  <Link
                    href={`/magazines/${mag.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-bold text-forest-700 hover:text-forest-900 transition-colors"
                  >
                    Read <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-12 text-center">
          <Link
            href="/magazines"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl btn-forest-primary font-bold text-sm sm:text-base shadow-sm"
          >
            <BookOpen className="w-4 h-4 text-diya-300" />
            <span>Explore All Magazine Issues ({liveMagazines.length}+ Editions)</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
