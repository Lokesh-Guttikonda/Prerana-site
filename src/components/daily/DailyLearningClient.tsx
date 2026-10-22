"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, MessageCircle, BookMarked, Search, Share2, Check, ExternalLink, ArrowLeft, Volume2 } from "lucide-react";
import { useLiveDailyActivities } from "@/lib/live-data";
import { SITE_CONFIG } from "@/constants";

export function DailyLearningClient() {
  const [filterType, setFilterType] = useState<"all" | "word" | "gita">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const dailyItems = useLiveDailyActivities();
  const whatsappChannelUrl = SITE_CONFIG.social.whatsappChannel || "https://whatsapp.com/channel/0029Vb7L8jxBadmadcRZdK2u";

  const filteredItems = dailyItems.filter((item) => {
    if (filterType === "word" && item.type !== "word_of_the_day") return false;
    if (filterType === "gita" && item.type !== "bhagavad_gita") return false;

    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      (item.word && item.word.toLowerCase().includes(q)) ||
      (item.meaning && item.meaning.toLowerCase().includes(q)) ||
      (item.chapterVerse && item.chapterVerse.toLowerCase().includes(q)) ||
      (item.englishMeaning && item.englishMeaning.toLowerCase().includes(q)) ||
      (item.teluguMeaning && item.teluguMeaning.toLowerCase().includes(q)) ||
      (item.practicalLesson && item.practicalLesson.toLowerCase().includes(q))
    );
  });

  const handleShare = (id: string, text: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
      }).catch(() => {});
    }
  };

  return (
    <div className="min-h-screen bg-warm-50/50 pb-24">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-500 via-saffron-500 to-golden-600 text-white py-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10" />
        <div className="max-w-6xl mx-auto relative z-10">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-100 hover:text-white mb-6 bg-black/15 px-3 py-1.5 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <span className="bg-white/20 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3 inline-block">
                Day Activities & Wisdom
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-white tracking-tight">
                Daily Learning Hub
              </h1>
              <p className="text-amber-100 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
                Empowering children, students, and parents with daily vocabulary cards, correct pronunciations, real-life usage, and Bhagavad Gita moral wisdom.
              </p>
            </div>

            {/* Direct WhatsApp Channel Button */}
            <a
              href={whatsappChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#20bd5a] text-white px-6 py-3.5 rounded-2xl font-bold text-sm shadow-xl flex items-center justify-center gap-2.5 transition-transform active:scale-95 whitespace-nowrap self-start md:self-auto"
            >
              <MessageCircle className="w-5 h-5 fill-white" />
              <span>Join WhatsApp Channel</span>
              <ExternalLink className="w-4 h-4 opacity-80" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
        {/* Search & Filter Bar */}
        <div className="bg-white rounded-2xl shadow-md border border-warm-200 p-4 mb-10 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Tabs */}
          <div className="flex items-center gap-2 w-full md:w-auto">
            <button
              onClick={() => setFilterType("all")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                filterType === "all" ? "bg-saffron-600 text-white shadow-sm" : "text-warm-600 hover:bg-warm-100"
              }`}
            >
              All Activities ({dailyItems.length})
            </button>
            <button
              onClick={() => setFilterType("word")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                filterType === "word" ? "bg-saffron-600 text-white shadow-sm" : "text-warm-600 hover:bg-warm-100"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Word of the Day
            </button>
            <button
              onClick={() => setFilterType("gita")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                filterType === "gita" ? "bg-saffron-600 text-white shadow-sm" : "text-warm-600 hover:bg-warm-100"
              }`}
            >
              <BookMarked className="w-3.5 h-3.5" />
              Gita Slokhas
            </button>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-warm-400" />
            <input
              type="text"
              placeholder="Search words, verses, meanings..."
              aria-label="Search words, verses, and meanings"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-warm-200 text-xs focus:outline-none focus:ring-2 focus:ring-saffron-500 bg-warm-50/50"
            />
          </div>
        </div>

        {/* Content Stream */}
        <div className="space-y-8">
          {filteredItems.map((item) => {
            const isWord = item.type === "word_of_the_day";

            return (
              <div
                key={item.id}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-warm-200 shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Header row */}
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs font-bold px-3 py-1 rounded-full border ${
                        isWord
                          ? "bg-amber-100 text-amber-800 border-amber-200"
                          : "bg-golden-100 text-golden-800 border-golden-200"
                      }`}
                    >
                      {isWord ? "Word of the Day" : item.chapterVerse || "Bhagavad Gita Slokham"}
                    </span>
                    <span className="text-xs font-medium text-warm-500">{item.date}</span>
                    {item.active && (
                      <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded-md">
                        Today&apos;s Feature
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() =>
                      handleShare(
                        item.id,
                        isWord
                          ? `🌟 Prerana Word of the Day: ${item.word}\nMeaning: ${item.meaning}\nJoin Channel: ${whatsappChannelUrl}`
                          : `🌸 Prerana Bhagavad Gita: ${item.chapterVerse}\n${item.sanskrit}\nLesson: ${item.practicalLesson}\nJoin Channel: ${whatsappChannelUrl}`
                      )
                    }
                    className="p-2 rounded-xl text-warm-500 hover:text-saffron-600 hover:bg-saffron-50 transition-colors"
                    title="Share item"
                  >
                    {copiedId === item.id ? (
                      <Check className="w-4 h-4 text-green-600" />
                    ) : (
                      <Share2 className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* WORD OF THE DAY CARD CONTENT */}
                {isWord && (
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                    {/* Left: Card Image if available */}
                    {item.cardImage && (
                      <div className="md:col-span-4 rounded-2xl overflow-hidden border border-warm-200 bg-amber-50 shadow-inner">
                        <div className="relative aspect-[9/16] w-full max-h-[380px]">
                          <Image
                            src={item.cardImage}
                            alt={item.word || "Word of the Day"}
                            fill
                            className="object-contain"
                          />
                        </div>
                      </div>
                    )}

                    {/* Right: Word details */}
                    <div className={item.cardImage ? "md:col-span-8" : "md:col-span-12"}>
                      <div className="mb-4">
                        <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-warm-900 mb-2">
                          {item.word}
                        </h2>
                        {item.phonetic && (
                          <div className="inline-flex items-center gap-2 bg-amber-50 px-3 py-1 rounded-lg text-xs font-semibold text-amber-900 border border-amber-200">
                            <Volume2 className="w-3.5 h-3.5 text-amber-600" />
                            <span>{item.phonetic}</span>
                          </div>
                        )}
                      </div>

                      {/* Meaning */}
                      <div className="bg-amber-50/70 rounded-2xl p-4 border border-amber-100 mb-4">
                        <span className="text-xs font-bold uppercase tracking-wider text-amber-800 block mb-1">
                          Meaning:
                        </span>
                        <p className="text-warm-800 text-sm sm:text-base leading-relaxed font-medium">
                          {item.meaning}
                        </p>
                      </div>

                      {/* Usage samples */}
                      <div className="space-y-2 mb-5">
                        {item.usageHome && (
                          <div className="bg-warm-50 rounded-xl p-3 border border-warm-100 text-xs text-warm-700">
                            <span className="font-bold block text-warm-800">🏡 At Home / With Children:</span>
                            <span className="italic">“{item.usageHome}”</span>
                          </div>
                        )}
                        {item.usageWork && (
                          <div className="bg-warm-50 rounded-xl p-3 border border-warm-100 text-xs text-warm-700">
                            <span className="font-bold block text-warm-800">🏫 At School / With Others:</span>
                            <span className="italic">“{item.usageWork}”</span>
                          </div>
                        )}
                        {item.simpleSentence && (
                          <div className="bg-warm-50 rounded-xl p-3 border border-warm-100 text-xs text-warm-700">
                            <span className="font-bold block text-warm-800">💬 Simple Daily Sentence:</span>
                            <span className="font-medium">“{item.simpleSentence}”</span>
                          </div>
                        )}
                      </div>

                      {item.callToAction && (
                        <div className="bg-gradient-to-r from-saffron-50 to-golden-50 border border-saffron-200 rounded-xl p-2.5 text-center text-xs font-bold text-saffron-800">
                          ✨ {item.callToAction} ✨
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* GITA SLOKHAM CONTENT */}
                {!isWord && (
                  <div>
                    {/* Sanskrit verse */}
                    <div className="bg-gradient-to-r from-amber-50 via-golden-50/60 to-amber-50 border-2 border-golden-200/80 rounded-2xl p-6 sm:p-8 text-center mb-6">
                      <p className="text-xl sm:text-2xl md:text-3xl font-bold font-heading text-warm-900 leading-relaxed whitespace-pre-line tracking-wide">
                        {item.sanskrit}
                      </p>
                      {item.transliteration && (
                        <p className="text-xs sm:text-sm text-warm-600 italic mt-4 whitespace-pre-line leading-relaxed font-sans">
                          {item.transliteration}
                        </p>
                      )}
                    </div>

                    {/* Meaning side by side */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                      <div className="bg-warm-50 rounded-2xl p-4 border border-warm-100">
                        <span className="text-xs font-bold uppercase tracking-wider text-warm-600 block mb-1">
                          English Translation:
                        </span>
                        <p className="text-xs sm:text-sm text-warm-800 leading-relaxed font-medium">
                          {item.englishMeaning}
                        </p>
                      </div>

                      <div className="bg-warm-50 rounded-2xl p-4 border border-warm-100">
                        <span className="text-xs font-bold uppercase tracking-wider text-warm-600 block mb-1">
                          🌸 భావము (Telugu Meaning):
                        </span>
                        <p className="text-xs sm:text-sm text-warm-800 leading-relaxed font-medium">
                          {item.teluguMeaning}
                        </p>
                      </div>
                    </div>

                    {/* Moral takeaway */}
                    {item.practicalLesson && (
                      <div className="bg-saffron-50 border border-saffron-200 rounded-xl p-4">
                        <span className="text-xs font-bold uppercase tracking-wider text-saffron-800 block mb-1">
                          Practical Takeaway for Students:
                        </span>
                        <p className="text-xs sm:text-sm text-warm-800 font-semibold leading-relaxed">
                          “{item.practicalLesson}”
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}

          {filteredItems.length === 0 && (
            <div className="bg-white rounded-3xl p-12 text-center border border-warm-200">
              <Sparkles className="w-10 h-10 text-golden-400 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-warm-800">No activities found</h3>
              <p className="text-xs text-warm-500 mt-1">Try searching with a different keyword.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
