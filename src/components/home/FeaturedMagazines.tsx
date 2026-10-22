"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, Download, Sparkles, ArrowRight, Eye } from "lucide-react";
import { MAGAZINES } from "@/data";
import { useLiveMagazines } from "@/lib/live-data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 15,
    },
  },
};

export function FeaturedMagazines() {
  const liveMagazines = useLiveMagazines(MAGAZINES);
  const featuredMagazines = liveMagazines.slice(0, 3);

  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-white via-cream-50 to-amber-50/40 relative overflow-hidden">
      {/* Decorative background blobs */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-gradient-to-r from-saffron-200/20 via-golden-200/30 to-saffron-100/20 blur-3xl -z-10 rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Monthly Digital Edition"
          title="Prerana Digital Magazine"
          subtitle="Inspiring young minds through rich cultural stories, interactive science experiments, moral fables, and children's art."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {featuredMagazines.map((mag) => (
            <motion.div
              key={mag.id}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="bg-white rounded-3xl p-5 shadow-sm border border-saffron-100/80 hover:shadow-xl hover:border-saffron-300 transition-all flex flex-col group"
            >
              {/* Cover Card with 3D Book feel */}
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-5 bg-gradient-to-br from-saffron-100 to-golden-100 shadow-inner">
                <Image
                  src={mag.coverImage}
                  alt={mag.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Floating Issue Badge */}
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-bold text-saffron-700 shadow-sm border border-saffron-200 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-golden-500 fill-golden-400" />
                  Issue #{mag.issueNumber} • {mag.monthYear}
                </div>

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-warm-900/80 via-warm-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                  <Link
                    href={`/magazines/${mag.slug}`}
                    className="w-full bg-white text-saffron-700 hover:bg-saffron-50 font-bold py-2.5 px-4 rounded-xl text-center text-sm shadow-md flex items-center justify-center gap-2 transition-transform active:scale-95"
                  >
                    <Eye className="w-4 h-4" />
                    Open Digital Reader
                  </Link>
                </div>
              </div>

              {/* Magazine Metadata */}
              <div className="flex flex-col flex-grow">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-golden-600 line-clamp-1">
                    Theme: {mag.theme}
                  </div>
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
                
                <h3 className="text-xl font-bold font-heading text-warm-900 mb-2 line-clamp-1 group-hover:text-saffron-600 transition-colors">
                  {mag.title}
                </h3>
                
                <p className="text-warm-600 text-sm mb-4 line-clamp-2 leading-relaxed flex-grow">
                  {mag.description}
                </p>

                {/* Highlights pill tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {(mag.highlights || []).slice(0, 2).map((hl, i) => (
                    <span
                      key={i}
                      className="text-[11px] font-medium bg-saffron-50 text-saffron-800 px-2.5 py-1 rounded-md border border-saffron-100 line-clamp-1"
                    >
                      {hl}
                    </span>
                  ))}
                </div>

                {/* Actions bottom bar */}
                <div className="pt-4 border-t border-warm-100 flex items-center justify-between">
                  <div className="text-xs text-warm-500 font-medium">
                    <span className="font-bold text-warm-800">{mag.pagesCount}</span> Pages • <span className="font-bold text-warm-800">{mag.downloadCount > 0 ? `${mag.downloadCount}+ Reads` : 'New Release'}</span>
                  </div>
                  
                  <Link
                    href={`/magazines/${mag.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-bold text-saffron-600 hover:text-saffron-700 transition-colors"
                  >
                    Read <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All CTA */}
        <div className="mt-14 text-center">
          <Button
            asChild
            variant="secondary"
            size="lg"
            className="font-bold text-base shadow-golden px-8 rounded-2xl hover:scale-105 transition-transform"
          >
            <Link href="/magazines">
              <BookOpen className="w-5 h-5" />
              Explore All Magazine Issues ({liveMagazines.length}+ Editions)
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
