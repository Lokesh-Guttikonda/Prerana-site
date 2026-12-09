"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Rocket,
  Star,
  ZoomIn,
  MessageCircle,
  Download,
  PenTool,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Award,
  Clock,
  BookOpen,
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
 * Interactive pointer-reactive starfield + occasional shooting star canvas
 */
function CosmicStarfieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let mx = 0;
    let my = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const onMove = (e: MouseEvent) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 18;
      my = (e.clientY / window.innerHeight - 0.5) * 18;
    };
    window.addEventListener("mousemove", onMove);

    const stars = Array.from({ length: 85 }, (_, i) => ({
      x: ((i * 197) % 100) / 100,
      y: ((i * 313) % 100) / 100,
      r: 0.8 + (i % 3) * 0.8,
      depth: 0.3 + (i % 4) * 0.25,
      twinkle: i * 0.7,
      color: ["#FFFFFF", "#7DD3FC", "#FDE68A", "#F9A8D4"][i % 4],
    }));

    let tick = 0;
    const render = () => {
      tick += 0.03;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const s of stars) {
        const px = s.x * canvas.width + mx * s.depth;
        const py = s.y * canvas.height + my * s.depth;
        const alpha = 0.4 + 0.6 * Math.abs(Math.sin(tick + s.twinkle));
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-70"
    />
  );
}

/**
 * Pointer-tracked 3D Tilt wrapper for Cosmic cards
 */
function CosmicTiltCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 9, ry: px * 9 });
  };

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      style={{ transformStyle: "preserve-3d" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Animated Voice Equalizer during Speech Playback
 */
function AudioEqualizer({ active }: { active: boolean }) {
  return (
    <div className="flex items-end gap-1 h-5 px-2" aria-hidden="true">
      {[0.6, 1, 0.75, 0.9, 0.5].map((scale, i) => (
        <motion.span
          key={i}
          animate={
            active
              ? { height: ["25%", `${scale * 100}%`, "30%"] }
              : { height: "25%" }
          }
          transition={
            active
              ? { duration: 0.45 + i * 0.08, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0.2 }
          }
          className={cn(
            "w-1 rounded-full",
            active ? "bg-cyan-300" : "bg-white/30"
          )}
        />
      ))}
    </div>
  );
}

export function ConceptCosmicArcade() {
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
  const [earnedBadges, setEarnedBadges] = useState<string[]>(["explorer"]);
  const [zoomImage, setZoomImage] = useState<{ src: string; title: string } | null>(null);
  const [actionModal, setActionModal] = useState<"handwriting" | "support" | null>(null);

  const unlockBadge = (badge: string) => {
    setEarnedBadges((prev) => (prev.includes(badge) ? prev : [...prev, badge]));
  };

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
    stop();
  }, [dailyTab, currentPos, stop]);

  const displayActivities = activities
    .filter((a) => a.id !== "act-handwriting" && a.id !== "act-women-empowerment")
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-[#090D1F] text-slate-100 pb-24 relative overflow-x-hidden">
      <CosmicStarfieldCanvas />

      {/* Translucent Cosmic HUD Navbar */}
      <header className="sticky top-0 z-50 bg-[#0B1026]/85 backdrop-blur-xl border-b border-cyan-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <Link href="/designs/2" className="flex items-center gap-2.5 shrink-0">
            <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.5)]">
              <Image src="/images/prerana-logo.jpeg" alt="Prerana Logo" fill className="object-cover" />
            </div>
            <div>
              <span className="font-heading font-bold text-base sm:text-lg block leading-none text-white">
                PRERANA COSMOS
              </span>
              <span className="text-[10px] font-extrabold text-cyan-300 tracking-widest uppercase">
                Curiosity Arcade • Ages 7+
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-5 text-xs font-bold text-slate-300">
            <a href="#c2-daily" className="hover:text-cyan-300 transition-colors">Daily Beacon</a>
            <a href="#c2-handwriting" className="hover:text-cyan-300 transition-colors">Neon Trace Pad</a>
            <a href="#c2-magazines" className="hover:text-cyan-300 transition-colors">Mag Nebula</a>
            <a href="#c2-women" className="hover:text-cyan-300 transition-colors">Shakti Aurora</a>
            <a href="#c2-support" className="hover:text-cyan-300 transition-colors">Mission Fuel</a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-300 text-xs font-extrabold">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{earnedBadges.length}/5 Stars</span>
            </div>
            <a
              href={whatsappChannel}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#25D366] text-slate-950 text-xs font-extrabold hover:brightness-110 transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-slate-950" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </header>

      {/* 1. HERO: Glowing Planetary Portal + Orbiting Badges */}
      <section className="relative z-10 pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 text-xs font-extrabold">
                <Rocket className="w-3.5 h-3.5" />
                <span>Blast Off Into Learning • Govt & Private School Explorers</span>
              </div>

              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold font-heading leading-[1.08] text-white">
                Where Young Minds{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-amber-300 to-pink-400">
                  Spark Like Stars!
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-medium">
                Explore interactive <strong className="text-amber-300">Words of Wisdom</strong>,{" "}
                <strong className="text-pink-300">Panchatantra Moral Comics</strong>,{" "}
                <strong className="text-cyan-300">India & World Amazing Facts</strong>, Neon{" "}
                <strong className="text-emerald-300">Handwriting</strong> & free digital magazines. Earn Stars as you explore!
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="#c2-daily"
                  onClick={() => unlockBadge("word")}
                  className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-400 to-sky-500 text-slate-950 font-extrabold text-sm shadow-[0_0_25px_rgba(34,211,238,0.4)] hover:scale-105 transition-transform inline-flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  Launch Today&apos;s Drop
                </a>
                <a
                  href="#c2-handwriting"
                  className="px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-extrabold text-sm transition-colors inline-flex items-center gap-2"
                >
                  <PenTool className="w-4 h-4 text-amber-300" />
                  Try Neon Trace Pad
                </a>
              </div>

              {/* Mission Badges Progress Bar */}
              <div className="bg-white/5 border border-white/15 rounded-2xl p-3.5 max-w-md">
                <div className="flex justify-between text-xs font-extrabold mb-1.5">
                  <span className="text-cyan-300">🎮 Student Explorer Progress</span>
                  <span className="text-amber-300">{earnedBadges.length} / 5 Unlocked</span>
                </div>
                <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                  <motion.div
                    animate={{ width: `${(earnedBadges.length / 5) * 100}%` }}
                    transition={{ type: "spring", stiffness: 120 }}
                    className="h-full bg-gradient-to-r from-cyan-400 via-amber-400 to-pink-400"
                  />
                </div>
              </div>
            </div>

            {/* Right: Orbiting Planets + Glowing Circular Hero */}
            <div className="lg:col-span-6 flex items-center justify-center relative py-6">
              {/* Outer Orbiting Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
                className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-full border border-dashed border-cyan-400/40 flex items-center justify-center"
              >
                {[
                  { emoji: "🌟", label: "Words", pos: "-top-4 left-1/2 -translate-x-1/2" },
                  { emoji: "🦁", label: "Stories", pos: "top-1/2 -right-4 -translate-y-1/2" },
                  { emoji: "🌍", label: "Facts", pos: "-bottom-4 left-1/2 -translate-x-1/2" },
                  { emoji: "✍️", label: "Trace", pos: "top-1/2 -left-4 -translate-y-1/2" },
                ].map((orb) => (
                  <div
                    key={orb.label}
                    className={cn(
                      "absolute w-11 h-11 rounded-full bg-[#161D42] border-2 border-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.5)] flex items-center justify-center text-lg",
                      orb.pos
                    )}
                    title={orb.label}
                  >
                    {orb.emoji}
                  </div>
                ))}
              </motion.div>

              {/* Center Fixed Circular Illustration Portal */}
              <CosmicTiltCard className="absolute w-56 h-56 sm:w-72 sm:h-72 rounded-full p-1.5 bg-gradient-to-tr from-cyan-400 via-violet-500 to-amber-400 shadow-[0_0_50px_rgba(56,189,248,0.35)]">
                <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-[#090D1F]">
                  <Image
                    src="/images/hero-students-wonder.jpg"
                    alt="Curious students in formal everyday outfits discovering Prerana stories"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </CosmicTiltCard>

              {/* Floating Chatur Astronaut Tag */}
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-2 right-2 sm:bottom-6 sm:right-6 bg-[#141B3A]/95 backdrop-blur-md border border-amber-400/50 rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5 shadow-xl"
              >
                <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-amber-400">
                  <Image src="/images/mascot-tiger.jpeg" alt="Chatur Tiger" fill className="object-cover" priority />
                </div>
                <div className="text-xs">
                  <p className="font-extrabold text-amber-300">Captain Chatur 🐯</p>
                  <p className="text-[11px] text-slate-300">Click planets & collect 5 stars!</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. COSMIC DAILY BEACON + SOUND EQUALIZER */}
      <section id="c2-daily" className="relative z-10 py-14 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-cyan-300">
                🛰️ Live Signal From WhatsApp Channel
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white mt-1">
                Daily Curiosity Beacon
              </h2>
            </div>

            <div className="flex flex-wrap gap-2 bg-white/5 p-1.5 rounded-2xl border border-white/15">
              {[
                { id: "word_of_the_day" as const, label: "🌟 Word of Wisdom", badge: "word" },
                { id: "moral_story" as const, label: "🦁 Moral Comics", badge: "moral" },
                { id: "amazing_fact" as const, label: "🌍 Amazing Facts", badge: "fact" },
                { id: "bhagavad_gita" as const, label: "🪷 Gita Wisdom", badge: "gita" },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setDailyTab(t.id);
                    unlockBadge(t.badge);
                  }}
                  className={cn(
                    "relative px-3.5 py-2 rounded-xl text-xs font-extrabold cursor-pointer transition-colors",
                    dailyTab === t.id ? "text-slate-950" : "text-slate-300 hover:text-white"
                  )}
                >
                  {dailyTab === t.id && (
                    <motion.span
                      layoutId="c2-tab-glow"
                      className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-amber-300 rounded-xl"
                      transition={{ type: "spring", stiffness: 350, damping: 28 }}
                    />
                  )}
                  <span className="relative z-10">{t.label}</span>
                </button>
              ))}
            </div>
          </div>

          {currentItem && (
            <CosmicTiltCard className="bg-[#111736]/90 backdrop-blur-xl border border-cyan-400/30 rounded-[2rem] p-5 sm:p-8 shadow-[0_0_50px_rgba(14,165,233,0.15)]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Visual Poster */}
                {dailyTab !== "bhagavad_gita" && (
                  <div className="lg:col-span-5">
                    {(() => {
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
                                  title: currentItem.word || currentItem.storyTitle || currentItem.factTitle || "Poster",
                                })
                              }
                              className="group relative w-full aspect-[4/4] rounded-3xl overflow-hidden border-2 border-cyan-400/40 cursor-pointer block"
                            >
                              <Image
                                key={pic}
                                src={pic}
                                alt={currentItem.word || currentItem.storyTitle || currentItem.factTitle || "Card"}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                              <span className="absolute bottom-3 right-3 bg-slate-950/85 border border-cyan-400/50 text-cyan-200 px-3 py-1 rounded-full text-xs font-extrabold flex items-center gap-1">
                                <ZoomIn className="w-3.5 h-3.5" /> Inspect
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
                                    "px-3 py-1 rounded-lg text-xs font-bold cursor-pointer",
                                    storyPicIdx === i ? "bg-cyan-400 text-slate-950" : "bg-white/10 text-white"
                                  )}
                                >
                                  Picture {i + 1}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })()}
                  </div>
                )}

                {/* Details */}
                <div className={dailyTab === "bhagavad_gita" ? "lg:col-span-12 space-y-4" : "lg:col-span-7 space-y-4"}>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-300 text-xs font-extrabold">
                      {dailyTab === "word_of_the_day" && `Word #${currentPos + 1} of ${words.length}`}
                      {dailyTab === "moral_story" && (currentItem.storyCategory || "Panchatantra Story")}
                      {dailyTab === "amazing_fact" && `Wonder #${currentPos + 1} of ${facts.length}`}
                      {dailyTab === "bhagavad_gita" && `Gita Wisdom • ${currentItem.chapterVerse}`}
                    </span>

                    <div className="flex items-center gap-2 bg-slate-900/90 border border-cyan-400/30 rounded-full px-2 py-1">
                      <AudioEqualizer active={isSpeaking} />
                      <ListenButton
                        isSpeaking={isSpeaking}
                        onClick={() => {
                          unlockBadge("audio");
                          speak(getSpeechTextForDailyItem(currentItem));
                        }}
                        label="Listen Voice"
                        className="bg-cyan-400 text-slate-950"
                      />
                    </div>
                  </div>

                  {dailyTab === "word_of_the_day" && (
                    <>
                      <h3 className="text-4xl font-bold font-heading text-white">{currentItem.word}</h3>
                      <p className="text-sm font-mono text-cyan-300">{currentItem.phonetic}</p>
                      <p className="text-base text-slate-200 bg-white/5 border border-white/10 rounded-2xl p-4">
                        {currentItem.meaning}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div className="bg-emerald-500/10 border border-emerald-400/30 rounded-2xl p-3.5">
                          <span className="font-extrabold text-emerald-300 block mb-1">🏠 At Home</span>
                          <p className="text-slate-200">{currentItem.usageHome}</p>
                        </div>
                        <div className="bg-pink-500/10 border border-pink-400/30 rounded-2xl p-3.5">
                          <span className="font-extrabold text-pink-300 block mb-1">🏫 At School</span>
                          <p className="text-slate-200">{currentItem.usageWork}</p>
                        </div>
                      </div>
                    </>
                  )}

                  {dailyTab === "moral_story" && (
                    <>
                      <h3 className="text-3xl font-bold font-heading text-white">{currentItem.storyTitle}</h3>
                      <p className="text-sm sm:text-base text-slate-200 leading-relaxed">{currentItem.storyText}</p>
                      <div className="bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-400/40 rounded-2xl p-4">
                        <span className="text-xs font-extrabold text-amber-300 uppercase block mb-1">
                          ✨ Moral of the Story
                        </span>
                        <p className="font-bold text-white">{currentItem.moral}</p>
                      </div>
                    </>
                  )}

                  {dailyTab === "amazing_fact" && (
                    <>
                      <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white">
                        {currentItem.factTitle}
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div className="bg-orange-500/15 border border-orange-400/40 rounded-2xl p-4">
                          <span className="font-extrabold text-orange-300 block mb-1">
                            🇮🇳 {currentItem.indiaFactTitle}
                          </span>
                          <p className="text-slate-200">{currentItem.indiaFactText}</p>
                        </div>
                        <div className="bg-cyan-500/15 border border-cyan-400/40 rounded-2xl p-4">
                          <span className="font-extrabold text-cyan-300 block mb-1">
                            🌍 {currentItem.worldFactTitle}
                          </span>
                          <p className="text-slate-200">{currentItem.worldFactText}</p>
                        </div>
                      </div>
                    </>
                  )}

                  {dailyTab === "bhagavad_gita" && (
                    <div className="space-y-4">
                      <p className="text-2xl font-bold font-heading text-amber-300 whitespace-pre-line bg-white/5 border border-amber-400/30 rounded-2xl p-5 text-center">
                        {currentItem.sanskrit}
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                          <span className="text-xs font-extrabold text-cyan-300 block mb-1">English</span>
                          <p className="text-slate-200">{currentItem.englishMeaning}</p>
                        </div>
                        <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                          <span className="text-xs font-extrabold text-amber-300 block mb-1">తెలుగు అర్థం</span>
                          <p className="text-slate-200">{currentItem.teluguMeaning}</p>
                        </div>
                      </div>
                      <div className="bg-emerald-500/15 border border-emerald-400/30 rounded-2xl p-4 text-sm font-bold text-emerald-200">
                        💡 {currentItem.practicalLesson}
                      </div>
                    </div>
                  )}

                  {/* Stepper */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setItemIdx((p) => ({
                            ...p,
                            [dailyTab]: (currentPos - 1 + activeList.length) % activeList.length,
                          }))
                        }
                        className="px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" /> Prev
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setItemIdx((p) => ({
                            ...p,
                            [dailyTab]: (currentPos + 1) % activeList.length,
                          }))
                        }
                        className="px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        Next <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                    <Link href="/daily-learning" className="text-xs font-bold text-cyan-300 hover:underline">
                      Explore All Daily Archives →
                    </Link>
                  </div>
                </div>
              </div>
            </CosmicTiltCard>
          )}
        </div>
      </section>

      {/* 3. NEON HANDWRITING CONSTELLATION PAD */}
      <section id="c2-handwriting" className="relative z-10 py-14 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-300">
              ✍️ Glowing Light-Pen Practice
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white">
              Prerana Handwriting & Neat Lettering Studio
            </h2>
            <p className="text-sm text-slate-300">
              Draw with glowing neon ink across English cursive and తెలుగు letters! Conducted live across Govt & Private schools.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {HANDWRITING_TIPS.map((t) => (
                <div key={t.title} className="bg-white/5 border border-white/10 rounded-2xl p-3.5">
                  <span className="text-xl block mb-1">{t.emoji}</span>
                  <h3 className="font-bold text-sm text-white">{t.title}</h3>
                  <p className="text-xs text-slate-300 mt-0.5">{t.desc}</p>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setActionModal("handwriting")}
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 font-extrabold text-sm cursor-pointer hover:brightness-110"
            >
              ✍️ Invite School Handwriting Workshop
            </button>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <HandwritingTracePad variant="cosmic" onStrokeComplete={() => unlockBadge("trace")} />
            <div className="relative h-44 rounded-3xl overflow-hidden border border-cyan-400/30">
              <Image
                src="/images/program-handwriting.jpg"
                alt="Formal attire children enjoying calligraphy practice"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOLOGRAPHIC MAGAZINE NEBULA & SEGMENTS */}
      <section id="c2-magazines" className="relative z-10 py-14 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SEGMENTS_DATA.map((seg) => (
              <CosmicTiltCard
                key={seg.id}
                className="bg-white/5 border border-white/15 rounded-3xl p-6 hover:border-cyan-400/50 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-3xl">{seg.emoji}</span>
                  <span className="text-[11px] font-extrabold bg-cyan-400/15 text-cyan-300 px-2.5 py-0.5 rounded-full">
                    {seg.age}
                  </span>
                </div>
                <h3 className="text-xl font-bold font-heading text-white">{seg.title}</h3>
                <p className="text-xs font-bold text-amber-300 mb-2">{seg.tagline}</p>
                <p className="text-xs text-slate-300 mb-4">{seg.description}</p>
                <Link href={seg.href} className="text-xs font-extrabold text-cyan-300 hover:underline">
                  Explore Segment →
                </Link>
              </CosmicTiltCard>
            ))}
          </div>

          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl sm:text-3xl font-bold font-heading text-white">
                📖 Digital Magazine Vault & Free E-Books
              </h2>
              <Link href="/magazines" className="text-xs font-bold text-cyan-300 underline">
                All Issues →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {magazines.slice(0, 3).map((mag) => (
                <CosmicTiltCard
                  key={mag.id}
                  className="bg-[#12193B] border border-violet-400/30 rounded-3xl p-4 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-3">
                      <Image src={mag.coverImage} alt={mag.title} fill className="object-cover" />
                    </div>
                    <span className="text-[11px] font-bold text-amber-300">
                      Issue #{mag.issueNumber} • {mag.monthYear}
                    </span>
                    <h3 className="font-bold font-heading text-lg text-white mt-0.5">{mag.title}</h3>
                  </div>
                  <Link
                    href={`/magazines/${mag.slug}`}
                    className="mt-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-500 to-cyan-500 text-white font-extrabold text-xs text-center flex items-center justify-center gap-1.5"
                  >
                    <BookOpen className="w-3.5 h-3.5" /> Launch Interactive Reader
                  </Link>
                </CosmicTiltCard>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {books.slice(0, 4).map((b) => (
              <div key={b.id} className="bg-white/5 border border-white/15 rounded-2xl p-3.5 flex flex-col justify-between">
                <div>
                  <div className="relative aspect-[4/4.5] rounded-xl overflow-hidden mb-2.5">
                    <Image src={b.coverImage} alt={b.title} fill className="object-cover" />
                  </div>
                  <h4 className="font-bold text-sm text-white">{b.title}</h4>
                  <p className="text-[11px] text-slate-400">{b.ageGroup} • {b.language}</p>
                </div>
                <a
                  href={b.downloadUrl}
                  download
                  className="mt-3 py-2 rounded-xl bg-cyan-400/20 hover:bg-cyan-400/30 border border-cyan-400/40 text-cyan-200 font-extrabold text-xs flex items-center justify-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" /> Free PDF ({b.fileSize})
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SHAKTI AURORA WOMEN EMPOWERMENT + ACTIVITIES + CREATORS */}
      <section
        id="c2-women"
        className="relative z-10 py-14 bg-gradient-to-b from-fuchsia-950/30 to-transparent border-y border-fuchsia-400/20 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="relative aspect-video rounded-3xl overflow-hidden border border-pink-400/40 shadow-[0_0_30px_rgba(236,72,153,0.2)]">
                <Image src="/images/women-empowerment.jpg" alt="Women Empowerment" fill className="object-cover" />
              </div>
              <div className="bg-white/5 border border-pink-400/30 rounded-2xl p-4 flex items-center gap-3">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-pink-400 shrink-0 bg-[#F8F5EF]">
                  <Image src="/images/founder-parijatha-portrait.jpg" alt="Mrs. Parijatha" fill className="object-cover object-top" />
                </div>
                <div className="text-xs">
                  <span className="font-extrabold text-pink-300">🌸 Women Empowerment Wing</span>
                  <p className="font-bold text-white">Mrs. Parijatha Venkata Narendra</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {WOMEN_PILLARS.map((p) => (
                <div key={p.title} className="bg-white/5 border border-pink-400/20 rounded-2xl p-4">
                  <span className="text-2xl">{p.emoji}</span>
                  <h3 className="font-bold font-heading text-sm text-white mt-1.5">{p.title}</h3>
                  <p className="text-xs text-slate-300 mt-1">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-3">
              <h3 className="text-xl font-bold font-heading text-white">🎨 Field Programs & Events</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {displayActivities.map((a) => (
                  <Link
                    key={a.id}
                    href={`/activities/${a.slug}`}
                    className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-cyan-400/40"
                  >
                    <div className="relative h-32">
                      <Image src={a.image} alt={a.title} fill className="object-cover" />
                    </div>
                    <div className="p-3">
                      <span className="text-[10px] font-bold text-amber-300">{a.category}</span>
                      <h4 className="font-bold text-xs text-white line-clamp-2">{a.title}</h4>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-xl font-bold font-heading text-white">🏆 Young Creators Spotlight</h3>
              {CREATOR_ENTRIES.map((c) => (
                <div key={c.title} className="bg-white/5 border border-white/10 rounded-2xl p-3 flex items-center gap-3">
                  <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0">
                    <Image src={c.image} alt={c.title} fill className="object-cover" />
                  </div>
                  <div className="text-xs">
                    <span className="text-cyan-300 font-bold">{c.issue} • {c.type}</span>
                    <h4 className="font-bold text-white">{c.title}</h4>
                    <p className="text-slate-400">{c.author}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. IMPACT + VOICES + SUPPORT MISSION */}
      <section id="c2-support" className="relative z-10 py-14 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {IMPACT_STATS.map((s) => (
              <div key={s.label} className="bg-white/5 border border-cyan-400/25 rounded-3xl p-5 text-center">
                <span className="text-2xl">{s.emoji}</span>
                <p className="text-3xl font-bold font-heading text-cyan-300 mt-1">
                  {s.end}{s.suffix}
                </p>
                <p className="text-xs font-bold text-slate-300">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIALS_DATA.map((t) => (
              <div key={t.author} className="bg-white/5 border border-white/10 rounded-3xl p-5">
                <Quote className="w-5 h-5 text-amber-300 mb-2" />
                <p className="text-xs italic text-slate-200 mb-3">&ldquo;{t.quote}&rdquo;</p>
                <p className="font-bold text-sm text-white">{t.author}</p>
                <p className="text-[11px] text-cyan-300">{t.role}</p>
              </div>
            ))}
          </div>

          <div className="rounded-[2rem] bg-gradient-to-br from-[#161F49] to-[#231546] border border-cyan-400/35 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-flex items-center gap-1.5 bg-amber-400/20 text-amber-300 px-3 py-1 rounded-full text-xs font-extrabold">
                <Clock className="w-3.5 h-3.5" /> {funding.comingSoonNote || SITE_CONFIG.funding.comingSoonNote}
              </span>
              <h2 className="text-3xl font-bold font-heading text-white">
                {funding.headline || SITE_CONFIG.funding.headline}
              </h2>
              <p className="text-sm text-slate-300">{funding.notice || SITE_CONFIG.funding.notice}</p>
              <div className="flex flex-wrap gap-3 text-xs text-emerald-300 font-bold">
                <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4" /> CIN: {SITE_CONFIG.legal.cin}</span>
                <span className="flex items-center gap-1"><Award className="w-4 h-4" /> Darpan: {SITE_CONFIG.legal.darpanId}</span>
              </div>
              <button
                type="button"
                onClick={() => setActionModal("support")}
                className="px-5 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-extrabold text-sm cursor-pointer"
              >
                🚀 Fuel Prerana&apos;s Mission
              </button>
            </div>
            <div className="lg:col-span-6 space-y-3">
              {SPONSOR_WAYS.map((w) => (
                <div key={w.title} className="bg-white/5 border border-white/10 rounded-2xl p-3.5 flex gap-3">
                  <span className="text-2xl">{w.emoji}</span>
                  <div>
                    <h4 className="font-bold text-sm text-white">{w.title}</h4>
                    <p className="text-xs text-slate-300">{w.desc}</p>
                  </div>
                </div>
              ))}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {team.map((m) => (
                  <div key={m.id} className="bg-white/5 rounded-2xl p-3 flex items-center gap-2.5">
                    <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 border border-cyan-400">
                      <Image src={m.image} alt={m.name} fill className="object-cover" />
                    </div>
                    <div className="text-xs">
                      <p className="font-bold text-white leading-tight">{m.name}</p>
                      <p className="text-cyan-300 text-[10px]">{m.role}</p>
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
      <DesignSwitcherBar activeId="2" />
    </div>
  );
}
