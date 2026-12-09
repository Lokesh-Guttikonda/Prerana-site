"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  BookOpen,
  ZoomIn,
  MessageCircle,
  Download,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Award,
  Clock,
  Quote,
  ArrowUpRight,
} from "lucide-react";
import { DailyActivityType } from "@/data";
import { SITE_CONFIG } from "@/constants";
import {
  useDesignHomeData,
  useSpeechAloud,
  getSpeechTextForDailyItem,
  HandwritingTracePad,
  PosterLightboxModal,
  QuickActionModal,
  DesignSwitcherBar,
  ListenButton,
  SEGMENTS_DATA,
  HANDWRITING_TIPS,
  WOMEN_PILLARS,
  CREATOR_ENTRIES,
  TESTIMONIALS_DATA,
  IMPACT_STATS,
  SPONSOR_WAYS,
} from "./shared";
import { cn } from "@/lib/utils";

/**
 * Smooth continuous horizontal ticker ribbon
 */
function KineticTicker({
  items,
  reverse = false,
  className,
}: {
  items: string[];
  reverse?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("overflow-hidden select-none whitespace-nowrap", className)}>
      <motion.div
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        className="inline-flex items-center gap-6 py-2.5 px-3"
      >
        {[...items, ...items].map((txt, idx) => (
          <span key={idx} className="inline-flex items-center gap-3 text-xs sm:text-sm font-extrabold tracking-wide uppercase">
            <span>{txt}</span>
            <span className="opacity-50">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export function ConceptKineticEditorial() {
  const {
    words,
    stories,
    facts,
    gitaVerses,
    magazines,
    books,
    activities,
    team,
    funding,
    whatsappChannel,
  } = useDesignHomeData();

  const { isSpeaking, speak, stop } = useSpeechAloud();
  const [dailyTab, setDailyTab] = useState<DailyActivityType>("word_of_the_day");
  const [itemIdx, setItemIdx] = useState<Record<DailyActivityType, number>>({
    word_of_the_day: 0,
    moral_story: 0,
    amazing_fact: 0,
    bhagavad_gita: 0,
  });
  const [storyPicIdx, setStoryPicIdx] = useState(0);
  const [coverIdx, setCoverIdx] = useState(0);
  const [programTab, setProgramTab] = useState<"handwriting" | "women" | "events" | "books">("handwriting");
  const [zoomImage, setZoomImage] = useState<{ src: string; title: string } | null>(null);
  const [actionModal, setActionModal] = useState<"handwriting" | "support" | null>(null);

  const lists: Record<DailyActivityType, typeof words> = {
    word_of_the_day: words,
    moral_story: stories,
    amazing_fact: facts,
    bhagavad_gita: gitaVerses,
  };
  const activeList = lists[dailyTab];
  const currentPos = itemIdx[dailyTab] % Math.max(activeList.length, 1);
  const currentItem = activeList[currentPos];
  const activeMag = magazines[coverIdx % Math.max(magazines.length, 1)] || magazines[0];

  useEffect(() => {
    setStoryPicIdx(0);
    stop();
  }, [dailyTab, currentPos, stop]);

  const displayActivities = activities
    .filter((a) => a.id !== "act-handwriting" && a.id !== "act-women-empowerment")
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-[#FFFDF4] text-zinc-950 pb-24">
      {/* Bold Magazine Masthead */}
      <header className="sticky top-0 z-50 bg-[#FFFDF4] border-b-2 border-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <Link href="/designs/3" className="flex items-center gap-2.5 shrink-0">
            <div className="relative w-10 h-10 rounded-lg overflow-hidden border-2 border-zinc-950 shadow-[2px_2px_0_#18181b]">
              <Image src="/images/prerana-logo.jpeg" alt="Prerana Logo" fill className="object-cover" />
            </div>
            <div>
              <span className="font-heading font-bold text-lg tracking-tight leading-none block">
                PRERANA PRESS
              </span>
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-orange-600">
                Vol. 09 • Youth & Student Studio
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-6 text-xs font-extrabold uppercase tracking-wider">
            <a href="#c3-coverflow" className="hover:text-orange-600">Covers</a>
            <a href="#c3-daily" className="hover:text-orange-600">Daily Drops</a>
            <a href="#c3-programs" className="hover:text-orange-600">Handwriting & Shakti</a>
            <a href="#c3-voices" className="hover:text-orange-600">Voices & Support</a>
          </nav>

          <a
            href={whatsappChannel}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#25D366] border-2 border-zinc-950 shadow-[3px_3px_0_#18181b] text-zinc-950 font-extrabold text-xs hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all shrink-0"
          >
            <MessageCircle className="w-3.5 h-3.5 fill-zinc-950" />
            <span>WhatsApp Drops</span>
          </a>
        </div>
      </header>

      {/* Dual Ticker Strip */}
      <div className="border-b-2 border-zinc-950 bg-yellow-300 text-zinc-950">
        <KineticTicker
          items={[
            "🌟 WORD OF WISDOM: BRAVERY",
            "🦁 PANCHATANTRA MORAL COMICS",
            "🌍 AMAZING INDIA & WORLD FACTS",
            "✍️ PRERANA HANDWRITING CAMPS",
            "🌸 WOMEN EMPOWERMENT WING",
            "👧 TODDLERS 4–7 • JUNIORS 8–15 • GENZ 16+",
          ]}
        />
      </div>

      {/* 1. KINETIC EDITORIAL COVER HERO */}
      <section className="py-10 sm:py-14 border-b-2 border-zinc-950 bg-gradient-to-br from-[#FFFDF4] via-yellow-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 bg-zinc-950 text-yellow-300 px-3.5 py-1.5 rounded-lg text-xs font-extrabold uppercase tracking-wider">
              <span>📰 Issue #{magazines[0]?.issueNumber || 9} Now Live</span>
              <span className="text-white/40">|</span>
              <span>Govt & Private School Students (Ages 7+)</span>
            </div>

            <h1 className="text-4xl sm:text-6xl xl:text-[64px] font-bold font-heading leading-[1.03] tracking-tight text-zinc-950">
              BOLD STORIES.{" "}
              <span className="inline-block bg-orange-500 text-white px-3 py-0.5 -rotate-1 border-2 border-zinc-950 shadow-[4px_4px_0_#18181b]">
                BRIGHT MINDS!
              </span>
            </h1>

            <p className="text-base sm:text-lg font-bold text-zinc-700 max-w-2xl leading-relaxed">
              Every day on Prerana: learn a powerful Word of Wisdom poster, read 1–2 panel Moral Comics, spin Amazing Facts, practice Handwriting & unlock free Digital Magazines!
            </p>

            <div className="flex flex-wrap gap-3.5">
              <a
                href="#c3-daily"
                className="px-6 py-3.5 rounded-xl bg-orange-500 text-white border-2 border-zinc-950 shadow-[5px_5px_0_#18181b] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none font-extrabold text-sm inline-flex items-center gap-2 transition-all"
              >
                <Sparkles className="w-4 h-4" /> Open Today&apos;s Spotlight
              </a>
              <a
                href="#c3-coverflow"
                className="px-6 py-3.5 rounded-xl bg-blue-600 text-white border-2 border-zinc-950 shadow-[5px_5px_0_#18181b] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none font-extrabold text-sm inline-flex items-center gap-2 transition-all"
              >
                <BookOpen className="w-4 h-4" /> Browse Magazine Coverflow
              </a>
            </div>
          </div>

          {/* Editorial Cover Frame */}
          <div className="lg:col-span-5">
            <motion.div
              whileHover={{ rotate: 0 }}
              initial={{ rotate: 1.5 }}
              className="bg-white border-2 border-zinc-950 rounded-3xl p-3 shadow-[10px_10px_0_#18181b] relative"
            >
              <div className="relative aspect-[4/3.6] rounded-2xl overflow-hidden border-2 border-zinc-950">
                <Image
                  src="/images/hero-students-wonder.jpg"
                  alt="Curious students in formal attire reading Prerana magazine"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute top-3 left-3 bg-yellow-300 border-2 border-zinc-950 px-3 py-1 rounded-lg text-[11px] font-extrabold shadow-[2px_2px_0_#18181b]">
                  ZERO SCHOOL UNIFORMS • ALL KIDS WELCOME!
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                  <div className="relative w-9 h-9 rounded-full overflow-hidden border-2 border-zinc-950">
                    <Image src="/images/mascot-tiger.jpeg" alt="Chatur Mascot" fill className="object-cover" priority />
                  </div>
                  <span className="text-xs font-extrabold">Edited with Chatur Tiger 🐯</span>
                </div>
                <span className="text-xs font-extrabold bg-emerald-300 border border-zinc-950 px-2.5 py-0.5 rounded-md">
                  5,000+ Readers
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE 3D MAGAZINE COVERFLOW + 3 AGE SEGMENTS */}
      <section id="c3-coverflow" className="py-14 bg-zinc-950 text-white border-b-2 border-zinc-950 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-yellow-300">
                🌀 Swipeable 3D Issue Carousel
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-heading mt-1">
                Monthly Magazines & 3 Age Segments
              </h2>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setCoverIdx((c) => (c - 1 + magazines.length) % magazines.length)}
                className="w-10 h-10 rounded-xl bg-yellow-300 text-zinc-950 font-extrabold flex items-center justify-center cursor-pointer hover:scale-105"
                aria-label="Previous magazine cover"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setCoverIdx((c) => (c + 1) % magazines.length)}
                className="w-10 h-10 rounded-xl bg-yellow-300 text-zinc-950 font-extrabold flex items-center justify-center cursor-pointer hover:scale-105"
                aria-label="Next magazine cover"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* 3D Spring Stacked Coverflow */}
            <div className="lg:col-span-6 relative h-[360px] sm:h-[420px] flex items-center justify-center">
              {magazines.map((mag, idx) => {
                const len = magazines.length;
                let diff = idx - (coverIdx % len);
                if (diff > len / 2) diff -= len;
                if (diff < -len / 2) diff += len;
                const isCenter = diff === 0;
                const isVisible = Math.abs(diff) <= 1;

                return (
                  <motion.div
                    key={mag.id}
                    onClick={() => setCoverIdx(idx)}
                    animate={{
                      x: diff * 115,
                      scale: isCenter ? 1 : 0.78,
                      rotate: diff * 8,
                      zIndex: isCenter ? 30 : 20 - Math.abs(diff),
                      opacity: isVisible ? (isCenter ? 1 : 0.55) : 0,
                    }}
                    transition={{ type: "spring", stiffness: 240, damping: 22 }}
                    className={cn(
                      "absolute w-56 sm:w-64 aspect-[4/5] rounded-2xl overflow-hidden border-2 cursor-pointer shadow-2xl",
                      isCenter ? "border-yellow-300 shadow-[0_0_40px_rgba(250,204,21,0.3)]" : "border-white/30"
                    )}
                  >
                    <Image src={mag.coverImage} alt={mag.title} fill className="object-cover" />
                    <div className="absolute bottom-2 left-2 bg-zinc-950/90 text-yellow-300 px-2.5 py-0.5 rounded-md text-[11px] font-extrabold">
                      Issue #{mag.issueNumber}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Active Issue Details + 3 Segments Quick Chips */}
            {activeMag && (
              <div className="lg:col-span-6 space-y-5">
                <div className="bg-zinc-900 border border-white/15 rounded-3xl p-6 space-y-3">
                  <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-extrabold">
                    Issue #{activeMag.issueNumber} • {activeMag.monthYear} • {activeMag.ageGroup || "All Ages"}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold font-heading">{activeMag.title}</h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">{activeMag.description}</p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      href={`/magazines/${activeMag.slug}`}
                      className="px-5 py-2.5 rounded-xl bg-yellow-300 text-zinc-950 font-extrabold text-xs inline-flex items-center gap-1.5 hover:bg-yellow-200"
                    >
                      Read Issue #{activeMag.issueNumber} Now <ArrowUpRight className="w-4 h-4" />
                    </Link>
                    <Link
                      href="/magazines"
                      className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-extrabold text-xs"
                    >
                      Browse All Issues
                    </Link>
                  </div>
                </div>

                {/* 3 Segments Horizontal Pills */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {SEGMENTS_DATA.map((seg) => (
                    <Link
                      key={seg.id}
                      href={seg.href}
                      className="bg-zinc-900 hover:bg-zinc-800 border border-white/15 rounded-2xl p-3.5 transition-colors"
                    >
                      <span className="text-xl block mb-1">{seg.emoji}</span>
                      <p className="font-bold font-heading text-sm text-yellow-300">{seg.title}</p>
                      <p className="text-[11px] font-bold text-zinc-400">{seg.age}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. STICKY SPLIT STORYTELLER — DAILY DROPS */}
      <section id="c3-daily" className="py-16 border-b-2 border-zinc-950 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading">
              Editorial Daily Showcase
            </h2>

            <div className="flex flex-wrap gap-2">
              {[
                { id: "word_of_the_day" as const, label: "🌟 Word of Wisdom" },
                { id: "moral_story" as const, label: "🦁 Moral Comics" },
                { id: "amazing_fact" as const, label: "🌍 Amazing Facts" },
                { id: "bhagavad_gita" as const, label: "🪷 Gita Slokhas" },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setDailyTab(t.id)}
                  className={cn(
                    "px-4 py-2 rounded-xl border-2 border-zinc-950 text-xs font-extrabold cursor-pointer transition-all",
                    dailyTab === t.id
                      ? "bg-zinc-950 text-yellow-300 shadow-[3px_3px_0_#EA580C]"
                      : "bg-white hover:bg-yellow-100"
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {currentItem && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Sticky Poster Showcase */}
              <div className="lg:col-span-5 lg:sticky lg:top-24 bg-white border-2 border-zinc-950 rounded-3xl p-4 shadow-[8px_8px_0_#2563EB]">
                {dailyTab === "bhagavad_gita" ? (
                  <div className="aspect-[4/3.5] rounded-2xl bg-gradient-to-br from-amber-100 to-orange-100 border-2 border-zinc-950 flex flex-col items-center justify-center p-6 text-center">
                    <span className="text-4xl mb-3">🪷</span>
                    <p className="text-xl font-bold font-heading text-zinc-950 whitespace-pre-line">
                      {currentItem.sanskrit}
                    </p>
                  </div>
                ) : (
                  (() => {
                    const pics =
                      dailyTab === "moral_story" &&
                      currentItem.storyImages &&
                      currentItem.storyImages.length > 0
                        ? currentItem.storyImages
                        : currentItem.cardImage
                        ? [currentItem.cardImage]
                        : [];
                    const pic = pics[storyPicIdx] || pics[0];
                    return (
                      <div className="space-y-3">
                        {pic && (
                          <button
                            type="button"
                            onClick={() =>
                              setZoomImage({
                                src: pic,
                                title: currentItem.word || currentItem.storyTitle || currentItem.factTitle || "Card",
                              })
                            }
                            className="relative w-full aspect-[4/4] rounded-2xl overflow-hidden border-2 border-zinc-950 cursor-pointer block group"
                          >
                            <Image
                              key={pic}
                              src={pic}
                              alt={currentItem.word || currentItem.storyTitle || currentItem.factTitle || "Daily Poster"}
                              fill
                              className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <span className="absolute bottom-3 right-3 bg-yellow-300 border-2 border-zinc-950 px-3 py-1 rounded-lg text-xs font-extrabold inline-flex items-center gap-1">
                              <ZoomIn className="w-3.5 h-3.5" /> Zoom
                            </span>
                          </button>
                        )}
                        {pics.length > 1 && (
                          <div className="flex gap-2">
                            {pics.map((_, i) => (
                              <button
                                key={i}
                                type="button"
                                onClick={() => setStoryPicIdx(i)}
                                className={cn(
                                  "px-3 py-1 rounded-lg text-xs font-extrabold border-2 border-zinc-950 cursor-pointer",
                                  storyPicIdx === i ? "bg-yellow-300" : "bg-white"
                                )}
                              >
                                Frame {i + 1}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })()
                )}

                <div className="flex items-center justify-between mt-4 pt-3 border-t-2 border-zinc-200">
                  <ListenButton
                    isSpeaking={isSpeaking}
                    onClick={() => speak(getSpeechTextForDailyItem(currentItem))}
                    className="bg-zinc-950 text-yellow-300"
                  />
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setItemIdx((p) => ({
                          ...p,
                          [dailyTab]: (currentPos - 1 + activeList.length) % activeList.length,
                        }))
                      }
                      className="p-2 rounded-lg border-2 border-zinc-950 bg-yellow-100 hover:bg-yellow-200 cursor-pointer"
                      aria-label="Previous daily item"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setItemIdx((p) => ({
                          ...p,
                          [dailyTab]: (currentPos + 1) % activeList.length,
                        }))
                      }
                      className="p-2 rounded-lg border-2 border-zinc-950 bg-yellow-100 hover:bg-yellow-200 cursor-pointer"
                      aria-label="Next daily item"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Detailed Breakdown Stack */}
              <div className="lg:col-span-7 space-y-4">
                <div className="bg-white border-2 border-zinc-950 rounded-3xl p-6 shadow-[6px_6px_0_#18181b] space-y-4">
                  <span className="inline-block bg-blue-100 text-blue-900 border border-blue-950 px-3 py-0.5 rounded-full text-xs font-extrabold uppercase">
                    Issue Item #{currentPos + 1} of {activeList.length}
                  </span>

                  {dailyTab === "word_of_the_day" && (
                    <>
                      <h3 className="text-4xl font-bold font-heading">{currentItem.word}</h3>
                      <p className="font-mono font-bold text-orange-600">{currentItem.phonetic}</p>
                      <p className="text-base font-bold bg-yellow-100 border-2 border-zinc-950 rounded-2xl p-4">
                        {currentItem.meaning}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div className="bg-emerald-100 border-2 border-zinc-950 rounded-2xl p-3.5">
                          <span className="font-extrabold uppercase block mb-1">🏠 At Home</span>
                          <p className="font-bold">{currentItem.usageHome}</p>
                        </div>
                        <div className="bg-sky-100 border-2 border-zinc-950 rounded-2xl p-3.5">
                          <span className="font-extrabold uppercase block mb-1">🎒 At School</span>
                          <p className="font-bold">{currentItem.usageWork}</p>
                        </div>
                      </div>
                    </>
                  )}

                  {dailyTab === "moral_story" && (
                    <>
                      <h3 className="text-3xl font-bold font-heading">{currentItem.storyTitle}</h3>
                      <p className="text-sm sm:text-base font-bold text-zinc-700 leading-relaxed">
                        {currentItem.storyText}
                      </p>
                      <div className="bg-yellow-300 border-2 border-zinc-950 rounded-2xl p-4">
                        <span className="text-xs font-extrabold uppercase block mb-1">✨ Story Moral</span>
                        <p className="font-bold text-base">{currentItem.moral}</p>
                      </div>
                    </>
                  )}

                  {dailyTab === "amazing_fact" && (
                    <>
                      <h3 className="text-3xl font-bold font-heading">{currentItem.factTitle}</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div className="bg-orange-100 border-2 border-zinc-950 rounded-2xl p-4">
                          <span className="font-extrabold block mb-1">🇮🇳 {currentItem.indiaFactTitle}</span>
                          <p className="font-bold">{currentItem.indiaFactText}</p>
                        </div>
                        <div className="bg-sky-100 border-2 border-zinc-950 rounded-2xl p-4">
                          <span className="font-extrabold block mb-1">🌍 {currentItem.worldFactTitle}</span>
                          <p className="font-bold">{currentItem.worldFactText}</p>
                        </div>
                      </div>
                    </>
                  )}

                  {dailyTab === "bhagavad_gita" && (
                    <>
                      <h3 className="text-2xl font-bold font-heading">{currentItem.chapterVerse}</h3>
                      <p className="italic font-bold text-zinc-700">{currentItem.transliteration}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-bold">
                        <div className="bg-amber-100 border-2 border-zinc-950 rounded-2xl p-3.5">
                          <span className="uppercase block mb-1">English Meaning</span>
                          {currentItem.englishMeaning}
                        </div>
                        <div className="bg-orange-100 border-2 border-zinc-950 rounded-2xl p-3.5">
                          <span className="uppercase block mb-1">Telugu (తెలుగు)</span>
                          {currentItem.teluguMeaning}
                        </div>
                      </div>
                      <p className="bg-emerald-200 border-2 border-zinc-950 rounded-2xl p-3.5 text-sm font-extrabold">
                        💡 Lesson: {currentItem.practicalLesson}
                      </p>
                    </>
                  )}
                </div>

                {/* Quick selector strip for items */}
                <div className="flex flex-wrap gap-2">
                  {activeList.slice(0, 7).map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setItemIdx((p) => ({ ...p, [dailyTab]: idx }))}
                      className={cn(
                        "px-3 py-1.5 rounded-xl border-2 border-zinc-950 text-xs font-extrabold cursor-pointer transition-colors",
                        idx === currentPos ? "bg-yellow-300" : "bg-white hover:bg-zinc-100"
                      )}
                    >
                      {item.word || item.storyTitle || item.factTitle?.split("&")[0] || item.chapterVerse}
                    </button>
                  ))}
                  <Link
                    href="/daily-learning"
                    className="px-3 py-1.5 rounded-xl border-2 border-zinc-950 bg-blue-600 text-white text-xs font-extrabold"
                  >
                    Full Archive →
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. MORPHING PROGRAM STUDIO SWITCHER (Handwriting | Women Power | Events | E-Books) */}
      <section id="c3-programs" className="py-16 bg-sky-50 border-b-2 border-zinc-950 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading">
              Prerana Interactive Program Deck
            </h2>
            <p className="text-sm font-bold text-zinc-600 mt-1">
              Switch studio tabs to explore Handwriting, Women Empowerment, School Camps & Free E-Books
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {[
              { id: "handwriting" as const, label: "✍️ Prerana Handwriting" },
              { id: "women" as const, label: "🌸 Women Empowerment" },
              { id: "events" as const, label: "🎨 Camps & Reading Rooms" },
              { id: "books" as const, label: "📚 Free E-Books" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setProgramTab(tab.id)}
                className={cn(
                  "relative px-4 py-2.5 rounded-xl border-2 border-zinc-950 text-xs sm:text-sm font-extrabold cursor-pointer transition-colors",
                  programTab === tab.id ? "text-white" : "bg-white text-zinc-950 hover:bg-yellow-100"
                )}
              >
                {programTab === tab.id && (
                  <motion.span
                    layoutId="c3-prog-pill"
                    className="absolute inset-0 bg-zinc-950 rounded-[10px]"
                    transition={{ type: "spring", stiffness: 320, damping: 26 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={programTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {programTab === "handwriting" && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-6 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {HANDWRITING_TIPS.map((t) => (
                        <div key={t.title} className="bg-white border-2 border-zinc-950 rounded-2xl p-4 shadow-[4px_4px_0_#18181b]">
                          <span className="text-xl block mb-1">{t.emoji}</span>
                          <h3 className="font-bold text-sm">{t.title}</h3>
                          <p className="text-xs text-zinc-600 mt-1">{t.desc}</p>
                        </div>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => setActionModal("handwriting")}
                      className="px-5 py-3 rounded-xl bg-emerald-400 border-2 border-zinc-950 shadow-[4px_4px_0_#18181b] font-extrabold text-sm cursor-pointer"
                    >
                      ✍️ Request School Handwriting Camp (Govt / Private)
                    </button>
                  </div>
                  <div className="lg:col-span-6 space-y-3">
                    <HandwritingTracePad variant="editorial" />
                    <div className="relative h-40 rounded-2xl overflow-hidden border-2 border-zinc-950">
                      <Image src="/images/program-handwriting.jpg" alt="Handwriting Workshop" fill className="object-cover" />
                    </div>
                  </div>
                </div>
              )}

              {programTab === "women" && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-5 space-y-3">
                    <div className="relative aspect-video rounded-2xl overflow-hidden border-2 border-zinc-950 shadow-[6px_6px_0_#F43F5E]">
                      <Image src="/images/women-empowerment.jpg" alt="Women Empowerment" fill className="object-cover" />
                    </div>
                    <div className="bg-white border-2 border-zinc-950 rounded-2xl p-4 flex items-center gap-3">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-zinc-950 shrink-0 bg-[#F8F5EF]">
                        <Image src="/images/founder-parijatha-portrait.jpg" alt="Mrs. Parijatha" fill className="object-cover object-top" />
                      </div>
                      <div className="text-xs">
                        <span className="font-extrabold text-rose-600">🌸 Led by Director & Founder</span>
                        <p className="font-bold text-sm">Mrs. Parijatha Venkata Narendra</p>
                      </div>
                    </div>
                  </div>
                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {WOMEN_PILLARS.map((p) => (
                      <div key={p.title} className="bg-white border-2 border-zinc-950 rounded-2xl p-4 shadow-[4px_4px_0_#F43F5E]">
                        <span className="text-2xl">{p.emoji}</span>
                        <h3 className="font-bold font-heading text-sm mt-1">{p.title}</h3>
                        <p className="text-xs text-zinc-700 mt-1">{p.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {programTab === "events" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {displayActivities.map((a) => (
                    <Link
                      key={a.id}
                      href={`/activities/${a.slug}`}
                      className="bg-white border-2 border-zinc-950 rounded-2xl overflow-hidden shadow-[5px_5px_0_#18181b] hover:-translate-y-1 transition-transform"
                    >
                      <div className="relative h-36 border-b-2 border-zinc-950">
                        <Image src={a.image} alt={a.title} fill className="object-cover" />
                      </div>
                      <div className="p-3.5">
                        <span className="text-[10px] font-extrabold text-orange-600 uppercase">{a.category}</span>
                        <h4 className="font-bold text-sm mt-0.5 line-clamp-2">{a.title}</h4>
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              {programTab === "books" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {books.slice(0, 4).map((b) => (
                    <div key={b.id} className="bg-white border-2 border-zinc-950 rounded-2xl p-3.5 shadow-[5px_5px_0_#2563EB] flex flex-col justify-between">
                      <div>
                        <div className="relative aspect-[4/4.5] rounded-xl overflow-hidden border border-zinc-950 mb-2.5">
                          <Image src={b.coverImage} alt={b.title} fill className="object-cover" />
                        </div>
                        <h4 className="font-bold text-sm">{b.title}</h4>
                        <p className="text-[11px] font-bold text-zinc-500">{b.ageGroup}</p>
                      </div>
                      <a
                        href={b.downloadUrl}
                        download
                        className="mt-3 py-2 rounded-xl bg-blue-600 text-white font-extrabold text-xs flex items-center justify-center gap-1.5 border-2 border-zinc-950"
                      >
                        <Download className="w-3.5 h-3.5" /> Free PDF
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 5. YOUNG CREATORS, IMPACT COUNTERS, VOICES & SUPPORT FUNDING */}
      <section id="c3-voices" className="py-16 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {IMPACT_STATS.map((s) => (
              <div key={s.label} className="bg-yellow-300 border-2 border-zinc-950 rounded-2xl p-5 shadow-[5px_5px_0_#18181b] text-center">
                <p className="text-3xl font-bold font-heading">{s.end}{s.suffix}</p>
                <p className="text-xs font-extrabold uppercase mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Creators + Voices */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-3">
              <h3 className="text-2xl font-bold font-heading">🏆 Young Creators Wall of Fame</h3>
              {CREATOR_ENTRIES.map((c) => (
                <div key={c.title} className="bg-white border-2 border-zinc-950 rounded-2xl p-3.5 flex gap-3 items-center shadow-[4px_4px_0_#18181b]">
                  <div className="relative w-14 h-14 rounded-xl overflow-hidden border border-zinc-950 shrink-0">
                    <Image src={c.image} alt={c.title} fill className="object-cover" />
                  </div>
                  <div className="text-xs">
                    <span className="font-extrabold text-orange-600">{c.issue} • {c.type}</span>
                    <h4 className="font-bold text-sm">{c.title}</h4>
                    <p className="font-semibold text-zinc-600">{c.author}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <h3 className="text-2xl font-bold font-heading">💬 Schools & Parents Say</h3>
              {TESTIMONIALS_DATA.map((t) => (
                <div key={t.author} className="bg-white border-2 border-zinc-950 rounded-2xl p-4 shadow-[4px_4px_0_#FACC15]">
                  <p className="text-xs font-semibold italic text-zinc-800">&ldquo;{t.quote}&rdquo;</p>
                  <p className="font-extrabold text-xs mt-2 text-blue-700">{t.author} — {t.role}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Support & Founders */}
          <div className="bg-zinc-950 text-white rounded-3xl border-2 border-zinc-950 p-6 sm:p-10 shadow-[10px_10px_0_#FACC15] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-flex items-center gap-1.5 bg-yellow-300 text-zinc-950 px-3 py-1 rounded-full text-xs font-extrabold">
                <Clock className="w-3.5 h-3.5" /> {funding.comingSoonNote || SITE_CONFIG.funding.comingSoonNote}
              </span>
              <h2 className="text-3xl font-bold font-heading">{funding.headline || SITE_CONFIG.funding.headline}</h2>
              <p className="text-sm text-zinc-300">{funding.notice || SITE_CONFIG.funding.notice}</p>
              <div className="flex flex-wrap gap-3 text-xs font-bold text-emerald-300">
                <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4" /> CIN: {SITE_CONFIG.legal.cin}</span>
                <span className="flex items-center gap-1"><Award className="w-4 h-4" /> Darpan: {SITE_CONFIG.legal.darpanId}</span>
              </div>
              <button
                type="button"
                onClick={() => setActionModal("support")}
                className="px-5 py-3 rounded-xl bg-yellow-300 text-zinc-950 font-extrabold text-sm cursor-pointer"
              >
                💛 Sponsor Reading Rooms & Kids Kits
              </button>
            </div>
            <div className="lg:col-span-6 space-y-3">
              {SPONSOR_WAYS.map((w) => (
                <div key={w.title} className="bg-white/10 rounded-2xl p-3.5 flex gap-3">
                  <span className="text-2xl">{w.emoji}</span>
                  <div>
                    <h4 className="font-bold text-sm">{w.title}</h4>
                    <p className="text-xs text-zinc-300">{w.desc}</p>
                  </div>
                </div>
              ))}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {team.map((m) => (
                  <div key={m.id} className="bg-white/10 rounded-2xl p-3 flex items-center gap-2.5">
                    <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 border border-yellow-300">
                      <Image src={m.image} alt={m.name} fill className="object-cover" />
                    </div>
                    <div className="text-xs">
                      <p className="font-bold text-white leading-tight">{m.name}</p>
                      <p className="text-yellow-300 text-[10px] font-bold">{m.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <PosterLightboxModal image={zoomImage} onClose={() => setZoomImage(null)} />
      <QuickActionModal mode={actionModal} onClose={() => setActionModal(null)} />
      <DesignSwitcherBar activeId="3" />
    </div>
  );
}
