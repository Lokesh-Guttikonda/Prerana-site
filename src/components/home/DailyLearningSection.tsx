"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Sparkles,
  MessageCircle,
  Volume2,
  ArrowRight,
  Share2,
  Check,
  ExternalLink,
  ZoomIn,
  X,
  Star,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLiveDailyActivities, useLiveSettings } from "@/lib/live-data";
import { DailyActivityItem, DailyActivityType } from "@/data";

export function DailyLearningSection() {
  const [activeTab, setActiveTab] = useState<DailyActivityType>("word_of_the_day");
  const [visitedTabs, setVisitedTabs] = useState<DailyActivityType[]>(["word_of_the_day"]);
  const [selectedIdx, setSelectedIdx] = useState<Record<DailyActivityType, number | null>>({
    word_of_the_day: null,
    moral_story: null,
    amazing_fact: null,
    bhagavad_gita: null,
  });
  const [storyPicIdx, setStoryPicIdx] = useState(0);
  const [zoomImage, setZoomImage] = useState<{ src: string; title: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const copyTimerRef = useRef<NodeJS.Timeout | null>(null);

  const dailyItems = useLiveDailyActivities();
  const settings = useLiveSettings();

  const words = dailyItems.filter((i) => i.type === "word_of_the_day");
  const stories = dailyItems.filter((i) => i.type === "moral_story");
  const facts = dailyItems.filter((i) => i.type === "amazing_fact");
  const gitaVerses = dailyItems.filter((i) => i.type === "bhagavad_gita");

  const getActiveList = (type: DailyActivityType): DailyActivityItem[] => {
    switch (type) {
      case "word_of_the_day":
        return words;
      case "moral_story":
        return stories;
      case "amazing_fact":
        return facts;
      case "bhagavad_gita":
        return gitaVerses;
    }
  };

  const currentList = getActiveList(activeTab);
  const manualPos = selectedIdx[activeTab];
  const defaultSpotlightIdx = currentList.findIndex((i) => i.active);
  const activePos =
    manualPos !== null && manualPos < currentList.length
      ? manualPos
      : defaultSpotlightIdx >= 0
      ? defaultSpotlightIdx
      : 0;
  const currentItem = currentList[activePos] || currentList[0];

  const handleTabSwitch = (tabId: DailyActivityType) => {
    setActiveTab(tabId);
    setVisitedTabs((prev) => (prev.includes(tabId) ? prev : [...prev, tabId]));
  };

  useEffect(() => {
    setStoryPicIdx(0);
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, [activeTab, activePos]);

  useEffect(() => {
    if (!zoomImage) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomImage(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [zoomImage]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleSelectItem = (type: DailyActivityType, idx: number) => {
    setSelectedIdx((prev) => ({ ...prev, [type]: idx }));
  };

  const handleShare = (text: string) => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => {
          setCopied(true);
          if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
          copyTimerRef.current = setTimeout(() => setCopied(false), 2200);
        })
        .catch(() => {});
    }
  };

  const handleSpeak = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    if (isSpeaking) {
      setIsSpeaking(false);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.88;
    utterance.pitch = 1.04;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const whatsappChannelUrl =
    settings.social?.whatsappChannel || "https://whatsapp.com/channel/0029Vb7L8jxBadmadcRZdK2u";

  const TABS: {
    id: DailyActivityType;
    label: string;
    emoji: string;
    count: number;
  }[] = [
    { id: "word_of_the_day", label: "Word of Wisdom", emoji: "🌟", count: words.length },
    { id: "moral_story", label: "Moral Stories", emoji: "📖", count: stories.length },
    { id: "amazing_fact", label: "Amazing Facts", emoji: "🌍", count: facts.length },
    { id: "bhagavad_gita", label: "Gita Wisdom", emoji: "🪷", count: gitaVerses.length },
  ];

  const storyPictures =
    currentItem?.storyImages && currentItem.storyImages.length > 0
      ? currentItem.storyImages
      : currentItem?.cardImage
      ? [currentItem.cardImage]
      : ["/images/daily/story-wooden-chessboard.jpg"];

  return (
    <section
      id="daily-learning"
      className="py-18 md:py-24 bg-ivory-50 relative overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Daily WhatsApp Drops"
          title="Daily Words, Stories & Amazing Facts"
          subtitle="Fresh vocabulary, illustrated moral stories (1–2 picture panels), India & World discoveries, and timeless Gita shlokas updated directly from our editorial team."
        />

        {/* Tab Selector, Explorer Streak & WhatsApp Channel Strip */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mt-6 mb-9">
          <div className="flex flex-wrap items-center justify-center gap-1.5 bg-white p-1.5 rounded-2xl border border-sage-200 shadow-xs w-full lg:w-auto">
            {TABS.map((t) => {
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => handleTabSwitch(t.id)}
                  className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center gap-2 cursor-pointer ${
                    active
                      ? "bg-forest-700 text-white shadow-sm"
                      : "text-warm-700 hover:bg-sage-50 hover:text-forest-800"
                  }`}
                >
                  <span aria-hidden="true">{t.emoji}</span>
                  <span>{t.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                      active ? "bg-white/20 text-white" : "bg-sage-100 text-forest-800"
                    }`}
                  >
                    {t.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
            <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-diya-50 border border-diya-200 text-xs font-bold text-diya-800">
              <span>⭐</span>
              <span>
                {visitedTabs.length === 4
                  ? "All 4 Explored Today!"
                  : `Explored ${visitedTabs.length}/4`}
              </span>
            </span>

            <a
              href={whatsappChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#1F9E4E] hover:bg-[#198541] text-white px-5 py-3 rounded-xl text-xs sm:text-sm font-bold shadow-sm hover:shadow-md transition-all group shrink-0"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Follow Daily Status on WhatsApp Channel</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-90 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </div>

        {/* =================== TAB 1: WORD OF WISDOM =================== */}
        {activeTab === "word_of_the_day" && currentItem && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            <div className="lg:col-span-5 botanical-card p-5 bg-sage-50/80 flex flex-col justify-between">
              <div
                className="relative aspect-[9/16] max-h-[500px] w-full mx-auto rounded-2xl overflow-hidden shadow-md border border-sage-200 bg-white group cursor-zoom-in"
                onClick={() =>
                  setZoomImage({
                    src: currentItem.cardImage || "/images/daily/word-bravery.jpg",
                    title: `Word of Wisdom: ${currentItem.word}`,
                  })
                }
              >
                <Image
                  src={currentItem.cardImage || "/images/daily/word-bravery.jpg"}
                  alt={`Word of Wisdom: ${currentItem.word}`}
                  fill
                  className="object-contain group-hover:scale-[1.03] transition-transform duration-300"
                />
                <div className="absolute bottom-3 right-3 bg-forest-900/85 text-white text-[11px] font-bold px-3 py-1.5 rounded-full flex items-center gap-1 shadow">
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>Tap to Zoom</span>
                </div>
              </div>

              {words.length > 1 && (
                <div className="mt-4 pt-3 border-t border-sage-200">
                  <span className="text-[11px] font-bold text-forest-800 uppercase tracking-wider block mb-2">
                    Pick Another Word ({words.length} Cards):
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {words.map((w, idx) => (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => handleSelectItem("word_of_the_day", idx)}
                        className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                          activePos === idx
                            ? "bg-forest-700 text-white shadow-xs"
                            : "bg-white text-forest-800 hover:bg-sage-100 border border-sage-200"
                        }`}
                      >
                        {w.word}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-7 botanical-card p-6 sm:p-8 flex flex-col justify-between bg-white">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="bg-sage-100 text-forest-800 text-xs font-bold px-3.5 py-1 rounded-full border border-sage-200">
                      🌟 Word of Wisdom
                    </span>
                    <span className="text-xs font-semibold text-warm-500">{currentItem.date}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        handleSpeak(
                          `${currentItem.word}. ${currentItem.meaning}. Example: ${
                            currentItem.simpleSentence || currentItem.usageHome || ""
                          }`
                        )
                      }
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                        isSpeaking
                          ? "bg-forest-700 text-white animate-pulse"
                          : "bg-sage-100 hover:bg-forest-700 hover:text-white text-forest-800 border border-sage-200"
                      }`}
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>{isSpeaking ? "Reading Aloud..." : "Listen Word"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleShare(
                          `🌟 Prerana Word of Wisdom: ${currentItem.word}\nMeaning: ${currentItem.meaning}\nJoin Channel: ${whatsappChannelUrl}`
                        )
                      }
                      className="p-2 rounded-xl bg-sage-50 hover:bg-sage-100 text-forest-800 transition-colors cursor-pointer border border-sage-200"
                      aria-label="Copy Word of Wisdom"
                    >
                      {copied ? <Check className="w-4 h-4 text-forest-600" /> : <Share2 className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <h3 className="text-4xl sm:text-5xl font-bold font-heading text-forest-950 tracking-tight mb-3">
                  {currentItem.word}
                </h3>

                <div className="flex flex-wrap items-center gap-2 mb-5">
                  {currentItem.phonetic && (
                    <span className="inline-flex items-center gap-1.5 bg-diya-50 px-3 py-1 rounded-lg text-xs sm:text-sm font-bold text-diya-800 border border-diya-200">
                      🗣️ Say it: {currentItem.phonetic}
                    </span>
                  )}
                  {currentItem.wordBreakdown && (
                    <span className="inline-flex items-center gap-1.5 bg-sage-100 px-3 py-1 rounded-lg text-xs font-bold text-forest-800 border border-sage-200">
                      🧩 {currentItem.wordBreakdown}
                    </span>
                  )}
                </div>

                <div className="bg-sage-100/80 rounded-2xl p-4 sm:p-5 border border-sage-200 mb-5">
                  <div className="text-xs font-bold uppercase tracking-wider text-forest-700 mb-1">
                    Meaning
                  </div>
                  <p className="text-forest-950 text-base leading-relaxed font-semibold">
                    {currentItem.meaning}
                  </p>
                </div>

                <div className="space-y-2.5 mb-5">
                  <div className="text-xs font-bold uppercase tracking-wider text-warm-500">
                    How Young Learners Use This Word:
                  </div>

                  {currentItem.usageWork && (
                    <div className="bg-ivory-100/90 rounded-xl p-3.5 border border-sage-200 flex items-start gap-3">
                      <span className="text-lg" aria-hidden="true">🧒</span>
                      <div>
                        <span className="text-xs font-bold text-forest-800 block">1. With Friends &amp; Teachers:</span>
                        <p className="text-sm text-warm-700 font-medium">&ldquo;{currentItem.usageWork}&rdquo;</p>
                      </div>
                    </div>
                  )}

                  {currentItem.usageHome && (
                    <div className="bg-sage-50 rounded-xl p-3.5 border border-sage-200 flex items-start gap-3">
                      <span className="text-lg" aria-hidden="true">🏡</span>
                      <div>
                        <span className="text-xs font-bold text-forest-800 block">2. At Home:</span>
                        <p className="text-sm text-warm-700 font-medium">&ldquo;{currentItem.usageHome}&rdquo;</p>
                      </div>
                    </div>
                  )}

                  {currentItem.simpleSentence && (
                    <div className="bg-diya-50/75 rounded-xl p-3.5 border border-diya-200 flex items-start gap-3">
                      <span className="text-lg" aria-hidden="true">💬</span>
                      <div>
                        <span className="text-xs font-bold text-diya-800 block">3. Remember Easily:</span>
                        <p className="text-sm text-forest-950 font-bold">&ldquo;{currentItem.simpleSentence}&rdquo;</p>
                      </div>
                    </div>
                  )}
                </div>

                {currentItem.callToAction && (
                  <div className="bg-forest-800 text-diya-100 rounded-xl p-3.5 text-center text-xs sm:text-sm font-bold mb-4 shadow-xs">
                    ✨ {currentItem.callToAction}
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-sage-100 flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="text-warm-600 font-medium">
                  Receive a new illustrated Word Card every morning on WhatsApp.
                </span>
                <Link
                  href="/daily-learning"
                  className="font-bold text-forest-700 hover:text-forest-900 inline-flex items-center gap-1"
                >
                  Open All {words.length} Words <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* =================== TAB 2: MORAL PICTURE STORIES =================== */}
        {activeTab === "moral_story" && currentItem && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            <div className="lg:col-span-6 botanical-card p-5 bg-sage-50/80 flex flex-col justify-between">
              <div
                className="relative aspect-[4/5] max-h-[520px] w-full mx-auto rounded-2xl overflow-hidden shadow-md border border-sage-200 bg-white group cursor-zoom-in"
                onClick={() =>
                  setZoomImage({
                    src: storyPictures[storyPicIdx] || storyPictures[0],
                    title: `${currentItem.storyTitle} (Picture ${storyPicIdx + 1})`,
                  })
                }
              >
                <Image
                  src={storyPictures[storyPicIdx] || storyPictures[0]}
                  alt={`${currentItem.storyTitle} — Picture ${storyPicIdx + 1}`}
                  fill
                  className="object-contain group-hover:scale-[1.02] transition-transform duration-300"
                />

                {storyPictures.length > 1 && (
                  <div className="absolute top-3 left-3 bg-forest-800 text-white text-[11px] font-bold px-3 py-1 rounded-full shadow">
                    Picture {storyPicIdx + 1} of {storyPictures.length}
                  </div>
                )}

                <div className="absolute bottom-3 right-3 bg-forest-900/85 text-white text-[11px] font-bold px-3 py-1.5 rounded-full flex items-center gap-1 shadow">
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>Full Screen View</span>
                </div>
              </div>

              {storyPictures.length > 1 && (
                <div className="flex items-center justify-center gap-2 mt-3">
                  {storyPictures.map((imgUrl, idx) => (
                    <button
                      key={`${imgUrl}-${idx}`}
                      type="button"
                      onClick={() => setStoryPicIdx(idx)}
                      className={`px-4 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                        storyPicIdx === idx
                          ? "bg-forest-700 text-white shadow"
                          : "bg-white text-forest-800 border border-sage-200 hover:bg-sage-100"
                      }`}
                    >
                      Picture {idx + 1}
                    </button>
                  ))}
                </div>
              )}

              {stories.length > 1 && (
                <div className="mt-4 pt-3 border-t border-sage-200">
                  <span className="text-[11px] font-bold text-forest-800 uppercase tracking-wider block mb-2">
                    Browse Moral Picture Stories ({stories.length} Stories):
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {stories.map((st, idx) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => handleSelectItem("moral_story", idx)}
                        className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                          activePos === idx
                            ? "bg-forest-700 text-white shadow-xs"
                            : "bg-white text-forest-800 hover:bg-sage-100 border border-sage-200"
                        }`}
                      >
                        {st.storyTitle}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-6 botanical-card p-6 sm:p-8 flex flex-col justify-between bg-white">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="bg-sage-100 text-forest-800 text-xs font-bold px-3.5 py-1 rounded-full border border-sage-200">
                    📖 {currentItem.storyCategory || "Moral Picture Story"}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      handleSpeak(
                        `${currentItem.storyTitle}. ${currentItem.storyText}. Moral of the story: ${currentItem.moral}`
                      )
                    }
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                      isSpeaking
                        ? "bg-forest-700 text-white animate-pulse"
                        : "bg-sage-100 hover:bg-forest-700 hover:text-white text-forest-800 border border-sage-200"
                    }`}
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>{isSpeaking ? "Reading Story..." : "Read Story Aloud"}</span>
                  </button>
                </div>

                <h3 className="text-3xl sm:text-4xl font-bold font-heading text-forest-950 mb-4">
                  {currentItem.storyTitle}
                </h3>

                <div className="bg-ivory-100 rounded-2xl p-5 border border-sage-200 mb-6">
                  <div className="text-xs font-bold uppercase tracking-wider text-forest-700 mb-2">
                    Story Summary
                  </div>
                  <p className="text-warm-700 text-sm sm:text-base leading-relaxed font-medium">
                    {currentItem.storyText}
                  </p>
                </div>

                {currentItem.moral && (
                  <div className="bg-gradient-to-r from-diya-100 via-diya-50 to-sage-100 rounded-2xl p-5 sm:p-6 text-forest-950 shadow-xs border border-diya-300/80">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-diya-800 mb-1.5">
                      <Star className="w-4 h-4 fill-diya-500 text-diya-600" />
                      <span>Moral of the Story</span>
                    </div>
                    <p className="text-base sm:text-lg font-bold font-heading leading-snug">
                      &ldquo;{currentItem.moral}&rdquo;
                    </p>
                  </div>
                )}
              </div>

              <div className="pt-5 mt-6 border-t border-sage-100 flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="text-warm-600 font-medium">
                  Tap the comic illustration on the left to read every panel clearly.
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setZoomImage({
                      src: storyPictures[storyPicIdx] || storyPictures[0],
                      title: `${currentItem.storyTitle}`,
                    })
                  }
                  className="font-bold text-forest-700 hover:text-forest-900 inline-flex items-center gap-1 cursor-pointer"
                >
                  <ZoomIn className="w-4 h-4" /> Zoom Comic Full Screen
                </button>
              </div>
            </div>
          </div>
        )}

        {/* =================== TAB 3: AMAZING FACTS =================== */}
        {activeTab === "amazing_fact" && currentItem && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            <div className="lg:col-span-5 botanical-card p-5 bg-sage-50/80 flex flex-col justify-between">
              <div
                className="relative aspect-[9/16] max-h-[500px] w-full mx-auto rounded-2xl overflow-hidden shadow-md border border-sage-200 bg-white group cursor-zoom-in"
                onClick={() =>
                  setZoomImage({
                    src: currentItem.cardImage || "/images/daily/fact-asiatic-lions.jpg",
                    title: currentItem.factTitle || "Amazing Facts for Kids",
                  })
                }
              >
                <Image
                  src={currentItem.cardImage || "/images/daily/fact-asiatic-lions.jpg"}
                  alt={currentItem.factTitle || "Amazing Facts for Kids"}
                  fill
                  className="object-contain group-hover:scale-[1.03] transition-transform duration-300"
                />
                <div className="absolute bottom-3 right-3 bg-forest-900/85 text-white text-[11px] font-bold px-3 py-1.5 rounded-full flex items-center gap-1 shadow">
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>Tap to Zoom</span>
                </div>
              </div>

              {facts.length > 1 && (
                <div className="mt-4 pt-3 border-t border-sage-200">
                  <span className="text-[11px] font-bold text-forest-800 uppercase tracking-wider block mb-2">
                    Pick Another Fact Poster ({facts.length} Posters):
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {facts.map((ft, idx) => (
                      <button
                        key={ft.id}
                        type="button"
                        onClick={() => handleSelectItem("amazing_fact", idx)}
                        className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                          activePos === idx
                            ? "bg-forest-700 text-white shadow-xs"
                            : "bg-white text-forest-800 hover:bg-sage-100 border border-sage-200"
                        }`}
                      >
                        Fact #{idx + 1}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-7 botanical-card p-6 sm:p-8 flex flex-col justify-between bg-white">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="bg-sage-100 text-forest-800 text-xs font-bold px-3.5 py-1 rounded-full border border-sage-200">
                    🌍 India &amp; World Wonders
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      handleSpeak(
                        `India Fact: ${currentItem.indiaFactTitle}. ${currentItem.indiaFactText}. World Fact: ${currentItem.worldFactTitle}. ${currentItem.worldFactText}`
                      )
                    }
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                      isSpeaking
                        ? "bg-forest-700 text-white animate-pulse"
                        : "bg-sage-100 hover:bg-forest-700 hover:text-white text-forest-800 border border-sage-200"
                    }`}
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>{isSpeaking ? "Reading Facts..." : "Listen to Facts"}</span>
                  </button>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold font-heading text-forest-950 mb-6">
                  {currentItem.factTitle}
                </h3>

                <div className="space-y-4">
                  <div className="rounded-2xl p-5 bg-diya-50/80 border border-diya-200">
                    <div className="inline-flex items-center gap-1.5 bg-white px-3 py-1 rounded-full text-xs font-bold text-diya-800 border border-diya-200 mb-2">
                      🇮🇳 INDIA FACT
                    </div>
                    <h4 className="font-bold font-heading text-lg text-forest-950 mb-1">
                      {currentItem.indiaFactTitle}
                    </h4>
                    <p className="text-sm text-warm-700 font-medium leading-relaxed">
                      {currentItem.indiaFactText}
                    </p>
                  </div>

                  <div className="rounded-2xl p-5 bg-sage-100/80 border border-sage-200">
                    <div className="inline-flex items-center gap-1.5 bg-white px-3 py-1 rounded-full text-xs font-bold text-forest-800 border border-sage-200 mb-2">
                      🌎 WORLD FACT
                    </div>
                    <h4 className="font-bold font-heading text-lg text-forest-950 mb-1">
                      {currentItem.worldFactTitle}
                    </h4>
                    <p className="text-sm text-warm-700 font-medium leading-relaxed">
                      {currentItem.worldFactText}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-5 mt-6 border-t border-sage-100 flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="text-warm-600 font-medium">
                  Share this discovery with classmates and teachers.
                </span>
                <Link
                  href="/daily-learning"
                  className="font-bold text-forest-700 hover:text-forest-900 inline-flex items-center gap-1"
                >
                  Explore All {facts.length} Fact Posters <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* =================== TAB 4: BHAGAVAD GITA WISDOM =================== */}
        {activeTab === "bhagavad_gita" && currentItem && (
          <div className="botanical-card p-6 sm:p-10 bg-white">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Curated Authentic Client Scene */}
              <div className="lg:col-span-5">
                <div className="relative aspect-[3/2] rounded-2xl overflow-hidden border border-sage-200 shadow-md bg-sage-50">
                  <Image
                    src="/images/act-gita-outdoors.jpg"
                    alt="Children seated outdoors under a tree learning daily Bhagavad Gita shlokas with Prerana Shiksha Foundation"
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="text-xs text-warm-600 font-medium text-center mt-2.5">
                  Every Morning • Learn • Reflect • Grow with Timeless Values
                </p>
              </div>

              {/* Verse Details */}
              <div className="lg:col-span-7">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-2">
                    <span className="bg-diya-100 text-diya-900 text-xs font-bold px-3.5 py-1 rounded-full border border-diya-200">
                      🪷 {currentItem.chapterVerse}
                    </span>
                    <span className="text-xs text-warm-500 font-semibold">{currentItem.date}</span>
                  </div>

                  {gitaVerses.length > 1 && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      {gitaVerses.map((g, idx) => (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => handleSelectItem("bhagavad_gita", idx)}
                          className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                            activePos === idx
                              ? "bg-forest-700 text-white shadow-xs"
                              : "bg-sage-100 text-forest-800 hover:bg-sage-200"
                          }`}
                        >
                          {g.chapterVerse?.split(",")[0] || `Verse ${idx + 1}`}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="bg-gradient-to-br from-ivory-100 to-diya-50 border border-diya-200 rounded-2xl p-6 text-center mb-5 shadow-2xs">
                  <p className="text-xl sm:text-2xl font-bold font-heading text-forest-950 leading-relaxed whitespace-pre-line">
                    {currentItem.sanskrit}
                  </p>
                  {currentItem.transliteration && (
                    <p className="text-xs sm:text-sm text-warm-600 italic mt-2.5 whitespace-pre-line font-medium">
                      {currentItem.transliteration}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
                  <div className="bg-sage-50 rounded-xl p-4 border border-sage-200">
                    <div className="text-xs font-bold uppercase tracking-wider text-forest-800 mb-1">
                      Easy English Meaning
                    </div>
                    <p className="text-sm text-warm-700 leading-relaxed font-medium">
                      {currentItem.englishMeaning}
                    </p>
                  </div>

                  <div className="bg-ivory-100 rounded-xl p-4 border border-sage-200">
                    <div className="text-xs font-bold uppercase tracking-wider text-forest-800 mb-1">
                      భావము (Telugu Meaning)
                    </div>
                    <p className="text-sm text-warm-700 leading-relaxed font-medium">
                      {currentItem.teluguMeaning}
                    </p>
                  </div>
                </div>

                {currentItem.practicalLesson && (
                  <div className="bg-forest-800 text-white rounded-xl p-4 sm:p-5">
                    <div className="text-xs font-bold uppercase tracking-wider text-diya-300 mb-1 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-diya-300" />
                      How Students Practice This Today
                    </div>
                    <p className="text-sm sm:text-base font-medium leading-relaxed text-forest-50">
                      &ldquo;{currentItem.practicalLesson}&rdquo;
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Archive CTA Link */}
        <div className="mt-10 text-center">
          <Link
            href="/daily-learning"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl btn-forest-outline font-bold text-sm shadow-2xs group"
          >
            <span>Open Complete Daily Learning Archive ({dailyItems.length} Cards)</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Fullscreen Zoom Viewer Modal */}
      <AnimatePresence>
        {zoomImage && (
          <div
            className="fixed inset-0 z-50 bg-forest-950/85 backdrop-blur-md flex items-center justify-center p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setZoomImage(null);
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={zoomImage.title}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              className="relative max-w-3xl w-full bg-white rounded-3xl p-3 sm:p-4 shadow-2xl border border-sage-200"
            >
              <div className="flex items-center justify-between px-2 pb-2">
                <h4 className="font-bold font-heading text-sm sm:text-base text-forest-950 truncate pr-4">
                  {zoomImage.title}
                </h4>
                <button
                  onClick={() => setZoomImage(null)}
                  className="p-2 rounded-full bg-sage-100 hover:bg-sage-200 text-forest-900 cursor-pointer shrink-0"
                  aria-label="Close zoom viewer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="relative w-full h-[78vh] rounded-2xl overflow-hidden bg-ivory-50">
                <Image
                  src={zoomImage.src}
                  alt={zoomImage.title}
                  fill
                  className="object-contain"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
