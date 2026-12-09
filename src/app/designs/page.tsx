"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, CheckCircle2, MessageCircle, Home } from "lucide-react";
import { CONCEPTS } from "@/components/designs/shared";
import { SITE_CONFIG } from "@/constants";

/**
 * Animated miniature visual illustration inside each Concept Card on /designs
 */
function ConceptMiniVisual({ id }: { id: "1" | "2" | "3" | "4" }) {
  if (id === "1") {
    return (
      <div className="relative h-44 w-full rounded-2xl bg-[#FFF9ED] border-2 border-[#1F2421] overflow-hidden p-4 flex items-center justify-between">
        <div className="space-y-1.5 z-10">
          <span className="inline-block bg-orange-500 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full">
            Paper Craft + 3D Flaps
          </span>
          <div className="font-heading font-bold text-lg text-[#1F2421]">Pop-Up Book</div>
          <div className="flex gap-1.5">
            <span className="px-2 py-0.5 rounded bg-amber-200 border border-[#1F2421] text-[10px] font-bold">🎡 Wheel</span>
            <span className="px-2 py-0.5 rounded bg-emerald-200 border border-[#1F2421] text-[10px] font-bold">🎁 Peel Flap</span>
          </div>
        </div>
        <motion.div
          animate={{ y: [0, -8, 0], rotate: [-3, 3, -3] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          className="relative w-28 h-24 rounded-xl overflow-hidden border-2 border-[#1F2421] shadow-[4px_4px_0_#EA580C] shrink-0"
        >
          <Image src="/images/hero-students-wonder.jpg" alt="Storybook concept" fill className="object-cover" />
        </motion.div>
      </div>
    );
  }
  if (id === "2") {
    return (
      <div className="relative h-44 w-full rounded-2xl bg-[#0B1026] border border-cyan-400/50 overflow-hidden p-4 flex items-center justify-between text-white">
        <div className="space-y-1.5 z-10">
          <span className="inline-block bg-cyan-400/20 border border-cyan-300/40 text-cyan-200 text-[10px] font-extrabold px-2 py-0.5 rounded-full">
            Interactive Galaxy
          </span>
          <div className="font-heading font-bold text-lg">Cosmic Arcade</div>
          <div className="flex gap-1.5 text-[10px] font-bold">
            <span className="px-2 py-0.5 rounded bg-amber-400/20 text-amber-300">⭐ 5/5 Stars</span>
            <span className="px-2 py-0.5 rounded bg-cyan-400/20 text-cyan-200">🪐 Planets</span>
          </div>
        </div>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="relative w-24 h-24 rounded-full border-2 border-dashed border-cyan-400/60 flex items-center justify-center shrink-0"
        >
          <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-cyan-300">
            <Image src="/images/hero-students-wonder.jpg" alt="Cosmic concept" fill className="object-cover" />
          </div>
        </motion.div>
      </div>
    );
  }
  if (id === "3") {
    return (
      <div className="relative h-44 w-full rounded-2xl bg-yellow-300 border-2 border-zinc-950 overflow-hidden p-4 flex items-center justify-between text-zinc-950">
        <div className="space-y-1.5 z-10">
          <span className="inline-block bg-zinc-950 text-yellow-300 text-[10px] font-extrabold px-2 py-0.5 rounded">
            Marquee + Coverflow
          </span>
          <div className="font-heading font-bold text-lg leading-tight">Kinetic Magazine</div>
          <div className="flex gap-1.5 text-[10px] font-extrabold">
            <span className="px-2 py-0.5 rounded bg-white border border-zinc-950">📖 3D Covers</span>
            <span className="px-2 py-0.5 rounded bg-orange-500 text-white border border-zinc-950">⚡ Tickers</span>
          </div>
        </div>
        <div className="flex -space-x-6 shrink-0 pr-2">
          <motion.div
            animate={{ rotate: [-6, -2, -6] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="relative w-16 h-24 rounded-lg overflow-hidden border-2 border-zinc-950 shadow-md"
          >
            <Image src="/images/mag-cover-issue8.jpg" alt="Mag 8" fill className="object-cover" />
          </motion.div>
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2.8, repeat: Infinity }}
            className="relative w-16 h-24 rounded-lg overflow-hidden border-2 border-zinc-950 shadow-lg z-10"
          >
            <Image src="/images/mag-cover-issue9.jpg" alt="Mag 9" fill className="object-cover" />
          </motion.div>
        </div>
      </div>
    );
  }
  return (
    <div className="relative h-44 w-full rounded-2xl bg-gradient-to-br from-emerald-100 to-amber-100 border-2 border-emerald-700 overflow-hidden p-4 flex items-center justify-between text-emerald-950">
      <div className="space-y-1.5 z-10">
        <span className="inline-block bg-emerald-800 text-amber-300 text-[10px] font-extrabold px-2 py-0.5 rounded-full">
          Scroll-Drawn River Trail
        </span>
        <div className="font-heading font-bold text-lg">Jungle Expedition</div>
        <div className="flex gap-1.5 text-[10px] font-bold">
          <span className="px-2 py-0.5 rounded bg-white border border-emerald-400">🐯 Live Guide</span>
          <span className="px-2 py-0.5 rounded bg-amber-300">🃏 Flip Facts</span>
        </div>
      </div>
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3.2, repeat: Infinity }}
        className="relative w-28 h-24 rounded-2xl overflow-hidden border-2 border-white shadow-lg shrink-0"
      >
        <Image src="/images/program-handwriting.jpg" alt="Jungle trail concept" fill className="object-cover" />
      </motion.div>
    </div>
  );
}

