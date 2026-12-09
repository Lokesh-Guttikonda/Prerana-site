"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  BookOpen,
  ZoomIn,
  MessageCircle,
  Download,
  Heart,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Award,
  ShieldCheck,
  MapPin,
  Phone,
  Mail,
  PenTool,
  Star,
  Clock,
  Quote,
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
 * Ambient paper-plane & confetti canvas for Pop-Up Storybook World hero
 */
function PaperPlaneCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const planes = Array.from({ length: 9 }, (_, i) => ({
      x: (i / 9) * 1200,
      y: 60 + ((i * 73) % 380),
      vx: 0.65 + (i % 3) * 0.35,
      amp: 12 + (i % 4) * 5,
      phase: i * 0.9,
      size: 10 + (i % 3) * 4,
      color: ["#EA580C", "#0284C7", "#E11D48", "#059669"][i % 4],
    }));

    let tick = 0;
    const draw = () => {
      tick += 0.025;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const p of planes) {
        p.x += p.vx;
        if (p.x > canvas.width + 40) p.x = -40;
        const y = p.y + Math.sin(tick + p.phase) * p.amp;
        const dy = Math.cos(tick + p.phase) * 0.2;

        ctx.save();
        ctx.translate(p.x, y);
        ctx.rotate(dy);

        // Dotted flight trail
        ctx.strokeStyle = p.color + "35";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(-45, 0);
        ctx.lineTo(-8, 0);
        ctx.stroke();

        // Origami paper plane silhouette
        ctx.setLineDash([]);
        ctx.fillStyle = p.color + "CC";
        ctx.beginPath();
        ctx.moveTo(p.size, 0);
        ctx.lineTo(-p.size, -p.size * 0.55);
        ctx.lineTo(-p.size * 0.45, 0);
        ctx.lineTo(-p.size, p.size * 0.55);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      raf = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none opacity-75"
    />
  );
}

