"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Sparkles,
  MessageCircle,
  Search,
  Share2,
  Check,
  ExternalLink,
  ArrowLeft,
  Volume2,
  ZoomIn,
  X,
  Star,
} from "lucide-react";
import { useLiveDailyActivities, useLiveSettings } from "@/lib/live-data";
import { DailyActivityType } from "@/data";

export function DailyLearningClient() {
  const [filterType, setFilterType] = useState<"all" | DailyActivityType>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [zoomImage, setZoomImage] = useState<{ src: string; title: string } | null>(null);
  const [storyPicMap, setStoryPicMap] = useState<Record<string, number>>({});

  const dailyItems = useLiveDailyActivities();
  const settings = useLiveSettings();
  const whatsappChannelUrl =
    settings.social?.whatsappChannel || "https://whatsapp.com/channel/0029Vb7L8jxBadmadcRZdK2u";

  useEffect(() => {
    if (!zoomImage) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomImage(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomImage]);

  const filteredItems = dailyItems.filter((item) => {
    if (filterType !== "all" && item.type !== filterType) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      (item.word && item.word.toLowerCase().includes(q)) ||
      (item.meaning && item.meaning.toLowerCase().includes(q)) ||
      (item.storyTitle && item.storyTitle.toLowerCase().includes(q)) ||
      (item.moral && item.moral.toLowerCase().includes(q)) ||
      (item.storyText && item.storyText.toLowerCase().includes(q)) ||
      (item.factTitle && item.factTitle.toLowerCase().includes(q)) ||
      (item.indiaFactTitle && item.indiaFactTitle.toLowerCase().includes(q)) ||
      (item.worldFactTitle && item.worldFactTitle.toLowerCase().includes(q)) ||
      (item.chapterVerse && item.chapterVerse.toLowerCase().includes(q)) ||
      (item.englishMeaning && item.englishMeaning.toLowerCase().includes(q)) ||
      (item.teluguMeaning && item.teluguMeaning.toLowerCase().includes(q))
    );
  });

  const handleShare = (id: string, text: string) => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => {
          setCopiedId(id);
          setTimeout(() => setCopiedId(null), 2000);
        })
        .catch(() => {});
    }
  };

  const handleSpeak = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.88;
    window.speechSynthesis.speak(u);
  };

  return (
    <div className="min-h-screen bg-ivory-50 pb-24 pt-16 md:pt-[76px]">
      {/* Elevated Forest Header Banner */}
      <div className="bg-gradient-to-br from-forest-800 via-forest-900 to-forest-950 text-white py-14 px-4 relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-diya-200 hover:text-white mb-5 bg-white/10 px-3.5 py-1.5 rounded-xl border border-white/15 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <span className="bg-white/15 border border-white/20 text-diya-200 text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider mb-3 inline-block">
                Daily Learning Hub • Ages 7+
              </span>
              <h1 className="text-3xl sm:text-5xl font-bold font-heading text-white tracking-tight">
                Daily Words, Moral Stories &amp; Facts
              </h1>
              <p className="text-forest-100/90 text-sm sm:text-base mt-2.5 max-w-2xl leading-relaxed">
                Explore every illustrated Word of Wisdom card, Moral Picture Story, India &amp; World Amazing Fact, and Bhagavad Gita shloka shared on our official WhatsApp Channel.
              </p>
            </div>

            <a
              href={whatsappChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-forest-900 hover:bg-diya-100 px-6 py-3.5 rounded-xl font-bold text-sm shadow-lg flex items-center justify-center gap-2 transition-transform active:scale-95 whitespace-nowrap self-start md:self-auto"
            >
              <MessageCircle className="w-4 h-4 text-[#1F9E4E]" />
              <span>Join WhatsApp Channel</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-75" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
        {/* Search & Filter Strip */}
        <div className="bg-white rounded-2xl shadow-md border border-sage-200 p-4 mb-10 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5 w-full lg:w-auto">
            {[
              { id: "all", label: `All Drops (${dailyItems.length})` },
              { id: "word_of_the_day", label: "🌟 Word of Wisdom" },
              { id: "moral_story", label: "📖 Moral Stories" },
              { id: "amazing_fact", label: "🌍 Amazing Facts" },
              { id: "bhagavad_gita", label: "🪷 Gita Wisdom" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilterType(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  filterType === tab.id
                    ? "bg-forest-700 text-white shadow-xs"
                    : "text-forest-800 hover:bg-sage-50 bg-ivory-50 border border-sage-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-warm-400" />
            <input
              type="text"
              placeholder="Search words, stories, facts..."
              aria-label="Search words, stories, facts"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-sage-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-forest-600 bg-ivory-50"
            />
          </div>
        </div>

        {/* Content Stream */}
        <div className="space-y-8">
          {filteredItems.map((item) => {
            if (item.type === "word_of_the_day") {
              return (
                <div key={item.id} className="botanical-card p-6 sm:p-8 bg-white">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-2">
                      <span className="bg-sage-100 text-forest-800 border border-sage-200 text-xs font-bold px-3 py-1 rounded-full">
                        🌟 Word of Wisdom
                      </span>
                      <span className="text-xs font-semibold text-warm-500">{item.date}</span>
                      {item.active && (
                        <span className="bg-diya-100 text-diya-800 border border-diya-200 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                          Today&apos;s Spotlight
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleSpeak(`${item.word}. ${item.meaning}`)}
                        className="px-3 py-1.5 rounded-xl bg-sage-100 hover:bg-forest-700 hover:text-white text-forest-800 text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors"
                      >
                        <Volume2 className="w-3.5 h-3.5" /> Hear Word
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleShare(
                            item.id,
                            `🌟 Word of Wisdom: ${item.word}\nMeaning: ${item.meaning}\nJoin Channel: ${whatsappChannelUrl}`
                          )
                        }
                        className="p-2 rounded-xl text-warm-500 hover:text-forest-700 hover:bg-sage-100 cursor-pointer border border-sage-200"
                        aria-label="Share word"
                      >
                        {copiedId === item.id ? <Check className="w-4 h-4 text-forest-600" /> : <Share2 className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                    {item.cardImage && (
                      <div
                        className="md:col-span-4 rounded-2xl overflow-hidden border border-sage-200 bg-sage-50 cursor-zoom-in relative group"
                        onClick={() => setZoomImage({ src: item.cardImage!, title: `Word: ${item.word}` })}
                      >
                        <div className="relative aspect-[9/16] w-full max-h-[380px]">
                          <Image src={item.cardImage} alt={item.word || "Word"} fill className="object-contain" />
                        </div>
                        <span className="absolute bottom-2 right-2 bg-forest-900/80 text-white text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                          <ZoomIn className="w-3 h-3" /> Zoom
                        </span>
                      </div>
                    )}

                    <div className={item.cardImage ? "md:col-span-8" : "md:col-span-12"}>
                      <h2 className="text-3xl sm:text-4xl font-bold font-heading text-forest-950 mb-2">
                        {item.word}
                      </h2>
                      {item.phonetic && (
                        <div className="inline-flex items-center gap-2 bg-diya-50 px-3 py-1 rounded-lg text-xs font-bold text-diya-800 border border-diya-200 mb-4">
                          <Volume2 className="w-3.5 h-3.5 text-diya-600" />
                          <span>{item.phonetic}</span>
                        </div>
                      )}

                      <div className="bg-sage-100/80 rounded-2xl p-4 border border-sage-200 mb-4">
                        <span className="text-xs font-bold uppercase text-forest-800 block mb-1">Meaning</span>
                        <p className="text-forest-950 text-sm sm:text-base font-semibold leading-relaxed">{item.meaning}</p>
                      </div>

                      <div className="space-y-2 mb-4">
                        {item.usageWork && (
                          <div className="bg-ivory-100 rounded-xl p-3 border border-sage-200 text-xs text-warm-700 font-medium">
                            <strong className="text-forest-900">🧒 With Friends &amp; School:</strong> &ldquo;{item.usageWork}&rdquo;
                          </div>
                        )}
                        {item.usageHome && (
                          <div className="bg-sage-50 rounded-xl p-3 border border-sage-200 text-xs text-warm-700 font-medium">
                            <strong className="text-forest-900">🏡 At Home:</strong> &ldquo;{item.usageHome}&rdquo;
                          </div>
                        )}
                        {item.simpleSentence && (
                          <div className="bg-diya-50/80 rounded-xl p-3 border border-diya-200 text-xs text-forest-950 font-semibold">
                            <strong className="text-diya-800">💬 Simple Sentence:</strong> &ldquo;{item.simpleSentence}&rdquo;
                          </div>
                        )}
                      </div>

                      {item.callToAction && (
                        <div className="bg-forest-800 text-diya-100 rounded-xl p-2.5 text-center text-xs font-bold">
                          ✨ {item.callToAction}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            }

            if (item.type === "moral_story") {
              const pics =
                item.storyImages && item.storyImages.length > 0
                  ? item.storyImages
                  : item.cardImage
                  ? [item.cardImage]
                  : [];
              const picIdx = storyPicMap[item.id] || 0;
              return (
                <div key={item.id} className="botanical-card p-6 sm:p-8 bg-white">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-2">
                      <span className="bg-sage-100 text-forest-800 border border-sage-200 text-xs font-bold px-3 py-1 rounded-full">
                        📖 {item.storyCategory || "Moral Picture Story"}
                      </span>
                      <span className="text-xs font-semibold text-warm-500">{item.date}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSpeak(`${item.storyTitle}. ${item.storyText}. Moral: ${item.moral}`)}
                      className="px-3 py-1.5 rounded-xl bg-sage-100 hover:bg-forest-700 hover:text-white text-forest-800 text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      <Volume2 className="w-3.5 h-3.5" /> Read Story Aloud
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                    {pics.length > 0 && (
                      <div className="md:col-span-5 space-y-2">
                        <div
                          className="rounded-2xl overflow-hidden border border-sage-200 bg-sage-50 cursor-zoom-in relative"
                          onClick={() =>
                            setZoomImage({
                              src: pics[picIdx] || pics[0],
                              title: item.storyTitle || "Moral Story",
                            })
                          }
                        >
                          <div className="relative aspect-[4/5] w-full max-h-[420px]">
                            <Image src={pics[picIdx] || pics[0]} alt={item.storyTitle || "Story"} fill className="object-contain" />
                          </div>
                          <span className="absolute bottom-2 right-2 bg-forest-900/80 text-white text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                            <ZoomIn className="w-3 h-3" /> Zoom Story
                          </span>
                        </div>
                        {pics.length > 1 && (
                          <div className="flex gap-2 justify-center">
                            {pics.map((_, idx) => (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => setStoryPicMap((m) => ({ ...m, [item.id]: idx }))}
                                className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                                  picIdx === idx ? "bg-forest-700 text-white" : "bg-sage-100 text-forest-800"
                                }`}
                              >
                                Picture {idx + 1}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    <div className={pics.length > 0 ? "md:col-span-7" : "md:col-span-12"}>
                      <h2 className="text-2xl sm:text-3xl font-bold font-heading text-forest-950 mb-3">
                        {item.storyTitle}
                      </h2>
                      <p className="text-sm sm:text-base text-warm-700 leading-relaxed font-medium mb-5 bg-ivory-100 p-4 rounded-2xl border border-sage-200">
                        {item.storyText}
                      </p>
                      {item.moral && (
                        <div className="bg-gradient-to-r from-diya-100 to-sage-100 rounded-2xl p-5 text-forest-950 border border-diya-300 shadow-2xs">
                          <div className="text-xs font-bold uppercase tracking-wider text-diya-800 mb-1 flex items-center gap-1">
                            <Star className="w-3.5 h-3.5 fill-diya-500 text-diya-600" /> Moral of the Story
                          </div>
                          <p className="font-bold font-heading text-sm sm:text-base">&ldquo;{item.moral}&rdquo;</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            }

            if (item.type === "amazing_fact") {
              return (
                <div key={item.id} className="botanical-card p-6 sm:p-8 bg-white">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-2">
                      <span className="bg-sage-100 text-forest-800 border border-sage-200 text-xs font-bold px-3 py-1 rounded-full">
                        🌍 Amazing Facts Poster
                      </span>
                      <span className="text-xs font-semibold text-warm-500">{item.date}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleSpeak(`${item.indiaFactTitle}. ${item.indiaFactText}. ${item.worldFactTitle}. ${item.worldFactText}`)
                      }
                      className="px-3 py-1.5 rounded-xl bg-sage-100 hover:bg-forest-700 hover:text-white text-forest-800 text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      <Volume2 className="w-3.5 h-3.5" /> Listen
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                    {item.cardImage && (
                      <div
                        className="md:col-span-4 rounded-2xl overflow-hidden border border-sage-200 bg-sage-50 cursor-zoom-in relative"
                        onClick={() =>
                          setZoomImage({ src: item.cardImage!, title: item.factTitle || "Amazing Facts" })
                        }
                      >
                        <div className="relative aspect-[9/16] w-full max-h-[380px]">
                          <Image src={item.cardImage} alt={item.factTitle || "Fact"} fill className="object-contain" />
                        </div>
                        <span className="absolute bottom-2 right-2 bg-forest-900/80 text-white text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                          <ZoomIn className="w-3 h-3" /> Zoom Poster
                        </span>
                      </div>
                    )}

                    <div className={item.cardImage ? "md:col-span-8 space-y-4" : "md:col-span-12 space-y-4"}>
                      <h2 className="text-2xl sm:text-3xl font-bold font-heading text-forest-950">
                        {item.factTitle}
                      </h2>
                      <div className="rounded-2xl p-4 bg-diya-50/80 border border-diya-200">
                        <span className="text-xs font-bold text-diya-800 block mb-1">🇮🇳 INDIA FACT</span>
                        <h3 className="font-bold text-base text-forest-950">{item.indiaFactTitle}</h3>
                        <p className="text-xs sm:text-sm text-warm-700 font-medium mt-1">{item.indiaFactText}</p>
                      </div>
                      <div className="rounded-2xl p-4 bg-sage-100/80 border border-sage-200">
                        <span className="text-xs font-bold text-forest-800 block mb-1">🌎 WORLD FACT</span>
                        <h3 className="font-bold text-base text-forest-950">{item.worldFactTitle}</h3>
                        <p className="text-xs sm:text-sm text-warm-700 font-medium mt-1">{item.worldFactText}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            }

            // Bhagavad Gita card with authentic curated outdoors scene
            return (
              <div key={item.id} className="botanical-card p-6 sm:p-8 bg-white">
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="flex items-center gap-2">
                    <span className="bg-diya-100 text-diya-900 border border-diya-200 text-xs font-bold px-3 py-1 rounded-full">
                      🪷 {item.chapterVerse || "Bhagavad Gita Shloka"}
                    </span>
                    <span className="text-xs font-semibold text-warm-500">{item.date}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-4">
                    <div className="relative aspect-[3/2] rounded-2xl overflow-hidden border border-sage-200 bg-sage-50">
                      <Image
                        src="/images/act-gita-outdoors.jpg"
                        alt="Prerana outdoor Bhagavad Gita circle"
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <div className="lg:col-span-8">
                    <div className="bg-gradient-to-br from-ivory-100 to-diya-50 border border-diya-200 rounded-2xl p-5 text-center mb-4">
                      <p className="text-xl sm:text-2xl font-bold font-heading text-forest-950 leading-relaxed whitespace-pre-line">
                        {item.sanskrit}
                      </p>
                      {item.transliteration && (
                        <p className="text-xs sm:text-sm text-warm-600 italic mt-2 whitespace-pre-line">
                          {item.transliteration}
                        </p>
                      )}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                      <div className="bg-sage-50 rounded-xl p-3.5 border border-sage-200">
                        <span className="text-xs font-bold uppercase text-forest-800 block mb-1">English Meaning</span>
                        <p className="text-xs sm:text-sm text-warm-700 font-medium">{item.englishMeaning}</p>
                      </div>
                      <div className="bg-ivory-100 rounded-xl p-3.5 border border-sage-200">
                        <span className="text-xs font-bold uppercase text-forest-800 block mb-1">భావము (Telugu)</span>
                        <p className="text-xs sm:text-sm text-warm-700 font-medium">{item.teluguMeaning}</p>
                      </div>
                    </div>
                    {item.practicalLesson && (
                      <div className="bg-forest-800 text-diya-100 rounded-xl p-3.5 text-xs sm:text-sm font-semibold">
                        ✨ Lesson for Students: &ldquo;{item.practicalLesson}&rdquo;
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {filteredItems.length === 0 && (
            <div className="bg-white rounded-3xl p-12 text-center border border-sage-200">
              <Sparkles className="w-10 h-10 text-forest-600 mx-auto mb-3" />
              <h3 className="text-lg font-bold font-heading text-forest-950">No daily cards match that search</h3>
              <p className="text-xs text-warm-500 mt-1">Try searching for Bravery, Donkey, Lions, or clear your filter.</p>
            </div>
          )}
        </div>
      </div>

      {/* Fullscreen Zoom Lightbox */}
      {zoomImage && (
        <div
          className="fixed inset-0 z-50 bg-forest-950/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setZoomImage(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={zoomImage.title}
            className="relative max-w-3xl w-full bg-white rounded-3xl p-3 sm:p-4 shadow-2xl border border-sage-200"
          >
            <div className="flex items-center justify-between px-2 pb-2">
              <h4 className="font-bold font-heading text-sm sm:text-base text-forest-950 truncate pr-4">
                {zoomImage.title}
              </h4>
              <button
                onClick={() => setZoomImage(null)}
                className="p-2 rounded-full bg-sage-100 hover:bg-sage-200 text-forest-900 cursor-pointer shrink-0"
                aria-label="Close zoom modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative w-full h-[78vh] rounded-2xl overflow-hidden bg-ivory-50">
              <Image src={zoomImage.src} alt={zoomImage.title} fill className="object-contain" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