export default function DesignsGalleryPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-50 via-white to-amber-50/70 text-warm-900">
      {/* Top Bar */}
      <header className="bg-white/95 backdrop-blur border-b border-amber-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="relative w-10 h-10 rounded-xl overflow-hidden border-2 border-saffron-400">
              <Image src="/images/prerana-logo.jpeg" alt="Prerana" fill className="object-cover" priority />
            </div>
            <div>
              <span className="font-bold font-heading text-base block leading-none">
                PRERANA DESIGN STUDIO
              </span>
              <span className="text-[10px] font-extrabold text-saffron-600 uppercase tracking-wider">
                4 Interactive Homepage Concepts
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="px-3.5 py-2 rounded-xl bg-warm-100 hover:bg-warm-200 text-xs font-extrabold inline-flex items-center gap-1.5"
            >
              <Home className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Current Site</span>
            </Link>
            <a
              href={SITE_CONFIG.social.whatsappChannel}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-xl bg-[#25D366] text-white text-xs font-extrabold inline-flex items-center gap-1.5"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-white" />
              <span className="hidden sm:inline">WhatsApp Channel</span>
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 bg-amber-100 border border-amber-300 text-saffron-800 px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-saffron-600" /> Client Design Preview Portal
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold font-heading text-warm-900">
            Choose Your Favorite Animated Prerana Homepage!
          </h1>
          <p className="text-sm sm:text-base text-warm-700 font-semibold leading-relaxed">
            Every design below carries <strong>100% of your Prerana homepage content</strong> (Word of Wisdom, 1–2 pic Moral Comics, Amazing Facts, Gita, Handwriting Trace Pad, Women Empowerment, Digital Magazines, E-Books, Activities &amp; Future Funding) — crafted with distinct non-routine motion and visual storytelling. Open each concept and click <strong>&ldquo;Confirm #&rdquo;</strong> on your favorite!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {CONCEPTS.map((concept) => (
            <motion.div
              key={concept.id}
              whileHover={{ y: -6 }}
              className="bg-white rounded-[2rem] border-2 border-amber-200 hover:border-saffron-400 shadow-lg hover:shadow-2xl transition-all p-5 sm:p-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <ConceptMiniVisual id={concept.id} />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`bg-gradient-to-r ${concept.accentGradient} text-white px-3 py-1 rounded-full text-xs font-extrabold`}
                  >
                    {concept.badge}
                  </span>
                  <span className="text-[11px] font-extrabold text-warm-500">
                    {concept.bestFor}
                  </span>
                </div>

                <div>
                  <h2 className="text-2xl font-bold font-heading text-warm-900">
                    {concept.title}
                  </h2>
                  <p className="text-sm font-bold text-saffron-700 mt-0.5">
                    {concept.tagline}
                  </p>
                  <p className="text-xs font-semibold text-warm-500 mt-1">
                    Visual Style: {concept.vibe}
                  </p>
                </div>

                <ul className="space-y-1.5 pt-2 border-t border-warm-100">
                  {concept.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-xs font-semibold text-warm-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={`/designs/${concept.id}`}
                className="mt-6 w-full py-3.5 rounded-2xl bg-warm-900 hover:bg-saffron-600 text-white font-extrabold text-sm flex items-center justify-center gap-2 transition-colors shadow-md"
              >
                <span>Open Concept #{concept.id} Live Demo</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