export function ConceptStorybookWorld() {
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
  const [moralPeeled, setMoralPeeled] = useState(false);
  const [activeSegmentIdx, setActiveSegmentIdx] = useState(0);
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

  useEffect(() => {
    setStoryPicIdx(0);
    setMoralPeeled(false);
    stop();
  }, [dailyTab, currentPos, stop]);

  const displayActivities = activities
    .filter((a) => a.id !== "act-handwriting" && a.id !== "act-women-empowerment")
    .slice(0, 4);

  const dialAngle = -(currentPos * (360 / Math.max(facts.length, 1)));

  return (
    <div
      className="min-h-screen bg-[#FFF9ED] text-[#1F2421] pb-24 selection:bg-amber-300 selection:text-warm-950"
      style={{
        backgroundImage:
          "radial-gradient(rgba(217, 119, 6, 0.08) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      {/* Storybook Ribbon Navbar */}
      <header className="sticky top-0 z-50 bg-[#FFFDF8]/95 backdrop-blur-md border-b-2 border-dashed border-amber-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <Link href="/designs/1" className="flex items-center gap-2.5 shrink-0">
            <div className="relative w-10 h-10 rounded-xl overflow-hidden border-2 border-amber-500 rotate-[-3deg] shadow-sm bg-white">
              <Image
                src="/images/prerana-logo.jpeg"
                alt="Prerana Logo"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <span className="font-heading font-bold text-base sm:text-lg block leading-none text-amber-950">
                PRERANA BOOKWORLD
              </span>
              <span className="text-[10px] font-extrabold text-orange-600 tracking-widest uppercase">
                Pop-Up Storybook Edition
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-5 text-xs font-extrabold text-amber-950/80">
            <a href="#c1-daily" className="hover:text-orange-600 transition-colors">
              🌟 Daily Story & Word
            </a>
            <a href="#c1-handwriting" className="hover:text-orange-600 transition-colors">
              ✍️ Handwriting Slate
            </a>
            <a href="#c1-magazines" className="hover:text-orange-600 transition-colors">
              📖 Magazines & E-Books
            </a>
            <a href="#c1-women" className="hover:text-orange-600 transition-colors">
              🌸 Women Power
            </a>
            <a href="#c1-support" className="hover:text-orange-600 transition-colors">
              💛 Mission & Support
            </a>
          </nav>

          <a
            href={whatsappChannel}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#25D366] text-white text-xs font-extrabold shadow-sm hover:scale-105 transition-transform shrink-0"
          >
            <MessageCircle className="w-3.5 h-3.5 fill-white" />
            <span className="hidden sm:inline">WhatsApp Channel</span>
            <span className="sm:hidden">WhatsApp</span>
          </a>
        </div>
      </header>

      {/* 1. HERO: Pop-Up Book Spread + Paper Airplanes */}
      <section className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-20 border-b-4 border-amber-200/80">
        <PaperPlaneCanvas />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <motion.div
                whileHover={{ rotate: -2, scale: 1.03 }}
                className="inline-flex items-center gap-2 bg-amber-200/70 border-2 border-amber-400 px-4 py-1.5 rounded-full text-xs font-extrabold text-amber-950 shadow-xs"
              >
                <span>✨ Ages 7+ Curious Explorers • Govt & Private Schools</span>
              </motion.div>

              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold font-heading leading-[1.08] text-[#1F2421]">
                Open a Page of{" "}
                <span className="relative inline-block px-2 text-white">
                  <span className="absolute inset-0 bg-gradient-to-r from-orange-500 to-rose-500 -rotate-1 rounded-2xl shadow-md" />
                  <span className="relative">Wonder</span>
                </span>{" "}
                Every Single Day!
              </h1>

              <p className="text-base sm:text-lg text-amber-950/80 font-semibold leading-relaxed">
                Welcome to <strong>Prerana Digital Children&apos;s Magazine</strong> — daily
                <em> Words of Wisdom</em>, Panchatantra <em>Moral Comics</em>, India & World{" "}
                <em>Amazing Facts</em>, interactive <em>Handwriting Craft</em>, Women Empowerment & free e-books.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="#c1-daily"
                  className="px-6 py-3.5 rounded-2xl bg-[#1F2421] text-amber-200 font-extrabold text-sm shadow-[4px_4px_0_#EA580C] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all inline-flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  Unfold Today&apos;s Story
                </a>
                <a
                  href="#c1-magazines"
                  className="px-6 py-3.5 rounded-2xl bg-white border-2 border-[#1F2421] text-[#1F2421] font-extrabold text-sm shadow-[4px_4px_0_#0284C7] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all inline-flex items-center gap-2"
                >
                  <BookOpen className="w-4 h-4 text-sky-600" />
                  Flip Issue #{magazines[0]?.issueNumber || 9}
                </a>
              </div>
            </div>

            {/* Right Pop-Up Framed Illustration */}
            <div className="lg:col-span-6 relative">
              {/* Decorative Washi Tape Stickers */}
              <div className="hidden sm:block absolute -top-3 left-10 w-24 h-7 bg-amber-300/80 -rotate-6 z-20 shadow-xs border border-amber-400/50" />
              <div className="hidden sm:block absolute -top-3 right-12 w-24 h-7 bg-rose-300/80 rotate-6 z-20 shadow-xs border border-rose-400/50" />

              <motion.div
                whileHover={{ y: -6, rotate: -0.8 }}
                transition={{ type: "spring", stiffness: 250 }}
                className="relative bg-white p-3 sm:p-4 rounded-[2rem] border-2 border-[#1F2421] shadow-[10px_10px_0_#F59E0B]"
              >
                <div className="relative aspect-[4/3] rounded-[1.4rem] overflow-hidden bg-amber-50">
                  <Image
                    src="/images/hero-students-wonder.jpg"
                    alt="Students in everyday casual attire reading a glowing Prerana storybook together"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="mt-3 flex items-center justify-end gap-2 px-2">
                  <span className="text-xs font-extrabold text-amber-900">
                    📖 Issue #{magazines[0]?.issueNumber || 9}
                  </span>
                  <span className="text-xs font-extrabold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                    100% Free
                  </span>
                </div>
              </motion.div>

              {/* Bouncing Chatur Bookmark */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-left-6 bg-[#FFFDF7] border-2 border-[#1F2421] rounded-2xl p-3 shadow-[5px_5px_0_#1F2421] flex items-center gap-3 max-w-xs z-20"
              >
                <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-orange-500 shrink-0">
                  <Image src="/images/mascot-tiger.jpeg" alt="Chatur Tiger" fill className="object-cover" priority />
                </div>
                <div className="text-xs">
                  <p className="font-extrabold text-orange-700 font-heading">Chatur&apos;s Bookmark Note 🐯</p>
                  <p className="font-semibold text-warm-700 leading-tight">
                    Spin the Fact Dial & peel today&apos;s Secret Moral flap below!
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Bookmark Ribbon Quick Dock */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-12">
            {[
              { emoji: "🌟", label: "Word of Wisdom", href: "#c1-daily", tint: "bg-amber-100 border-amber-400" },
              { emoji: "🦁", label: "Moral Stories", href: "#c1-daily", tint: "bg-orange-100 border-orange-400" },
              { emoji: "🎡", label: "Fact Spinner", href: "#c1-daily", tint: "bg-sky-100 border-sky-400" },
              { emoji: "✍️", label: "Trace Slate", href: "#c1-handwriting", tint: "bg-emerald-100 border-emerald-400" },
              { emoji: "📖", label: "Origami Mags", href: "#c1-magazines", tint: "bg-purple-100 border-purple-400" },
              { emoji: "🌸", label: "Women Power", href: "#c1-women", tint: "bg-rose-100 border-rose-400" },
            ].map((b, i) => (
              <motion.a
                key={b.label}
                href={b.href}
                whileHover={{ y: -5, rotate: i % 2 === 0 ? -1.5 : 1.5 }}
                className={cn(
                  "rounded-2xl border-2 px-3 py-3 flex items-center gap-2.5 font-extrabold text-xs sm:text-sm shadow-sm transition-shadow hover:shadow-md",
                  b.tint
                )}
              >
                <span className="text-xl">{b.emoji}</span>
                <span>{b.label}</span>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* 2. DAILY POP-UP STAGE: Word + Peelable Moral Flap + Spinning Fact Dial + Gita */}
      <section id="c1-daily" className="py-16 sm:py-20 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <span className="inline-block bg-orange-100 border border-orange-300 text-orange-800 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider mb-2">
                📬 Fresh From Prerana WhatsApp Channel
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-heading">
                Today&apos;s Interactive Storybook Drops
              </h2>
            </div>

            {/* Animated Ink-Tab Bar */}
            <div className="flex flex-wrap gap-2 bg-white p-1.5 rounded-2xl border-2 border-[#1F2421] shadow-[4px_4px_0_#1F2421]">
              {[
                { id: "word_of_the_day" as const, label: `🌟 Word (${words.length})` },
                { id: "moral_story" as const, label: `🦁 Moral Comic (${stories.length})` },
                { id: "amazing_fact" as const, label: `🎡 Fact Wheel (${facts.length})` },
                { id: "bhagavad_gita" as const, label: `🪷 Gita (${gitaVerses.length})` },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setDailyTab(t.id)}
                  className={cn(
                    "relative px-3.5 py-2 rounded-xl text-xs font-extrabold transition-colors cursor-pointer",
                    dailyTab === t.id ? "text-white" : "text-warm-800 hover:bg-amber-50"
                  )}
                >
                  {dailyTab === t.id && (
                    <motion.span
                      layoutId="c1-daily-pill"
                      className="absolute inset-0 bg-[#EA580C] rounded-xl -z-0"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    />
                  )}
                  <span className="relative z-10">{t.label}</span>
                </button>
              ))}
            </div>
          </div>

          {currentItem && (
            <AnimatePresence mode="wait">
              <motion.div
                key={`${dailyTab}-${currentItem.id}`}
                initial={{ opacity: 0, y: 18, rotateX: 8 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-[2rem] border-2 border-[#1F2421] shadow-[10px_10px_0_#FBBF24] p-5 sm:p-8"
              >
                {/* WORD OF WISDOM SPREAD */}
                {dailyTab === "word_of_the_day" && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-5">
                      {currentItem.cardImage && (
                        <button
                          type="button"
                          onClick={() =>
                            setZoomImage({
                              src: currentItem.cardImage!,
                              title: `Word of Wisdom: ${currentItem.word}`,
                            })
                          }
                          className="group relative w-full aspect-[4/4.3] rounded-3xl overflow-hidden border-2 border-[#1F2421] bg-amber-50 cursor-pointer block"
                        >
                          <Image
                            key={currentItem.cardImage}
                            src={currentItem.cardImage}
                            alt={currentItem.word || "Word of Wisdom"}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <span className="absolute bottom-3 right-3 bg-white/95 border border-[#1F2421] px-3 py-1 rounded-full text-xs font-extrabold flex items-center gap-1 shadow">
                            <ZoomIn className="w-3.5 h-3.5" /> Zoom Poster
                          </span>
                        </button>
                      )}
                    </div>

                    <div className="lg:col-span-7 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <span className="text-xs font-extrabold uppercase tracking-wider text-orange-600">
                            Word of Wisdom #{currentPos + 1} of {words.length}
                          </span>
                          <h3 className="text-3xl sm:text-5xl font-bold font-heading text-[#1F2421]">
                            {currentItem.word}
                          </h3>
                          <p className="text-sm font-bold text-sky-700 font-mono mt-0.5">
                            {currentItem.phonetic}
                          </p>
                        </div>

                        <ListenButton
                          isSpeaking={isSpeaking}
                          onClick={() => speak(getSpeechTextForDailyItem(currentItem))}
                          className="bg-amber-400 hover:bg-amber-300 text-[#1F2421] border-2 border-[#1F2421] shadow-[3px_3px_0_#1F2421]"
                        />
                      </div>

                      <p className="text-base sm:text-lg font-bold text-warm-800 bg-amber-50/90 border-2 border-dashed border-amber-300 rounded-2xl p-4">
                        {currentItem.meaning}
                      </p>

                      {currentItem.wordBreakdown && (
                        <div className="inline-flex items-center gap-2 bg-sky-100 border border-sky-300 px-3.5 py-2 rounded-xl text-xs font-extrabold text-sky-900">
                          🧩 Word Puzzle: {currentItem.wordBreakdown}
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3.5">
                          <span className="text-[11px] font-extrabold text-emerald-700 uppercase block mb-1">
                            🏠 At Home
                          </span>
                          <p className="text-xs font-semibold text-warm-800">{currentItem.usageHome}</p>
                        </div>
                        <div className="rounded-2xl bg-purple-50 border border-purple-200 p-3.5">
                          <span className="text-[11px] font-extrabold text-purple-700 uppercase block mb-1">
                            🎒 At School
                          </span>
                          <p className="text-xs font-semibold text-warm-800">{currentItem.usageWork}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* MORAL PICTURE STORY SPREAD WITH PEELABLE MORAL FLAP */}
                {dailyTab === "moral_story" && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-6 space-y-3">
                      {(() => {
                        const pics =
                          currentItem.storyImages && currentItem.storyImages.length > 0
                            ? currentItem.storyImages
                            : currentItem.cardImage
                            ? [currentItem.cardImage]
                            : [];
                        const activePic = pics[storyPicIdx] || pics[0];
                        return (
                          <>
                            {activePic && (
                              <button
                                type="button"
                                onClick={() =>
                                  setZoomImage({
                                    src: activePic,
                                    title: currentItem.storyTitle || "Moral Comic",
                                  })
                                }
                                className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden border-2 border-[#1F2421] bg-amber-50 cursor-pointer block group"
                              >
                                <Image
                                  key={activePic}
                                  src={activePic}
                                  alt={currentItem.storyTitle || "Moral Picture Story"}
                                  fill
                                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <span className="absolute bottom-3 right-3 bg-white/95 border border-[#1F2421] px-3 py-1 rounded-full text-xs font-extrabold flex items-center gap-1">
                                  <ZoomIn className="w-3.5 h-3.5" /> Enlarge Panel
                                </span>
                              </button>
                            )}
                            {pics.length > 1 && (
                              <div className="flex gap-2">
                                {pics.map((_, pIdx) => (
                                  <button
                                    key={pIdx}
                                    type="button"
                                    onClick={() => setStoryPicIdx(pIdx)}
                                    className={cn(
                                      "px-3 py-1.5 rounded-xl text-xs font-extrabold border-2 cursor-pointer",
                                      storyPicIdx === pIdx
                                        ? "bg-orange-500 text-white border-[#1F2421]"
                                        : "bg-amber-50 border-amber-300 text-warm-800"
                                    )}
                                  >
                                    Panel {pIdx + 1}
                                  </button>
                                ))}
                              </div>
                            )}
                          </>
                        );
                      })()}
                    </div>

                    <div className="lg:col-span-6 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-extrabold bg-orange-100 text-orange-800 px-3 py-1 rounded-full">
                          {currentItem.storyCategory}
                        </span>
                        <ListenButton
                          isSpeaking={isSpeaking}
                          onClick={() => speak(getSpeechTextForDailyItem(currentItem))}
                          label="Read Story Aloud"
                          className="bg-amber-400 text-[#1F2421] border-2 border-[#1F2421]"
                        />
                      </div>

                      <h3 className="text-3xl font-bold font-heading">{currentItem.storyTitle}</h3>
                      <p className="text-sm sm:text-base font-semibold text-warm-800 leading-relaxed">
                        {currentItem.storyText}
                      </p>

                      {/* 3D Peelable Sticker Flap for the Secret Moral */}
                      <motion.button
                        type="button"
                        onClick={() => setMoralPeeled((prev) => !prev)}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        className="w-full text-left rounded-3xl border-2 border-[#1F2421] overflow-hidden cursor-pointer shadow-[5px_5px_0_#1F2421]"
                      >
                        <AnimatePresence mode="wait">
                          {moralPeeled ? (
                            <motion.div
                              key="revealed"
                              initial={{ rotateX: 90, opacity: 0 }}
                              animate={{ rotateX: 0, opacity: 1 }}
                              exit={{ rotateX: -90, opacity: 0 }}
                              transition={{ duration: 0.35 }}
                              className="bg-gradient-to-r from-emerald-100 to-teal-100 p-5"
                            >
                              <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 block mb-1">
                                ✨ Secret Moral Unfolded! (Tap to fold back)
                              </span>
                              <p className="font-bold font-heading text-base sm:text-lg text-emerald-950">
                                &ldquo;{currentItem.moral}&rdquo;
                              </p>
                            </motion.div>
                          ) : (
                            <motion.div
                              key="covered"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              className="bg-gradient-to-r from-amber-300 via-yellow-300 to-orange-300 p-5 flex items-center justify-between"
                            >
                              <div>
                                <span className="text-xs font-extrabold uppercase tracking-wider text-amber-950 block">
                                  🎁 Panchatantra Secret Moral Flap
                                </span>
                                <span className="font-bold font-heading text-lg text-[#1F2421]">
                                  Tap to Peel Open Today&apos;s Lesson!
                                </span>
                              </div>
                              <span className="text-2xl animate-bounce">👇</span>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.button>
                    </div>
                  </div>
                )}

                {/* AMAZING FACTS: SPINNING WONDER DIAL */}
                {dailyTab === "amazing_fact" && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-5 flex flex-col items-center">
                      <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
                        {/* Rotating outer fact buttons ring */}
                        <motion.div
                          animate={{ rotate: dialAngle }}
                          transition={{ type: "spring", stiffness: 120, damping: 16 }}
                          className="absolute inset-0 rounded-full border-4 border-dashed border-sky-400 bg-sky-50/70"
                        >
                          {facts.map((f, idx) => {
                            const angleRad = (idx / Math.max(facts.length, 1)) * Math.PI * 2 - Math.PI / 2;
                            const r = 104;
                            const x = Math.cos(angleRad) * r;
                            const y = Math.sin(angleRad) * r;
                            return (
                              <button
                                key={f.id}
                                type="button"
                                onClick={() => setItemIdx((p) => ({ ...p, amazing_fact: idx }))}
                                style={{
                                  left: `calc(50% + ${x}px - 18px)`,
                                  top: `calc(50% + ${y}px - 18px)`,
                                  transform: `rotate(${-dialAngle}deg)`,
                                }}
                                title={f.factTitle}
                                className={cn(
                                  "absolute w-9 h-9 rounded-full border-2 font-extrabold text-xs flex items-center justify-center cursor-pointer transition-colors",
                                  idx === currentPos
                                    ? "bg-orange-500 text-white border-[#1F2421] scale-125 shadow-md"
                                    : "bg-white text-sky-900 border-sky-300 hover:bg-amber-200"
                                )}
                              >
                                {idx + 1}
                              </button>
                            );
                          })}
                        </motion.div>

                        {/* Center Spin Trigger */}
                        <button
                          type="button"
                          onClick={() =>
                            setItemIdx((p) => ({
                              ...p,
                              amazing_fact: (currentPos + 1) % Math.max(facts.length, 1),
                            }))
                          }
                          className="relative z-10 w-24 h-24 rounded-full bg-[#1F2421] text-amber-300 border-4 border-amber-400 shadow-xl flex flex-col items-center justify-center cursor-pointer hover:scale-105 active:scale-95 transition-transform"
                        >
                          <RotateCw className="w-6 h-6 mb-0.5" />
                          <span className="text-[11px] font-extrabold uppercase">Spin Fact!</span>
                        </button>
                      </div>
                      <p className="text-xs font-bold text-sky-800 mt-3 text-center">
                        Tap any number or &ldquo;Spin Fact!&rdquo; to explore India & World Wonders
                      </p>
                    </div>

                    <div className="lg:col-span-7 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-2xl sm:text-3xl font-bold font-heading">
                          {currentItem.factTitle}
                        </h3>
                        <ListenButton
                          isSpeaking={isSpeaking}
                          onClick={() => speak(getSpeechTextForDailyItem(currentItem))}
                          className="bg-sky-500 text-white border-2 border-[#1F2421]"
                        />
                      </div>

                      {currentItem.cardImage && (
                        <button
                          type="button"
                          onClick={() =>
                            setZoomImage({
                              src: currentItem.cardImage!,
                              title: currentItem.factTitle || "Amazing Fact",
                            })
                          }
                          className="relative w-full h-52 sm:h-60 rounded-2xl overflow-hidden border-2 border-[#1F2421] cursor-pointer block"
                        >
                          <Image
                            key={currentItem.cardImage}
                            src={currentItem.cardImage}
                            alt={currentItem.factTitle || "Amazing Fact"}
                            fill
                            className="object-cover"
                          />
                        </button>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="rounded-2xl bg-orange-50 border-2 border-orange-200 p-4">
                          <span className="text-xs font-extrabold text-orange-700 block mb-1">
                            🇮🇳 {currentItem.indiaFactTitle}
                          </span>
                          <p className="text-xs font-semibold text-warm-800">{currentItem.indiaFactText}</p>
                        </div>
                        <div className="rounded-2xl bg-sky-50 border-2 border-sky-200 p-4">
                          <span className="text-xs font-extrabold text-sky-700 block mb-1">
                            🌍 {currentItem.worldFactTitle}
                          </span>
                          <p className="text-xs font-semibold text-warm-800">{currentItem.worldFactText}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* GITA SLOKHA */}
                {dailyTab === "bhagavad_gita" && (
                  <div className="space-y-5 max-w-4xl mx-auto">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="bg-amber-200 text-amber-950 px-3.5 py-1 rounded-full text-xs font-extrabold">
                        🪷 Bhagavad Gita • {currentItem.chapterVerse}
                      </span>
                      <ListenButton
                        isSpeaking={isSpeaking}
                        onClick={() => speak(getSpeechTextForDailyItem(currentItem))}
                        className="bg-amber-400 text-[#1F2421] border-2 border-[#1F2421]"
                      />
                    </div>
                    <p className="text-xl sm:text-2xl font-bold font-heading text-orange-800 whitespace-pre-line bg-amber-50 p-5 rounded-2xl border-2 border-amber-300 text-center">
                      {currentItem.sanskrit}
                    </p>
                    <p className="text-sm font-bold italic text-warm-700 text-center">
                      {currentItem.transliteration}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="bg-white border-2 border-amber-200 rounded-2xl p-4">
                        <span className="text-xs font-extrabold text-amber-700 block mb-1">English Meaning</span>
                        <p className="text-sm font-semibold text-warm-800">{currentItem.englishMeaning}</p>
                      </div>
                      <div className="bg-white border-2 border-orange-200 rounded-2xl p-4">
                        <span className="text-xs font-extrabold text-orange-700 block mb-1">Telugu Meaning (తెలుగు)</span>
                        <p className="text-sm font-semibold text-warm-800">{currentItem.teluguMeaning}</p>
                      </div>
                    </div>
                    <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-4">
                      <span className="text-xs font-extrabold text-emerald-800 uppercase block mb-1">
                        💡 Practical Lesson for Young Minds
                      </span>
                      <p className="text-sm font-bold text-emerald-950">{currentItem.practicalLesson}</p>
                    </div>
                  </div>
                )}

                {/* Bottom Card Stepper + Archive Link */}
                <div className="flex flex-wrap items-center justify-between gap-3 mt-6 pt-5 border-t-2 border-dashed border-amber-200">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setItemIdx((p) => ({
                          ...p,
                          [dailyTab]: (currentPos - 1 + activeList.length) % activeList.length,
                        }))
                      }
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-xs font-extrabold cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" /> Prev Card
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setItemIdx((p) => ({
                          ...p,
                          [dailyTab]: (currentPos + 1) % activeList.length,
                        }))
                      }
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-xs font-extrabold cursor-pointer"
                    >
                      Next Card <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <Link
                    href="/daily-learning"
                    className="text-xs font-extrabold text-orange-700 hover:underline"
                  >
                    Open Full Daily Archive ({words.length + stories.length + facts.length + gitaVerses.length} items) →
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </section>

      {/* 3. PRERANA HANDWRITING SLATE + TIPS */}
      <section
        id="c1-handwriting"
        className="py-16 bg-gradient-to-b from-emerald-50/70 to-sky-50/60 border-y-2 border-[#1F2421] scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-1.5 bg-emerald-200 border border-emerald-400 text-emerald-950 px-3.5 py-1 rounded-full text-xs font-extrabold uppercase">
                <PenTool className="w-3.5 h-3.5" /> Prerana Handwriting School Program
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-heading">
                Try Our Magic Tracing Notebook & Neat Writing Club!
              </h2>
              <p className="text-sm sm:text-base font-semibold text-warm-800">
                We conduct joyful handwriting camps across both <strong>Government & Private Schools</strong> for Class 2–10 students — improving English cursive & Telugu strokes!
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {HANDWRITING_TIPS.map((tip) => (
                  <div
                    key={tip.title}
                    className="bg-white rounded-2xl border-2 border-[#1F2421] p-3.5 shadow-[3px_3px_0_#10B981]"
                  >
                    <span className="text-xl block mb-1">{tip.emoji}</span>
                    <h3 className="font-bold font-heading text-sm">{tip.title}</h3>
                    <p className="text-xs text-warm-700 mt-0.5">{tip.desc}</p>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setActionModal("handwriting")}
                className="px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm border-2 border-[#1F2421] shadow-[4px_4px_0_#1F2421] cursor-pointer"
              >
                ✍️ Book Free Handwriting Workshop at Your School
              </button>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <HandwritingTracePad variant="parchment" />
              <div className="relative h-44 rounded-3xl overflow-hidden border-2 border-[#1F2421] shadow-[5px_5px_0_#1F2421]">
                <Image
                  src="/images/program-handwriting.jpg"
                  alt="Students in formal casual clothes happily practicing neat handwriting"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ORIGAMI SEGMENTS + MAGAZINES & FREE E-BOOKS */}
      <section id="c1-magazines" className="py-16 sm:py-20 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Origami 3-Age Segment Selector */}
          <div>
            <div className="text-center max-w-2xl mx-auto mb-8">
              <span className="bg-purple-100 text-purple-900 border border-purple-300 px-3 py-1 rounded-full text-xs font-extrabold uppercase">
                🎯 Three Dedicated Age Editions
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-heading mt-2">
                Fold Out Your Age Group!
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {SEGMENTS_DATA.map((seg, i) => {
                const open = activeSegmentIdx === i;
                return (
                  <motion.div
                    key={seg.id}
                    layout
                    onClick={() => setActiveSegmentIdx(i)}
                    className={cn(
                      "rounded-3xl border-2 border-[#1F2421] p-6 cursor-pointer transition-colors",
                      open
                        ? "bg-amber-200/80 shadow-[8px_8px_0_#1F2421]"
                        : "bg-white hover:bg-amber-50 shadow-[4px_4px_0_#E5E7EB]"
                    )}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-3xl">{seg.emoji}</span>
                      <span className="text-xs font-extrabold bg-white border border-[#1F2421] px-2.5 py-0.5 rounded-full">
                        {seg.age}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold font-heading">{seg.title}</h3>
                    <p className="text-xs font-extrabold text-orange-700 mb-2">{seg.tagline}</p>
                    <p className="text-xs font-semibold text-warm-800 mb-3">{seg.description}</p>
                    <ul className="space-y-1 text-xs font-bold text-warm-900 mb-4">
                      {seg.highlights.map((h) => (
                        <li key={h}>✓ {h}</li>
                      ))}
                    </ul>
                    <Link
                      href={seg.href}
                      className="text-xs font-extrabold text-orange-800 underline"
                    >
                      Read {seg.title} Issues →
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Tilted Magazine Spread */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl sm:text-3xl font-bold font-heading">
                📖 Monthly Digital Magazines
              </h2>
              <Link href="/magazines" className="text-xs font-extrabold text-orange-700 underline">
                All {magazines.length} Issues →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {magazines.slice(0, 3).map((mag, idx) => (
                <motion.div
                  key={mag.id}
                  whileHover={{ y: -8, rotate: idx % 2 === 0 ? -1.5 : 1.5 }}
                  className="bg-white rounded-3xl border-2 border-[#1F2421] p-4 shadow-[6px_6px_0_#1F2421] flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-warm-200 mb-4">
                      <Image src={mag.coverImage} alt={mag.title} fill className="object-cover" />
                    </div>
                    <span className="text-[11px] font-extrabold text-orange-700">
                      Issue #{mag.issueNumber} • {mag.monthYear}
                    </span>
                    <h3 className="font-bold font-heading text-lg mt-0.5 mb-1">{mag.title}</h3>
                    <p className="text-xs text-warm-700 line-clamp-2">{mag.description}</p>
                  </div>
                  <Link
                    href={`/magazines/${mag.slug}`}
                    className="mt-4 block text-center py-2.5 rounded-xl bg-amber-400 border-2 border-[#1F2421] font-extrabold text-xs hover:bg-amber-300"
                  >
                    Open Flipbook
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

          {/* E-Books Row */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl sm:text-3xl font-bold font-heading">
                📚 Free E-Books & Activity Workbooks
              </h2>
              <Link href="/books" className="text-xs font-extrabold text-sky-700 underline">
                Full Library →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {books.slice(0, 4).map((book) => (
                <div
                  key={book.id}
                  className="bg-white rounded-2xl border-2 border-[#1F2421] p-3.5 shadow-[4px_4px_0_#0EA5E9] flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[4/4.5] rounded-xl overflow-hidden mb-3">
                      <Image src={book.coverImage} alt={book.title} fill className="object-cover" />
                    </div>
                    <span className="text-[10px] font-extrabold bg-sky-100 text-sky-800 px-2 py-0.5 rounded-full">
                      {book.ageGroup}
                    </span>
                    <h3 className="font-bold font-heading text-sm mt-1.5">{book.title}</h3>
                  </div>
                  <a
                    href={book.downloadUrl}
                    download
                    className="mt-3 py-2 rounded-xl bg-sky-500 text-white font-extrabold text-xs flex items-center justify-center gap-1.5 hover:bg-sky-600"
                  >
                    <Download className="w-3.5 h-3.5" /> Free PDF ({book.fileSize})
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. WOMEN EMPOWERMENT + ACTIVITIES & YOUNG CREATORS */}
      <section
        id="c1-women"
        className="py-16 bg-rose-50/70 border-y-2 border-[#1F2421] scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="relative aspect-video rounded-3xl overflow-hidden border-2 border-[#1F2421] shadow-[7px_7px_0_#E11D48]">
                <Image
                  src="/images/women-empowerment.jpg"
                  alt="Women mentors and girls in community circle"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="bg-white rounded-2xl border-2 border-[#1F2421] p-4 flex items-center gap-3">
                <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-rose-400 shrink-0 bg-[#F8F5EF]">
                  <Image
                    src="/images/founder-parijatha-portrait.jpg"
                    alt="Mrs. Parijatha Venkata Narendra"
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <div className="text-xs">
                  <span className="font-extrabold text-rose-700 uppercase block">
                    🌸 Women Empowerment Wing
                  </span>
                  <p className="font-bold text-sm">Mrs. Parijatha Venkata Narendra</p>
                  <p className="text-warm-600 italic">
                    &ldquo;Educate a Mother, Empower a Generation.&rdquo;
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold font-heading">
                Empowered Mothers & Educators Shape Confident Children
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {WOMEN_PILLARS.map((p) => (
                  <div
                    key={p.title}
                    className="bg-white rounded-2xl border-2 border-[#1F2421] p-4 shadow-[4px_4px_0_#FB7185]"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-2xl">{p.emoji}</span>
                      <span className="text-[10px] font-extrabold bg-rose-100 text-rose-800 px-2 py-0.5 rounded-full">
                        {p.badge}
                      </span>
                    </div>
                    <h3 className="font-bold font-heading text-sm">{p.title}</h3>
                    <p className="text-xs text-warm-700 mt-1">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Community Activities + Young Creators */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7">
              <h3 className="text-2xl font-bold font-heading mb-4">
                🎨 Programs Already Done & Live Initiatives
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {displayActivities.map((act) => (
                  <Link
                    key={act.id}
                    href={`/activities/${act.slug}`}
                    className="bg-white rounded-2xl border-2 border-[#1F2421] overflow-hidden hover:-translate-y-1 transition-transform"
                  >
                    <div className="relative h-36">
                      <Image src={act.image} alt={act.title} fill className="object-cover" />
                    </div>
                    <div className="p-3.5">
                      <span className="text-[10px] font-extrabold text-orange-700 uppercase">
                        {act.category} • {act.status}
                      </span>
                      <h4 className="font-bold font-heading text-sm mt-0.5 line-clamp-2">
                        {act.title}
                      </h4>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <h3 className="text-2xl font-bold font-heading mb-4">
                🏆 Young Creators Wall of Fame
              </h3>
              <div className="space-y-3">
                {CREATOR_ENTRIES.map((c) => (
                  <div
                    key={c.title}
                    className="bg-white rounded-2xl border-2 border-[#1F2421] p-3.5 flex gap-3 items-center shadow-xs"
                  >
                    <div className="relative w-16 h-16 rounded-xl overflow-hidden border border-warm-200 shrink-0">
                      <Image src={c.image} alt={c.title} fill className="object-cover" />
                    </div>
                    <div>
                      <span className="text-[10px] font-extrabold text-emerald-700">{c.issue} • {c.type}</span>
                      <h4 className="font-bold font-heading text-sm">{c.title}</h4>
                      <p className="text-[11px] font-semibold text-warm-600">{c.author} — {c.school}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. STATS, VOICES, FOUNDERS & SUPPORT MISSION */}
      <section id="c1-support" className="py-16 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Stamp Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {IMPACT_STATS.map((s) => (
              <div
                key={s.label}
                className="bg-white rounded-3xl border-2 border-[#1F2421] p-5 text-center shadow-[5px_5px_0_#F59E0B]"
              >
                <span className="text-3xl block mb-1">{s.emoji}</span>
                <p className="text-3xl font-bold font-heading text-orange-600">
                  {s.end}{s.suffix}
                </p>
                <p className="text-xs font-extrabold text-warm-800">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Voices */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIALS_DATA.map((t) => (
              <div
                key={t.author}
                className="bg-[#FFFDF7] rounded-3xl border-2 border-[#1F2421] p-5 flex flex-col justify-between"
              >
                <div>
                  <Quote className="w-6 h-6 text-amber-500 mb-2" />
                  <p className="text-xs sm:text-sm italic text-warm-800 font-semibold leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="pt-3 mt-4 border-t border-amber-200">
                  <p className="font-bold text-sm">{t.author}</p>
                  <p className="text-[11px] font-bold text-orange-700">{t.role}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Founders + Support Mission */}
          <div className="rounded-[2.25rem] bg-[#1F2421] text-white p-6 sm:p-10 border-2 border-[#1F2421] shadow-[10px_10px_0_#EA580C]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <span className="inline-flex items-center gap-1.5 bg-amber-400/20 border border-amber-300/40 text-amber-300 px-3 py-1 rounded-full text-xs font-extrabold">
                  <Clock className="w-3.5 h-3.5" />
                  {funding.comingSoonNote || SITE_CONFIG.funding.comingSoonNote}
                </span>
                <h2 className="text-3xl font-bold font-heading">
                  {funding.headline || SITE_CONFIG.funding.headline}
                </h2>
                <p className="text-sm text-amber-100/85 leading-relaxed">
                  {funding.notice || SITE_CONFIG.funding.notice}
                </p>
                <div className="flex flex-wrap gap-3 text-xs font-bold text-emerald-300">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4" /> CIN: {SITE_CONFIG.legal.cin}
                  </span>
                  <span className="flex items-center gap-1">
                    <Award className="w-4 h-4" /> Darpan: {SITE_CONFIG.legal.darpanId}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActionModal("support")}
                  className="px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#1F2421] font-extrabold text-sm cursor-pointer"
                >
                  💛 Pledge Support / Partner With Us
                </button>
              </div>

              <div className="lg:col-span-6 space-y-3">
                {SPONSOR_WAYS.map((w) => (
                  <div key={w.title} className="bg-white/10 rounded-2xl p-3.5 flex gap-3 items-start">
                    <span className="text-2xl">{w.emoji}</span>
                    <div>
                      <h4 className="font-bold text-sm">{w.title}</h4>
                      <p className="text-xs text-amber-100/80">{w.desc}</p>
                    </div>
                  </div>
                ))}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {team.map((m) => (
                    <div key={m.id} className="bg-white/10 rounded-2xl p-3 flex items-center gap-2.5">
                      <div className="relative w-11 h-11 rounded-full overflow-hidden shrink-0 border border-amber-300">
                        <Image src={m.image} alt={m.name} fill className="object-cover" />
                      </div>
                      <div className="text-xs">
                        <p className="font-bold text-white leading-tight">{m.name}</p>
                        <p className="text-amber-300 text-[10px] font-bold">{m.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <footer className="text-center text-xs font-bold text-warm-600 space-y-1 pt-4">
            <p>
              {SITE_CONFIG.foundationName} • {SITE_CONFIG.address.street}, {SITE_CONFIG.address.city},{" "}
              {SITE_CONFIG.address.state} - {SITE_CONFIG.address.zip}
            </p>
            <p className="flex flex-wrap items-center justify-center gap-4">
              <span className="inline-flex items-center gap-1"><Phone className="w-3 h-3" /> {SITE_CONFIG.phone}</span>
              <span className="inline-flex items-center gap-1"><Mail className="w-3 h-3" /> {SITE_CONFIG.email}</span>
            </p>
          </footer>
        </div>
      </section>

      <PosterLightboxModal image={zoomImage} onClose={() => setZoomImage(null)} />
      <QuickActionModal mode={actionModal} onClose={() => setActionModal(null)} />
      <DesignSwitcherBar activeId="1" />
    </div>
  );
}
