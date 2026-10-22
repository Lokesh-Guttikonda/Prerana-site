"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, MessageCircle, Volume2, BookMarked, ArrowRight, Share2, Check, Download, ExternalLink } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLiveDailyActivities } from "@/lib/live-data";
import { SITE_CONFIG } from "@/constants";

export function DailyLearningSection() {
  const [activeTab, setActiveTab] = useState<"word" | "gita">("word");
  const [selectedWordIndex, setSelectedWordIndex] = useState(0);
  const [selectedGitaIndex, setSelectedGitaIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const dailyItems = useLiveDailyActivities();
  const words = dailyItems.filter((i) => i.type === "word_of_the_day");
  const gitaVerses = dailyItems.filter((i) => i.type === "bhagavad_gita");

  const currentWord = words[selectedWordIndex] || words[0];
  const currentGita = gitaVerses[selectedGitaIndex] || gitaVerses[0];

  const handleShare = (text: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }).catch(() => {});
    }
  };

  const whatsappChannelUrl = SITE_CONFIG.social.whatsappChannel || "https://whatsapp.com/channel/0029Vb7L8jxBadmadcRZdK2u";

  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-amber-50/40 via-white to-cream-50 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-golden-200/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-saffron-200/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Day Activities • Daily Wisdom"
          title="Daily Learning for Young Minds"
          subtitle="Start each morning with positive values, rich vocabulary, and timeless wisdom from the Bhagavad Gita."
        />

        {/* Tab Selector & WhatsApp Banner */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-10 mb-8">
          <div className="flex items-center gap-2 bg-warm-100/80 p-1.5 rounded-2xl border border-warm-200/60 shadow-inner">
            <button
              onClick={() => setActiveTab("word")}
              className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center gap-2 ${
                activeTab === "word"
                  ? "bg-white text-saffron-700 shadow-md scale-100"
                  : "text-warm-600 hover:text-warm-900"
              }`}
            >
              <Sparkles className="w-4 h-4 text-golden-500" />
              Word of the Day
            </button>
            <button
              onClick={() => setActiveTab("gita")}
              className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center gap-2 ${
                activeTab === "gita"
                  ? "bg-white text-saffron-700 shadow-md scale-100"
                  : "text-warm-600 hover:text-warm-900"
              }`}
            >
              <BookMarked className="w-4 h-4 text-golden-500" />
              Bhagavad Gita Slokham
            </button>
          </div>

          {/* WhatsApp Channel Quick Join Pill */}
          <a
            href={whatsappChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md hover:shadow-lg transition-all active:scale-95 group"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span>Join WhatsApp Channel</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>

        {/* TAB 1: WORD OF THE DAY */}
        {activeTab === "word" && currentWord && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Illustrated Flashcard Left Column */}
            <div className="lg:col-span-5 bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-5 border border-saffron-200 shadow-sm flex flex-col justify-between">
              <div className="relative aspect-[9/16] max-h-[520px] w-full mx-auto rounded-2xl overflow-hidden shadow-md border border-amber-200/80 bg-white">
                <Image
                  src={currentWord.cardImage || "/images/daily/word-empathy.jpg"}
                  alt={`Word of the day: ${currentWord.word}`}
                  fill
                  className="object-contain hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Browse words buttons */}
              {words.length > 1 && (
                <div className="mt-4 pt-4 border-t border-amber-200/60 flex items-center justify-center gap-2">
                  <span className="text-xs font-bold text-warm-600 mr-2">Recent Words:</span>
                  {words.map((w, idx) => (
                    <button
                      key={w.id}
                      onClick={() => setSelectedWordIndex(idx)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                        selectedWordIndex === idx
                          ? "bg-saffron-600 text-white shadow-sm"
                          : "bg-white text-warm-700 hover:bg-warm-100 border border-warm-200"
                      }`}
                    >
                      {w.word}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Word Content Right Column */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-warm-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="bg-saffron-100 text-saffron-800 text-xs font-bold px-3 py-1 rounded-full border border-saffron-200">
                      Word of the Day
                    </span>
                    <span className="text-xs font-semibold text-warm-500">{currentWord.date}</span>
                  </div>
                  <button
                    onClick={() =>
                      handleShare(
                        `🌟 Prerana Word of the Day: ${currentWord.word}\nMeaning: ${currentWord.meaning}\nJoin Prerana WhatsApp: ${whatsappChannelUrl}`
                      )
                    }
                    className="p-2 rounded-xl text-warm-500 hover:text-saffron-600 hover:bg-saffron-50 transition-colors"
                    title="Share Word"
                    aria-label="Share Word of the Day"
                  >
                    {copied ? <Check className="w-4 h-4 text-green-600" /> : <Share2 className="w-4 h-4" />}
                  </button>
                </div>

                <div className="mb-4">
                  <h3 className="text-4xl sm:text-5xl font-bold font-heading text-warm-900 tracking-tight mb-2">
                    {currentWord.word}
                  </h3>
                  {currentWord.phonetic && (
                    <div className="inline-flex items-center gap-2 bg-amber-50 px-3 py-1 rounded-lg text-sm font-medium text-amber-900 border border-amber-200">
                      <Volume2 className="w-4 h-4 text-amber-600" />
                      <span>{currentWord.phonetic}</span>
                    </div>
                  )}
                </div>

                {/* Meaning */}
                <div className="bg-amber-50/60 rounded-2xl p-4 border border-amber-100 mb-6">
                  <div className="text-xs font-bold uppercase tracking-wider text-amber-800 mb-1">
                    💡 Meaning
                  </div>
                  <p className="text-warm-800 text-base leading-relaxed font-medium">
                    {currentWord.meaning}
                  </p>
                </div>

                {/* Day-to-Day Usage */}
                <div className="space-y-3 mb-6">
                  <div className="text-xs font-bold uppercase tracking-wider text-warm-500">
                    Day-to-day usage:
                  </div>

                  {currentWord.usageHome && (
                    <div className="bg-warm-50 rounded-xl p-3.5 border border-warm-100 flex items-start gap-3">
                      <span className="text-lg">🏡</span>
                      <div>
                        <span className="text-xs font-bold text-warm-700 block">At home / For children:</span>
                        <p className="text-sm text-warm-700 italic">“{currentWord.usageHome}”</p>
                      </div>
                    </div>
                  )}

                  {currentWord.usageWork && (
                    <div className="bg-warm-50 rounded-xl p-3.5 border border-warm-100 flex items-start gap-3">
                      <span className="text-lg">🏫</span>
                      <div>
                        <span className="text-xs font-bold text-warm-700 block">At school / with others:</span>
                        <p className="text-sm text-warm-700 italic">“{currentWord.usageWork}”</p>
                      </div>
                    </div>
                  )}

                  {currentWord.simpleSentence && (
                    <div className="bg-warm-50 rounded-xl p-3.5 border border-warm-100 flex items-start gap-3">
                      <span className="text-lg">💬</span>
                      <div>
                        <span className="text-xs font-bold text-warm-700 block">Simple daily sentence:</span>
                        <p className="text-sm text-warm-700 font-medium">“{currentWord.simpleSentence}”</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Call to action motto */}
                {currentWord.callToAction && (
                  <div className="bg-gradient-to-r from-saffron-50 to-golden-50 border border-saffron-200 rounded-xl p-3 text-center text-xs font-bold text-saffron-800 mb-6">
                    ✨ {currentWord.callToAction} ✨
                  </div>
                )}
              </div>

              {/* Bottom WhatsApp Invite Card */}
              <div className="pt-4 border-t border-warm-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-warm-500 text-center sm:text-left">
                  Get daily illustrated cards delivered directly to your phone every morning!
                </div>
                <a
                  href={whatsappChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366] hover:bg-[#20bd5a] text-white px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 shadow-sm transition-transform active:scale-95 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  Subscribe on WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}

        {activeTab === "word" && !currentWord && (
          <div className="bg-white rounded-3xl p-12 text-center border border-warm-200">
            <p className="text-warm-500 font-medium">Daily words are being curated. Check back soon!</p>
          </div>
        )}

        {/* TAB 2: BHAGAVAD GITA SLOKHAM */}
        {activeTab === "gita" && currentGita && (
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-warm-200 shadow-sm">
            <div className="max-w-4xl mx-auto">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
                <div className="flex items-center gap-2">
                  <span className="bg-golden-100 text-golden-800 text-xs font-bold px-3.5 py-1 rounded-full border border-golden-200">
                    {currentGita.chapterVerse}
                  </span>
                  <span className="text-xs text-warm-500 font-semibold">{currentGita.date}</span>
                </div>

                {/* Selector for verses */}
                {gitaVerses.length > 1 && (
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-warm-500">Verses:</span>
                    {gitaVerses.map((g, idx) => (
                      <button
                        key={g.id}
                        onClick={() => setSelectedGitaIndex(idx)}
                        className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                          selectedGitaIndex === idx
                            ? "bg-golden-600 text-white shadow-sm"
                            : "bg-warm-100 text-warm-700 hover:bg-warm-200"
                        }`}
                      >
                        {g.chapterVerse?.split(",")[0] || `Verse ${idx + 1}`}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Sanskrit Verse Display */}
              <div className="bg-gradient-to-r from-amber-50 via-golden-50/50 to-amber-50 border-2 border-golden-200/80 rounded-2xl p-6 sm:p-8 text-center mb-6 shadow-inner">
                <p className="text-xl sm:text-2xl md:text-3xl font-bold font-heading text-warm-900 leading-relaxed whitespace-pre-line tracking-wide">
                  {currentGita.sanskrit}
                </p>
                {currentGita.transliteration && (
                  <p className="text-xs sm:text-sm text-warm-600 italic mt-4 whitespace-pre-line leading-relaxed font-sans">
                    {currentGita.transliteration}
                  </p>
                )}
              </div>

              {/* Meanings Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {/* English Meaning */}
                <div className="bg-warm-50/80 rounded-2xl p-5 border border-warm-100">
                  <div className="text-xs font-bold uppercase tracking-wider text-warm-600 mb-2">
                    📖 English Meaning
                  </div>
                  <p className="text-sm text-warm-800 leading-relaxed font-medium">
                    {currentGita.englishMeaning}
                  </p>
                </div>

                {/* Telugu Meaning */}
                <div className="bg-warm-50/80 rounded-2xl p-5 border border-warm-100">
                  <div className="text-xs font-bold uppercase tracking-wider text-warm-600 mb-2">
                    🌸 భావము (Telugu Meaning)
                  </div>
                  <p className="text-sm text-warm-800 leading-relaxed font-medium">
                    {currentGita.teluguMeaning}
                  </p>
                </div>
              </div>

              {/* Practical Life Lesson for Children & Youth */}
              {currentGita.practicalLesson && (
                <div className="bg-gradient-to-br from-saffron-500/10 via-amber-500/10 to-transparent border border-saffron-200 rounded-2xl p-6 mb-8">
                  <div className="text-xs font-bold uppercase tracking-wider text-saffron-800 mb-2 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-saffron-600" />
                    Moral Lesson for Children & Students
                  </div>
                  <p className="text-warm-800 text-base font-semibold leading-relaxed">
                    “{currentGita.practicalLesson}”
                  </p>
                </div>
              )}

              {/* Bottom WhatsApp Channel Banner */}
              <div className="bg-warm-900 text-white rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="text-base font-bold mb-1">Receive Daily Slokhas & Reflections</h4>
                  <p className="text-xs text-warm-300">
                    Join parents, educators, and students learning one verse every morning on WhatsApp.
                  </p>
                </div>
                <a
                  href={whatsappChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366] hover:bg-[#20bd5a] text-white px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 shadow-md transition-transform active:scale-95 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  Join WhatsApp Channel
                </a>
              </div>
            </div>
          </div>
        )}

        {activeTab === "gita" && !currentGita && (
          <div className="bg-white rounded-3xl p-12 text-center border border-warm-200">
            <p className="text-warm-500 font-medium">Daily slokhas are being curated. Check back soon!</p>
          </div>
        )}

        {/* View Archive Link */}
        <div className="mt-10 text-center">
          <Link
            href="/daily-learning"
            className="inline-flex items-center gap-2 text-sm font-bold text-saffron-600 hover:text-saffron-700 transition-colors group"
          >
            <span>View Full Daily Learning & Slokha Archive</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
