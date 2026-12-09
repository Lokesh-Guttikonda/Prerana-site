"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useSpring, useMotionValueEvent, AnimatePresence } from "framer-motion";
import {
  Compass,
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
  Repeat,
  PenTool,
  TreePine,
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

const TRAIL_MESSAGES = [
  { threshold: 0.16, station: "Milestone 1 • Sunrise Camp", msg: "Welcome Explorer! Ready to hike Prerana's Knowledge Trail?" },
  { threshold: 0.36, station: "Milestone 2 • Wisdom Banyan Tree", msg: "Listen to today's Word & flip the India-World Wonder cards!" },
  { threshold: 0.54, station: "Milestone 3 • Chalkboard Clearing", msg: "Grab the forest chalk & trace neat letters cleanly!" },
  { threshold: 0.72, station: "Milestone 4 • Treehouse Library", msg: "Climb up for Toddlers, Juniors & GenZ magazines & e-books!" },
  { threshold: 0.88, station: "Milestone 5 • Shakti & Meadow", msg: "Meet empowered mothers, village girls & our young creators!" },
  { threshold: 1.01, station: "Milestone 6 • Founders Bridge", msg: "Help build more Rural Reading Rooms & Handwriting Kits!" },
];

function MilestoneBadge({ num, label }: { num: number; label: string }) {
  return (
    <div className="inline-flex items-center gap-2 bg-emerald-900 text-amber-300 px-3.5 py-1.5 rounded-full text-xs font-extrabold shadow-sm mb-3">
      <span className="w-5 h-5 rounded-full bg-amber-400 text-emerald-950 flex items-center justify-center text-[11px]">
        {num}
      </span>
      <span>{label}</span>
    </div>
  );
}

export function ConceptJungleTrail() {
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

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const [trailStage, setTrailStage] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = TRAIL_MESSAGES.findIndex((m) => latest <= m.threshold);
    setTrailStage(idx === -1 ? TRAIL_MESSAGES.length - 1 : idx);
  });

  const { isSpeaking, speak, stop } = useSpeechAloud();
  const [dailyTab, setDailyTab] = useState<DailyActivityType>("word_of_the_day");
  const [itemIdx, setItemIdx] = useState<Record<DailyActivityType, number>>({
    word_of_the_day: 0,
    moral_story: 0,
    amazing_fact: 0,
    bhagavad_gita: 0,
  });
  const [storyPicIdx, setStoryPicIdx] = useState(0);
  const [factFlipped, setFactFlipped] = useState(false);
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
    setFactFlipped(false);
    stop();
  }, [dailyTab, currentPos, stop]);

  const displayActivities = activities
    .filter((a) => a.id !== "act-handwriting" && a.id !== "act-women-empowerment")
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-[#F2FBF7] text-emerald-950 pb-24 relative overflow-x-hidden">
      {/* Sticky Forest Trail Header + Scroll Progress River */}
      <header className="sticky top-0 z-50 bg-[#F2FBF7]/95 backdrop-blur-md border-b border-emerald-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <Link href="/designs/4" className="flex items-center gap-2.5 shrink-0">
            <div className="relative w-10 h-10 rounded-2xl overflow-hidden border-2 border-emerald-600 bg-white">
              <Image src="/images/prerana-logo.jpeg" alt="Prerana Logo" fill className="object-cover" />
            </div>
            <div>
              <span className="font-heading font-bold text-base sm:text-lg block leading-none text-emerald-950">
                PRERANA TRAIL
              </span>
              <span className="text-[10px] font-extrabold text-emerald-700 uppercase tracking-wider">
                Magic Jungle Expedition
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-2 bg-emerald-100/80 border border-emerald-300 px-3.5 py-1.5 rounded-full text-xs font-extrabold text-emerald-900">
            <Compass className="w-3.5 h-3.5 text-emerald-700 animate-spin" style={{ animationDuration: "10s" }} />
            <span>{TRAIL_MESSAGES[trailStage].station}</span>
          </div>

          <a
            href={whatsappChannel}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#25D366] text-white text-xs font-extrabold shadow-sm shrink-0"
          >
            <MessageCircle className="w-3.5 h-3.5 fill-white" />
            <span>WhatsApp Trail</span>
          </a>
        </div>

        {/* Continuous Scroll Progress Bar */}
        <motion.div
          style={{ scaleX: smoothProgress, transformOrigin: "0%" }}
          className="h-1 bg-gradient-to-r from-emerald-500 via-amber-400 to-teal-500"
        />
      </header>

      {/* Live Reactive Floating Chatur Guide (Desktop Top-Right) */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="hidden xl:flex fixed right-5 top-24 z-40 w-64 bg-white/95 backdrop-blur-md border-2 border-emerald-400 rounded-2xl p-3 shadow-xl items-start gap-2.5"
      >
        <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-amber-400 shrink-0">
          <Image src="/images/mascot-tiger.jpeg" alt="Chatur Trail Guide" fill className="object-cover" />
        </div>
        <div className="text-[11px]">
          <p className="font-extrabold text-emerald-900">Chatur Trail Guide 🐯</p>
          <p className="text-emerald-800/90 font-semibold leading-snug mt-0.5">
            {TRAIL_MESSAGES[trailStage].msg}
          </p>
        </div>
      </motion.div>

      {/* Main Expedition Wrapper with Central Animated Scroll River Line */}
      <div className="relative">
        {/* Scroll-Drawn Vertical SVG Trail Line behind milestones */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 1000"
          preserveAspectRatio="none"
          className="hidden lg:block fixed left-6 top-20 bottom-16 w-12 h-[calc(100vh-9rem)] pointer-events-none z-20 opacity-60"
        >
          <path
            d="M50,0 C80,150 20,300 50,450 C80,600 20,750 50,1000"
            fill="none"
            stroke="#A7F3D0"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <motion.path
            d="M50,0 C80,150 20,300 50,450 C80,600 20,750 50,1000"
            fill="none"
            stroke="#059669"
            strokeWidth="6"
            strokeLinecap="round"
            style={{ pathLength: smoothProgress }}
          />
        </svg>

        {/* MILESTONE 1: SUNRISE BASECAMP HERO */}
        <section className="relative pt-10 pb-16 sm:pt-14 sm:pb-20 bg-gradient-to-b from-amber-50 via-[#F2FBF7] to-[#E6F7EF]">
          {/* Animated Sunlit Canopy Blobs */}
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="hidden sm:block absolute top-8 right-[12%] text-5xl opacity-40 pointer-events-none"
          >
            ☁️
          </motion.div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pl-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-5">
                <MilestoneBadge num={1} label="Sunrise Basecamp • Ages 7+ & Parents" />
                <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold font-heading leading-[1.08] text-emerald-950">
                  Start Your Daily{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-amber-500">
                    Learning Adventure!
                  </span>
                </h1>
                <p className="text-base sm:text-lg text-emerald-900/80 font-semibold leading-relaxed">
                  Hike through Chatur&apos;s interactive storybook trail — packed for both{" "}
                  <strong>Government & Private school</strong> children with Words of Wisdom, Moral Picture Comics, India & World Wonders, Handwriting fun & free magazines!
                </p>

                <div className="flex flex-wrap gap-3">
                  <a
                    href="#c4-wisdom"
                    className="px-6 py-3.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-sm shadow-lg inline-flex items-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    Walk Into Trail Stop #2
                  </a>
                  <a
                    href="#c4-library"
                    className="px-6 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold text-sm shadow-md inline-flex items-center gap-2"
                  >
                    <BookOpen className="w-4 h-4" />
                    Climb Library Treehouse
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 relative">
                <div className="relative aspect-[4/3] rounded-[2.25rem] overflow-hidden border-4 border-white shadow-2xl">
                  <Image
                    src="/images/hero-students-wonder.jpg"
                    alt="Children in casual everyday clothes reading under a sunlit tree with Chatur mascot"
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute bottom-3 left-3 bg-emerald-950/85 backdrop-blur text-amber-300 px-3.5 py-1.5 rounded-full text-xs font-extrabold">
                    🌳 Formal Everyday Attire • 100% Free Forever
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MILESTONE 2: WISDOM BANYAN TREE (Interactive Daily Drops + Flipping Fact Tile) */}
        <section id="c4-wisdom" className="py-16 scroll-mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pl-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <MilestoneBadge num={2} label="Wisdom Banyan Tree • Daily WhatsApp Drops" />
                <h2 className="text-3xl sm:text-4xl font-bold font-heading">
                  Word of Wisdom, Stories, Flipping Facts & Gita
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  { id: "word_of_the_day" as const, label: "🌟 Word of Wisdom" },
                  { id: "moral_story" as const, label: "🦁 Moral Comics" },
                  { id: "amazing_fact" as const, label: "🌍 Flip Facts" },
                  { id: "bhagavad_gita" as const, label: "🪷 Gita Slokha" },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setDailyTab(t.id)}
                    className={cn(
                      "px-4 py-2 rounded-full text-xs font-extrabold cursor-pointer transition-all",
                      dailyTab === t.id
                        ? "bg-emerald-700 text-white shadow-md"
                        : "bg-white border border-emerald-200 text-emerald-900 hover:bg-emerald-50"
                    )}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {currentItem && (
              <div className="bg-white rounded-[2rem] border-2 border-emerald-200 shadow-xl p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {dailyTab !== "bhagavad_gita" && (
                  <div className="lg:col-span-5 space-y-3">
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
                        <>
                          {pic && (
                            <button
                              type="button"
                              onClick={() =>
                                setZoomImage({
                                  src: pic,
                                  title: currentItem.word || currentItem.storyTitle || currentItem.factTitle || "Card",
                                })
                              }
                              className="relative w-full aspect-[4/4] rounded-3xl overflow-hidden border-2 border-emerald-200 cursor-pointer block group"
                            >
                              <Image
                                key={pic}
                                src={pic}
                                alt={currentItem.word || currentItem.storyTitle || currentItem.factTitle || "Trail card"}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                              <span className="absolute bottom-3 right-3 bg-white/95 px-3 py-1 rounded-full text-xs font-extrabold text-emerald-900 flex items-center gap-1 shadow">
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
                                    "px-3 py-1 rounded-full text-xs font-extrabold cursor-pointer",
                                    storyPicIdx === i ? "bg-emerald-700 text-white" : "bg-emerald-100 text-emerald-900"
                                  )}
                                >
                                  Picture {i + 1}
                                </button>
                              ))}
                            </div>
                          )}
                        </>
                      );
                    })()}
                  </div>
                )}

                <div className={dailyTab === "bhagavad_gita" ? "lg:col-span-12 space-y-4" : "lg:col-span-7 space-y-4"}>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="bg-amber-100 text-amber-900 px-3 py-1 rounded-full text-xs font-extrabold">
                      Stop #{currentPos + 1} of {activeList.length}
                    </span>
                    <ListenButton
                      isSpeaking={isSpeaking}
                      onClick={() => speak(getSpeechTextForDailyItem(currentItem))}
                      className="bg-emerald-700 text-white"
                    />
                  </div>

                  {dailyTab === "word_of_the_day" && (
                    <>
                      <h3 className="text-4xl font-bold font-heading">{currentItem.word}</h3>
                      <p className="text-sm font-mono font-bold text-teal-700">{currentItem.phonetic}</p>
                      <p className="text-base font-bold bg-emerald-50 border border-emerald-200 rounded-2xl p-4">
                        {currentItem.meaning}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5">
                          <span className="font-extrabold text-amber-800 block mb-1">🏠 At Home</span>
                          <p>{currentItem.usageHome}</p>
                        </div>
                        <div className="bg-sky-50 border border-sky-200 rounded-2xl p-3.5">
                          <span className="font-extrabold text-sky-800 block mb-1">🏫 At School</span>
                          <p>{currentItem.usageWork}</p>
                        </div>
                      </div>
                    </>
                  )}

                  {dailyTab === "moral_story" && (
                    <>
                      <h3 className="text-3xl font-bold font-heading">{currentItem.storyTitle}</h3>
                      <p className="text-sm sm:text-base font-semibold leading-relaxed text-emerald-900/85">
                        {currentItem.storyText}
                      </p>
                      <div className="bg-amber-100 border-2 border-amber-300 rounded-2xl p-4">
                        <span className="text-xs font-extrabold text-amber-900 uppercase block mb-1">
                          ✨ Panchatantra Moral
                        </span>
                        <p className="font-bold">{currentItem.moral}</p>
                      </div>
                    </>
                  )}

                  {/* Interactive Flip Card between India Wonder & World Wonder */}
                  {dailyTab === "amazing_fact" && (
                    <div className="space-y-4">
                      <h3 className="text-2xl sm:text-3xl font-bold font-heading">{currentItem.factTitle}</h3>
                      <motion.button
                        type="button"
                        onClick={() => setFactFlipped((f) => !f)}
                        whileHover={{ scale: 1.01 }}
                        className="w-full text-left rounded-3xl border-2 border-emerald-400 overflow-hidden cursor-pointer shadow-md"
                      >
                        <AnimatePresence mode="wait">
                          {factFlipped ? (
                            <motion.div
                              key="world"
                              initial={{ rotateY: 90, opacity: 0 }}
                              animate={{ rotateY: 0, opacity: 1 }}
                              exit={{ rotateY: -90, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="bg-gradient-to-r from-sky-100 to-teal-100 p-5 space-y-2"
                            >
                              <div className="flex items-center justify-between text-xs font-extrabold text-sky-800">
                                <span>🌍 WORLD WONDER SIDE</span>
                                <span className="inline-flex items-center gap-1"><Repeat className="w-3.5 h-3.5" /> Tap to Flip Back</span>
                              </div>
                              <h4 className="text-lg font-bold font-heading text-sky-950">{currentItem.worldFactTitle}</h4>
                              <p className="text-sm font-semibold text-sky-900">{currentItem.worldFactText}</p>
                            </motion.div>
                          ) : (
                            <motion.div
                              key="india"
                              initial={{ rotateY: -90, opacity: 0 }}
                              animate={{ rotateY: 0, opacity: 1 }}
                              exit={{ rotateY: 90, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="bg-gradient-to-r from-amber-100 to-orange-100 p-5 space-y-2"
                            >
                              <div className="flex items-center justify-between text-xs font-extrabold text-orange-800">
                                <span>🇮🇳 INDIA WONDER SIDE</span>
                                <span className="inline-flex items-center gap-1"><Repeat className="w-3.5 h-3.5" /> Tap to Flip to World Fact!</span>
                              </div>
                              <h4 className="text-lg font-bold font-heading text-orange-950">{currentItem.indiaFactTitle}</h4>
                              <p className="text-sm font-semibold text-orange-900">{currentItem.indiaFactText}</p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.button>
                    </div>
                  )}

                  {dailyTab === "bhagavad_gita" && (
                    <div className="space-y-4">
                      <p className="text-2xl font-bold font-heading text-emerald-900 whitespace-pre-line bg-emerald-50 border border-emerald-200 rounded-2xl p-5 text-center">
                        {currentItem.sanskrit}
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div className="bg-amber-50 rounded-2xl p-4">
                          <span className="text-xs font-extrabold text-amber-800 block mb-1">English</span>
                          <p>{currentItem.englishMeaning}</p>
                        </div>
                        <div className="bg-teal-50 rounded-2xl p-4">
                          <span className="text-xs font-extrabold text-teal-800 block mb-1">Telugu (తెలుగు)</span>
                          <p>{currentItem.teluguMeaning}</p>
                        </div>
                      </div>
                      <p className="bg-emerald-100 rounded-2xl p-4 text-sm font-bold text-emerald-950">
                        💡 {currentItem.practicalLesson}
                      </p>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-3 border-t border-emerald-100">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setItemIdx((p) => ({
                            ...p,
                            [dailyTab]: (currentPos - 1 + activeList.length) % activeList.length,
                          }))
                        }
                        className="px-3 py-1.5 rounded-full bg-emerald-100 hover:bg-emerald-200 text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer"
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
                        className="px-3 py-1.5 rounded-full bg-emerald-100 hover:bg-emerald-200 text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer"
                      >
                        Next <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                    <Link href="/daily-learning" className="text-xs font-extrabold text-emerald-700 underline">
                      View All Archive Cards →
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* MILESTONE 3: CHALKBOARD CLEARING (Handwriting Camp + Forest Trace Slate) */}
        <section className="py-16 bg-emerald-900 text-white border-y-4 border-emerald-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pl-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-flex items-center gap-1.5 bg-amber-400 text-emerald-950 px-3.5 py-1 rounded-full text-xs font-extrabold">
                <PenTool className="w-3.5 h-3.5" /> Milestone 3 • Chalkboard Clearing
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-heading">
                Prerana Handwriting & Neat Writing Camps
              </h2>
              <p className="text-sm text-emerald-100/90">
                Helping Class 2 to 10 students across both Government & Private schools build pride in English cursive & Telugu strokes!
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {HANDWRITING_TIPS.map((t) => (
                  <div key={t.title} className="bg-white/10 border border-emerald-500/30 rounded-2xl p-3.5">
                    <span className="text-xl">{t.emoji}</span>
                    <h3 className="font-bold text-sm mt-1">{t.title}</h3>
                    <p className="text-xs text-emerald-100/80 mt-0.5">{t.desc}</p>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setActionModal("handwriting")}
                className="px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold text-sm cursor-pointer"
              >
                ✍️ Invite Prerana Handwriting to Your School
              </button>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <HandwritingTracePad variant="jungle" />
              <div className="relative h-44 rounded-3xl overflow-hidden border-2 border-emerald-400/40">
                <Image src="/images/program-handwriting.jpg" alt="Handwriting Camp" fill className="object-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* MILESTONE 4: TREEHOUSE DIGITAL LIBRARY (Segments, Magazines, E-Books) */}
        <section id="c4-library" className="py-16 scroll-mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pl-16 space-y-12">
            <div>
              <MilestoneBadge num={4} label="Treehouse Library • Magazines & E-Books" />
              <h2 className="text-3xl sm:text-4xl font-bold font-heading mb-6">
                Explore Toddlers (4–7), Juniors (8–15) & GenZ (16+)
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {SEGMENTS_DATA.map((seg) => (
                  <div key={seg.id} className="bg-white rounded-3xl border-2 border-emerald-200 p-5 shadow-md">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-3xl">{seg.emoji}</span>
                      <span className="text-xs font-extrabold bg-emerald-100 text-emerald-900 px-2.5 py-0.5 rounded-full">
                        {seg.age}
                      </span>
                    </div>
                    <h3 className="font-bold font-heading text-lg">{seg.title}</h3>
                    <p className="text-xs text-emerald-900/75 mt-1 mb-3">{seg.description}</p>
                    <Link href={seg.href} className="text-xs font-extrabold text-emerald-700 underline">
                      Browse {seg.title} →
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {magazines.slice(0, 3).map((m) => (
                <div key={m.id} className="bg-white rounded-3xl border-2 border-emerald-200 p-4 flex flex-col justify-between shadow-sm">
                  <div>
                    <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-3">
                      <Image src={m.coverImage} alt={m.title} fill className="object-cover" />
                    </div>
                    <span className="text-[11px] font-extrabold text-emerald-700">Issue #{m.issueNumber} • {m.monthYear}</span>
                    <h3 className="font-bold font-heading text-lg">{m.title}</h3>
                  </div>
                  <Link
                    href={`/magazines/${m.slug}`}
                    className="mt-3 py-2.5 rounded-xl bg-emerald-700 text-white text-center text-xs font-extrabold"
                  >
                    Read Digital Magazine
                  </Link>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {books.slice(0, 4).map((b) => (
                <div key={b.id} className="bg-white rounded-2xl border border-emerald-200 p-3.5 flex flex-col justify-between">
                  <div>
                    <div className="relative aspect-[4/4.5] rounded-xl overflow-hidden mb-2.5">
                      <Image src={b.coverImage} alt={b.title} fill className="object-cover" />
                    </div>
                    <h4 className="font-bold text-sm">{b.title}</h4>
                    <p className="text-[11px] text-emerald-800/70">{b.ageGroup}</p>
                  </div>
                  <a
                    href={b.downloadUrl}
                    download
                    className="mt-3 py-2 rounded-xl bg-amber-400 text-emerald-950 font-extrabold text-xs flex items-center justify-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" /> Download PDF
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MILESTONE 5 & 6: SHAKTI GROVE (Women Empowerment) + COMMUNITY MEADOW */}
        <section className="py-16 bg-amber-50/70 border-y border-emerald-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pl-16 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <MilestoneBadge num={5} label="Shakti Grove • Women Empowerment" />
                <div className="relative aspect-video rounded-3xl overflow-hidden border-2 border-white shadow-xl">
                  <Image src="/images/women-empowerment.jpg" alt="Women Empowerment" fill className="object-cover" />
                </div>
                <div className="bg-white rounded-2xl border border-emerald-200 p-3.5 flex items-center gap-3">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border border-rose-300 shrink-0 bg-[#F8F5EF]">
                    <Image src="/images/founder-parijatha-portrait.jpg" alt="Mrs. Parijatha" fill className="object-cover object-top" />
                  </div>
                  <div className="text-xs">
                    <span className="font-extrabold text-rose-600">🌸 Director & Founder</span>
                    <p className="font-bold text-sm">Mrs. Parijatha Venkata Narendra</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {WOMEN_PILLARS.map((p) => (
                  <div key={p.title} className="bg-white rounded-2xl border border-emerald-200 p-4 shadow-xs">
                    <span className="text-2xl">{p.emoji}</span>
                    <h3 className="font-bold font-heading text-sm mt-1">{p.title}</h3>
                    <p className="text-xs text-emerald-900/75 mt-1">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold font-heading mb-4">🏕️ Community Meadow Camps</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {displayActivities.map((a) => (
                    <Link
                      key={a.id}
                      href={`/activities/${a.slug}`}
                      className="bg-white rounded-2xl border border-emerald-200 overflow-hidden hover:shadow-md"
                    >
                      <div className="relative h-32">
                        <Image src={a.image} alt={a.title} fill className="object-cover" />
                      </div>
                      <div className="p-3">
                        <span className="text-[10px] font-extrabold text-emerald-700">{a.category}</span>
                        <h4 className="font-bold text-xs line-clamp-2">{a.title}</h4>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-2xl font-bold font-heading mb-4">🏆 Young Trailblazers & School Voices</h3>
                {CREATOR_ENTRIES.map((c) => (
                  <div key={c.title} className="bg-white rounded-2xl border border-emerald-200 p-3 flex gap-3 items-center">
                    <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0">
                      <Image src={c.image} alt={c.title} fill className="object-cover" />
                    </div>
                    <div className="text-xs">
                      <span className="font-extrabold text-emerald-700">{c.issue}</span>
                      <p className="font-bold">{c.title}</p>
                      <p className="text-emerald-800/70">{c.author}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* MILESTONE 7: FOUNDERS BRIDGE & MISSION FUNDING CAMP */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pl-16 space-y-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {IMPACT_STATS.map((s) => (
                <div key={s.label} className="bg-white rounded-2xl border border-emerald-200 p-4 text-center shadow-xs">
                  <span className="text-2xl">{s.emoji}</span>
                  <p className="text-2xl font-bold font-heading text-emerald-700 mt-1">{s.end}{s.suffix}</p>
                  <p className="text-xs font-bold">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {TESTIMONIALS_DATA.map((t) => (
                <div key={t.author} className="bg-white rounded-2xl border border-emerald-200 p-4 text-xs">
                  <p className="italic text-emerald-900/85 mb-2">&ldquo;{t.quote}&rdquo;</p>
                  <p className="font-bold">{t.author}</p>
                  <p className="text-emerald-700">{t.role}</p>
                </div>
              ))}
            </div>

            <div className="rounded-[2rem] bg-emerald-950 text-white p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <span className="inline-flex items-center gap-1.5 bg-amber-400/20 text-amber-300 px-3 py-1 rounded-full text-xs font-extrabold">
                  <Clock className="w-3.5 h-3.5" /> {funding.comingSoonNote || SITE_CONFIG.funding.comingSoonNote}
                </span>
                <h2 className="text-3xl font-bold font-heading">
                  {funding.headline || SITE_CONFIG.funding.headline}
                </h2>
                <p className="text-sm text-emerald-100/80">{funding.notice || SITE_CONFIG.funding.notice}</p>
                <div className="flex flex-wrap gap-3 text-xs text-emerald-300 font-bold">
                  <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4" /> CIN: {SITE_CONFIG.legal.cin}</span>
                  <span className="flex items-center gap-1"><Award className="w-4 h-4" /> Darpan: {SITE_CONFIG.legal.darpanId}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setActionModal("support")}
                  className="px-5 py-3 rounded-xl bg-amber-400 text-emerald-950 font-extrabold text-sm cursor-pointer"
                >
                  <TreePine className="w-4 h-4 inline mr-1" /> Pledge Trail Support
                </button>
              </div>
              <div className="lg:col-span-6 space-y-3">
                {SPONSOR_WAYS.map((w) => (
                  <div key={w.title} className="bg-white/10 rounded-2xl p-3.5 flex gap-3">
                    <span className="text-2xl">{w.emoji}</span>
                    <div>
                      <h4 className="font-bold text-sm">{w.title}</h4>
                      <p className="text-xs text-emerald-100/80">{w.desc}</p>
                    </div>
                  </div>
                ))}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {team.map((m) => (
                    <div key={m.id} className="bg-white/10 rounded-2xl p-3 flex items-center gap-2.5">
                      <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 border border-amber-300">
                        <Image src={m.image} alt={m.name} fill className="object-cover" />
                      </div>
                      <div className="text-xs">
                        <p className="font-bold text-white leading-tight">{m.name}</p>
                        <p className="text-amber-300 text-[10px]">{m.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <PosterLightboxModal image={zoomImage} onClose={() => setZoomImage(null)} />
      <QuickActionModal mode={actionModal} onClose={() => setActionModal(null)} />
      <DesignSwitcherBar activeId="4" />
    </div>
  );
}
