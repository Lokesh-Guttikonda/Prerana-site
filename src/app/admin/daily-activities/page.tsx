"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  Sparkles,
  BookMarked,
  Plus,
  Trash2,
  CheckCircle,
  Search,
  ExternalLink,
  Globe2,
  X,
  CheckCircle2,
} from "lucide-react";
import { DailyActivityItem, DailyActivityType } from "@/data";
import { useLiveDailyActivities } from "@/lib/live-data";
import { Button } from "@/components/ui/Button";
import { ImageUploader, MultiImageUploader } from "@/components/admin/ImageUploader";

const WORD_IMAGE_PRESETS = [
  { label: "Word: Bravery", value: "/images/daily/word-bravery.jpg" },
  { label: "Word: Simplicity", value: "/images/daily/word-simplicity.jpg" },
  { label: "Word: Imagination", value: "/images/daily/word-imagination.jpg" },
  { label: "Word: Discovery", value: "/images/daily/word-discovery.jpg" },
  { label: "Word: Adventure", value: "/images/daily/word-adventure.jpg" },
  { label: "Word: Hope", value: "/images/daily/word-hope.jpg" },
  { label: "Word: Joy", value: "/images/daily/word-joy.jpg" },
  { label: "Word: Empathy", value: "/images/daily/word-empathy.jpg" },
  { label: "Word: Resilient", value: "/images/daily/word-resilient.jpg" },
  { label: "Word: Gratitude", value: "/images/daily/word-gratitude.jpg" },
];

const FACT_IMAGE_PRESETS = [
  { label: "Asiatic Lions & Lyrebird", value: "/images/daily/fact-asiatic-lions.jpg" },
  { label: "Loktak Lake & Mudskipper", value: "/images/daily/fact-loktak-lake.jpg" },
  { label: "Matheran & Blue Fire Volcano", value: "/images/daily/fact-matheran.jpg" },
  { label: "Valley of Flowers & Axolotl", value: "/images/daily/fact-valley-flowers.jpg" },
  { label: "Ajanta Caves & Pink Dolphins", value: "/images/daily/fact-ajanta-caves.jpg" },
  { label: "Dhanushkodi & Atacama Desert", value: "/images/daily/fact-dhanushkodi.jpg" },
  { label: "Taj Mahal & Great Barrier Reef", value: "/images/daily/fact-taj-mahal.jpg" },
];

export default function AdminDailyActivitiesPage() {
  const dailyItems = useLiveDailyActivities();
  const [activeTab, setActiveTab] = useState<DailyActivityType>("word_of_the_day");
  const [searchQuery, setSearchQuery] = useState("");
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Active modal
  const [modalType, setModalType] = useState<DailyActivityType | null>(null);
  const [editingItem, setEditingItem] = useState<DailyActivityItem | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Word states
  const [word, setWord] = useState("");
  const [phonetic, setPhonetic] = useState("");
  const [wordBreakdown, setWordBreakdown] = useState("");
  const [meaning, setMeaning] = useState("");
  const [usageWork, setUsageWork] = useState("");
  const [usageHome, setUsageHome] = useState("");
  const [simpleSentence, setSimpleSentence] = useState("");
  const [callToAction, setCallToAction] = useState("");
  const [cardImage, setCardImage] = useState("/images/daily/word-bravery.jpg");

  // Moral Story states
  const [storyTitle, setStoryTitle] = useState("");
  const [storyCategory, setStoryCategory] = useState("Classic Panchatantra Tale");
  const [storyText, setStoryText] = useState("");
  const [moral, setMoral] = useState("");
  const [storyImages, setStoryImages] = useState<string[]>([
    "/images/daily/story-wooden-chessboard.jpg",
  ]);

  // Amazing Fact states
  const [factTitle, setFactTitle] = useState("");
  const [indiaFactTitle, setIndiaFactTitle] = useState("");
  const [indiaFactText, setIndiaFactText] = useState("");
  const [worldFactTitle, setWorldFactTitle] = useState("");
  const [worldFactText, setWorldFactText] = useState("");

  // Gita states
  const [chapterVerse, setChapterVerse] = useState("Chapter 2, Verse 47");
  const [sanskrit, setSanskrit] = useState("");
  const [transliteration, setTransliteration] = useState("");
  const [englishMeaning, setEnglishMeaning] = useState("");
  const [teluguMeaning, setTeluguMeaning] = useState("");
  const [practicalLesson, setPracticalLesson] = useState("");

  // Shared states
  const [entryDate, setEntryDate] = useState(new Date().toISOString().split("T")[0]);
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    if (!modalType) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalType(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalType]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  const notifyUpdate = (updatedList?: DailyActivityItem[]) => {
    if (updatedList) {
      try {
        localStorage.setItem("prerana_admin_daily_activities", JSON.stringify(updatedList));
      } catch {}
    }
    window.dispatchEvent(new Event("prerana_daily_activities_updated"));
  };

  const openModal = (type: DailyActivityType, item?: DailyActivityItem) => {
    setEditingItem(item || null);
    setEntryDate(item?.date || new Date().toISOString().split("T")[0]);
    setIsActive(item ? Boolean(item.active) : true);

    if (type === "word_of_the_day") {
      setWord(item?.word || "");
      setPhonetic(item?.phonetic || "");
      setWordBreakdown(item?.wordBreakdown || "");
      setMeaning(item?.meaning || "");
      setUsageWork(item?.usageWork || "");
      setUsageHome(item?.usageHome || "");
      setSimpleSentence(item?.simpleSentence || "");
      setCallToAction(item?.callToAction || "");
      setCardImage(item?.cardImage || "/images/daily/word-bravery.jpg");
    } else if (type === "moral_story") {
      setStoryTitle(item?.storyTitle || "");
      setStoryCategory(item?.storyCategory || "Classic Panchatantra Tale");
      setStoryText(item?.storyText || "");
      setMoral(item?.moral || "");
      setStoryImages(
        item?.storyImages && item.storyImages.length > 0
          ? item.storyImages
          : item?.cardImage
          ? [item.cardImage]
          : []
      );
    } else if (type === "amazing_fact") {
      setFactTitle(item?.factTitle || "");
      setIndiaFactTitle(item?.indiaFactTitle || "");
      setIndiaFactText(item?.indiaFactText || "");
      setWorldFactTitle(item?.worldFactTitle || "");
      setWorldFactText(item?.worldFactText || "");
      setCardImage(item?.cardImage || "/images/daily/fact-asiatic-lions.jpg");
    } else if (type === "bhagavad_gita") {
      setChapterVerse(item?.chapterVerse || "Chapter 2, Verse 47");
      setSanskrit(item?.sanskrit || "");
      setTransliteration(item?.transliteration || "");
      setEnglishMeaning(item?.englishMeaning || "");
      setTeluguMeaning(item?.teluguMeaning || "");
      setPracticalLesson(item?.practicalLesson || "");
    }

    setModalType(type);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!modalType) return;

    if (modalType === "moral_story" && storyImages.length === 0) {
      alert("Please upload at least Picture 1 for your Moral Story!");
      return;
    }

    setIsSubmitting(true);
    try {
      const payload: Partial<DailyActivityItem> = {
        type: modalType,
        date: entryDate,
        active: isActive,
      };

      if (modalType === "word_of_the_day") {
        Object.assign(payload, {
          word,
          phonetic,
          wordBreakdown,
          meaning,
          usageWork,
          usageHome,
          simpleSentence,
          callToAction,
          cardImage,
        });
      } else if (modalType === "moral_story") {
        Object.assign(payload, {
          storyTitle,
          storyCategory,
          storyText,
          moral,
          storyImages,
          cardImage: storyImages[0],
        });
      } else if (modalType === "amazing_fact") {
        Object.assign(payload, {
          factTitle,
          indiaFactTitle,
          indiaFactText,
          worldFactTitle,
          worldFactText,
          cardImage,
        });
      } else if (modalType === "bhagavad_gita") {
        Object.assign(payload, {
          chapterVerse,
          sanskrit,
          transliteration,
          englishMeaning,
          teluguMeaning,
          practicalLesson,
        });
      }

      if (editingItem) {
        payload.id = editingItem.id;
        const res = await fetch("/api/daily-activities", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "API error");
        notifyUpdate(data.dailyActivities);
      } else {
        const res = await fetch("/api/daily-activities", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "API error");
        notifyUpdate(data.dailyActivities);
      }

      setModalType(null);
      showToast("Saved & published live to the website!");
    } catch {
      alert("Failed to save item. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSetActive = async (item: DailyActivityItem) => {
    try {
      const res = await fetch("/api/daily-activities", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.id, type: item.type, active: true }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error("API error");
      notifyUpdate(data.dailyActivities);
      showToast("Featured at the top of Today's Spotlight!");
    } catch {
      alert("Could not update active status.");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this entry from the website?")) return;
    try {
      const res = await fetch(`/api/daily-activities?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) throw new Error("API error");
      notifyUpdate(data.dailyActivities);
      showToast("Entry removed.");
    } catch {
      alert("Failed to delete entry.");
    }
  };

  const words = dailyItems.filter((i) => i.type === "word_of_the_day");
  const stories = dailyItems.filter((i) => i.type === "moral_story");
  const facts = dailyItems.filter((i) => i.type === "amazing_fact");
  const gitaVerses = dailyItems.filter((i) => i.type === "bhagavad_gita");

  const activeList = (
    activeTab === "word_of_the_day"
      ? words
      : activeTab === "moral_story"
      ? stories
      : activeTab === "amazing_fact"
      ? facts
      : gitaVerses
  ).filter((item) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return JSON.stringify(item).toLowerCase().includes(q);
  });

  return (
    <div className="space-y-8">
      {toastMsg && (
        <div className="fixed top-6 right-6 z-50 bg-emerald-600 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-2 font-bold text-sm animate-bounce">
          <CheckCircle2 className="w-5 h-5" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Beginner-Friendly Header Banner */}
      <div className="bg-gradient-to-r from-amber-500 via-saffron-500 to-rose-500 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 bg-white/20 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Daily Updates Studio (Easy Photo & Story Upload)
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold font-heading">
            Post Daily Words, Moral Stories & Amazing Facts
          </h1>
          <p className="text-white/95 text-xs sm:text-sm font-medium leading-relaxed">
            Upload your daily WhatsApp images & captions here — everything updates immediately on the homepage and Kids Daily Hub!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Button
            onClick={() => {
              setActiveTab("word_of_the_day");
              openModal("word_of_the_day");
            }}
            className="bg-white text-saffron-800 hover:bg-amber-50 font-extrabold text-xs px-4 py-2.5 rounded-xl shadow cursor-pointer"
          >
            <Plus className="w-4 h-4 mr-1" /> Post Word Card
          </Button>
          <Button
            onClick={() => {
              setActiveTab("moral_story");
              openModal("moral_story");
            }}
            className="bg-rose-900/60 hover:bg-rose-900/80 border border-white/30 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl cursor-pointer"
          >
            <Plus className="w-4 h-4 mr-1" /> Post Moral Story (1–2 Pics)
          </Button>
          <Button
            onClick={() => {
              setActiveTab("amazing_fact");
              openModal("amazing_fact");
            }}
            className="bg-sky-900/60 hover:bg-sky-900/80 border border-white/30 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl cursor-pointer"
          >
            <Plus className="w-4 h-4 mr-1" /> Post Amazing Fact
          </Button>
        </div>
      </div>

      {/* Tabs & Search */}
      <div className="bg-white rounded-3xl p-4 border border-warm-200 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
          {[
            { id: "word_of_the_day", label: `🌟 Word of Wisdom (${words.length})` },
            { id: "moral_story", label: `🦁 Moral Stories (${stories.length})` },
            { id: "amazing_fact", label: `🌍 Amazing Facts (${facts.length})` },
            { id: "bhagavad_gita", label: `🕉️ Gita Slokhas (${gitaVerses.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as DailyActivityType)}
              className={`px-4 py-2.5 rounded-xl text-xs font-extrabold cursor-pointer transition-all ${
                activeTab === tab.id
                  ? "bg-saffron-600 text-white shadow-sm"
                  : "text-warm-700 hover:bg-amber-50 bg-warm-50 border border-warm-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 w-full lg:w-auto">
          <div className="relative flex-1 lg:w-64">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-warm-400" />
            <input
              type="text"
              placeholder="Search items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-warm-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-saffron-500"
            />
          </div>
          <Button
            onClick={() => openModal(activeTab)}
            className="bg-saffron-500 hover:bg-saffron-600 text-white text-xs font-extrabold rounded-xl px-4 py-2 shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4 mr-1" /> Add New
          </Button>
        </div>
      </div>

      {/* Items List Card */}
      <div className="bg-white rounded-3xl border border-warm-200 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-warm-100 flex items-center justify-between">
          <h3 className="font-bold text-warm-900 text-base">
            {activeTab === "word_of_the_day" && "Word of Wisdom Cards"}
            {activeTab === "moral_story" && "Moral Picture Stories (1 or 2 Pictures)"}
            {activeTab === "amazing_fact" && "Amazing Facts Posters (India & World)"}
            {activeTab === "bhagavad_gita" && "Bhagavad Gita Daily Slokhas"}
          </h3>
          <a
            href="https://whatsapp.com/channel/0029Vb7L8jxBadmadcRZdK2u"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-[#128C7E] hover:underline flex items-center gap-1"
          >
            WhatsApp Channel <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        <div className="divide-y divide-warm-100">
          {activeList.map((item) => {
            const thumb = item.storyImages?.[0] || item.cardImage;
            const title =
              item.word ||
              item.storyTitle ||
              item.factTitle ||
              item.chapterVerse ||
              "Untitled";
            const summary =
              item.meaning ||
              item.moral ||
              item.indiaFactTitle ||
              item.englishMeaning ||
              "";

            return (
              <div
                key={item.id}
                className="p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:bg-amber-50/40 transition-colors"
              >
                <div className="flex items-start gap-4">
                  {thumb && (
                    <div className="relative w-14 h-20 rounded-xl overflow-hidden bg-warm-100 border border-warm-200 shrink-0">
                      <Image src={thumb} alt={title} fill className="object-cover" />
                      {item.storyImages && item.storyImages.length > 1 && (
                        <span className="absolute bottom-0.5 right-0.5 bg-rose-600 text-white text-[9px] font-black px-1 rounded">
                          2 pics
                        </span>
                      )}
                    </div>
                  )}

                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h4 className="text-base sm:text-lg font-bold text-warm-900">{title}</h4>
                      {item.active ? (
                        <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                          <CheckCircle className="w-3 h-3 text-emerald-600" /> Active Spotlight
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleSetActive(item)}
                          className="text-[10px] font-extrabold text-warm-600 hover:text-emerald-700 bg-warm-100 hover:bg-emerald-50 px-2.5 py-0.5 rounded-full cursor-pointer transition-colors"
                        >
                          Make Today&apos;s Spotlight
                        </button>
                      )}
                    </div>

                    <p className="text-xs text-warm-600 line-clamp-2 max-w-2xl mb-1 font-medium">
                      {summary}
                    </p>
                    <span className="text-[11px] text-warm-400 font-semibold">Date: {item.date}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => openModal(item.type, item)}
                    className="text-xs font-extrabold text-warm-800 hover:text-saffron-700 bg-warm-100 hover:bg-saffron-50 rounded-xl cursor-pointer"
                  >
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleDelete(item.id)}
                    className="text-xs font-bold text-red-600 hover:bg-red-50 rounded-xl cursor-pointer"
                    aria-label={`Delete ${title}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            );
          })}

          {activeList.length === 0 && (
            <div className="p-12 text-center text-warm-500 text-xs">
              No items found. Click &ldquo;Add New&rdquo; to upload your first card!
            </div>
          )}
        </div>
      </div>

      {/* UNIFIED ADD / EDIT MODAL */}
      {modalType && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalType(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="daily-modal-title"
            className="bg-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full my-8 border-2 border-amber-300 shadow-2xl max-h-[92vh] overflow-y-auto relative"
          >
            <button
              onClick={() => setModalType(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-warm-400 hover:text-warm-800 hover:bg-warm-100 cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 id="daily-modal-title" className="text-xl font-bold font-heading text-warm-900 mb-5 pr-8">
              {editingItem ? "Edit" : "Post New"}{" "}
              {modalType === "word_of_the_day" && "🌟 Word of Wisdom Card"}
              {modalType === "moral_story" && "🦁 Moral Picture Story (1–2 Images)"}
              {modalType === "amazing_fact" && "🌍 Amazing Facts Poster (India & World)"}
              {modalType === "bhagavad_gita" && "🕉️ Bhagavad Gita Slokham"}
            </h3>

            <form onSubmit={handleSave} className="space-y-4">
              {/* WORD FORM */}
              {modalType === "word_of_the_day" && (
                <>
                  <ImageUploader
                    label="Word Card Image (WhatsApp Poster)"
                    value={cardImage}
                    onChange={setCardImage}
                    presets={WORD_IMAGE_PRESETS}
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-extrabold text-warm-700 block mb-1">Word *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Bravery, Simplicity, Curiosity"
                        value={word}
                        onChange={(e) => setWord(e.target.value)}
                        className="w-full p-2.5 rounded-xl border border-warm-200 text-xs font-semibold focus:ring-2 focus:ring-saffron-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-extrabold text-warm-700 block mb-1">Pronunciation</label>
                      <input
                        type="text"
                        placeholder="e.g. BRAY-vuh-ree / ˈbreɪvəri /"
                        value={phonetic}
                        onChange={(e) => setPhonetic(e.target.value)}
                        className="w-full p-2.5 rounded-xl border border-warm-200 text-xs font-semibold focus:ring-2 focus:ring-saffron-500 outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-extrabold text-warm-700 block mb-1">Meaning *</label>
                    <textarea
                      rows={2}
                      required
                      placeholder="Clear meaning kids aged 7+ can understand..."
                      value={meaning}
                      onChange={(e) => setMeaning(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-warm-200 text-xs font-semibold focus:ring-2 focus:ring-saffron-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-extrabold text-warm-700 block mb-1">Fun Word Breakdown (Optional)</label>
                    <input
                      type="text"
                      placeholder="e.g. Brave + ry = the habit of being brave."
                      value={wordBreakdown}
                      onChange={(e) => setWordBreakdown(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-warm-200 text-xs font-semibold focus:ring-2 focus:ring-saffron-500 outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-warm-700 block mb-1">1. For Children Example</label>
                      <input
                        type="text"
                        placeholder="At school / with friends..."
                        value={usageWork}
                        onChange={(e) => setUsageWork(e.target.value)}
                        className="w-full p-2.5 rounded-xl border border-warm-200 text-xs outline-none focus:ring-2 focus:ring-saffron-500"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-warm-700 block mb-1">2. At Home Example</label>
                      <input
                        type="text"
                        placeholder="At home with family..."
                        value={usageHome}
                        onChange={(e) => setUsageHome(e.target.value)}
                        className="w-full p-2.5 rounded-xl border border-warm-200 text-xs outline-none focus:ring-2 focus:ring-saffron-500"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-warm-700 block mb-1">3. Simple Kid Sentence</label>
                      <input
                        type="text"
                        placeholder="Easy memory sentence..."
                        value={simpleSentence}
                        onChange={(e) => setSimpleSentence(e.target.value)}
                        className="w-full p-2.5 rounded-xl border border-warm-200 text-xs outline-none focus:ring-2 focus:ring-saffron-500"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-warm-700 block mb-1">Motto Ribbon</label>
                      <input
                        type="text"
                        placeholder="e.g. Be Brave • Speak Truth"
                        value={callToAction}
                        onChange={(e) => setCallToAction(e.target.value)}
                        className="w-full p-2.5 rounded-xl border border-warm-200 text-xs outline-none focus:ring-2 focus:ring-saffron-500"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* MORAL STORY FORM (1 or 2 PICTURES!) */}
              {modalType === "moral_story" && (
                <>
                  <MultiImageUploader images={storyImages} onChange={setStoryImages} />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-extrabold text-warm-700 block mb-1">Story Title *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. The Musical Donkey"
                        value={storyTitle}
                        onChange={(e) => setStoryTitle(e.target.value)}
                        className="w-full p-2.5 rounded-xl border border-warm-200 text-xs font-semibold outline-none focus:ring-2 focus:ring-rose-500"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-extrabold text-warm-700 block mb-1">Story Series / Tag</label>
                      <input
                        type="text"
                        placeholder="e.g. Classic Panchatantra Tale"
                        value={storyCategory}
                        onChange={(e) => setStoryCategory(e.target.value)}
                        className="w-full p-2.5 rounded-xl border border-warm-200 text-xs font-semibold outline-none focus:ring-2 focus:ring-rose-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-extrabold text-warm-700 block mb-1">Short Story Description *</label>
                    <textarea
                      rows={3}
                      required
                      placeholder="Write a short, friendly story summary for children..."
                      value={storyText}
                      onChange={(e) => setStoryText(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-warm-200 text-xs font-semibold outline-none focus:ring-2 focus:ring-rose-500"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-extrabold text-warm-700 block mb-1">⭐ Moral of the Story *</label>
                    <textarea
                      rows={2}
                      required
                      placeholder="e.g. True kindness transforms hearts and makes lifelong friends."
                      value={moral}
                      onChange={(e) => setMoral(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-warm-200 text-xs font-semibold outline-none focus:ring-2 focus:ring-rose-500"
                    />
                  </div>
                </>
              )}

              {/* AMAZING FACTS FORM */}
              {modalType === "amazing_fact" && (
                <>
                  <ImageUploader
                    label="Amazing Facts Poster Image"
                    value={cardImage}
                    onChange={setCardImage}
                    presets={FACT_IMAGE_PRESETS}
                  />
                  <div>
                    <label className="text-xs font-extrabold text-warm-700 block mb-1">Poster Headline *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Asiatic Lions of Gir & The Lyrebird"
                      value={factTitle}
                      onChange={(e) => setFactTitle(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-warm-200 text-xs font-semibold outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-orange-50/70 p-3 rounded-xl border border-saffron-200 space-y-2">
                      <span className="text-xs font-black text-saffron-800 block">🇮🇳 INDIA FACT</span>
                      <input
                        type="text"
                        required
                        placeholder="India Fact Headline"
                        value={indiaFactTitle}
                        onChange={(e) => setIndiaFactTitle(e.target.value)}
                        className="w-full p-2 rounded-lg border border-warm-200 bg-white text-xs font-semibold outline-none"
                      />
                      <textarea
                        rows={2}
                        placeholder="Fun detail for kids..."
                        value={indiaFactText}
                        onChange={(e) => setIndiaFactText(e.target.value)}
                        className="w-full p-2 rounded-lg border border-warm-200 bg-white text-xs outline-none"
                      />
                    </div>
                    <div className="bg-emerald-50/70 p-3 rounded-xl border border-emerald-200 space-y-2">
                      <span className="text-xs font-black text-emerald-800 block">🌎 WORLD FACT</span>
                      <input
                        type="text"
                        required
                        placeholder="World Fact Headline"
                        value={worldFactTitle}
                        onChange={(e) => setWorldFactTitle(e.target.value)}
                        className="w-full p-2 rounded-lg border border-warm-200 bg-white text-xs font-semibold outline-none"
                      />
                      <textarea
                        rows={2}
                        placeholder="Fun detail for kids..."
                        value={worldFactText}
                        onChange={(e) => setWorldFactText(e.target.value)}
                        className="w-full p-2 rounded-lg border border-warm-200 bg-white text-xs outline-none"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* GITA FORM */}
              {modalType === "bhagavad_gita" && (
                <>
                  <div>
                    <label className="text-xs font-extrabold text-warm-700 block mb-1">Chapter & Verse *</label>
                    <input
                      type="text"
                      required
                      value={chapterVerse}
                      onChange={(e) => setChapterVerse(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-warm-200 text-xs font-semibold outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-extrabold text-warm-700 block mb-1">Sanskrit Shloka *</label>
                    <textarea
                      rows={2}
                      required
                      value={sanskrit}
                      onChange={(e) => setSanskrit(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-warm-200 text-xs font-serif outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-extrabold text-warm-700 block mb-1">Transliteration</label>
                    <textarea
                      rows={2}
                      value={transliteration}
                      onChange={(e) => setTransliteration(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-warm-200 text-xs italic outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-extrabold text-warm-700 block mb-1">English Meaning *</label>
                      <textarea
                        rows={2}
                        required
                        value={englishMeaning}
                        onChange={(e) => setEnglishMeaning(e.target.value)}
                        className="w-full p-2.5 rounded-xl border border-warm-200 text-xs outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-extrabold text-warm-700 block mb-1">🌸 Telugu Meaning</label>
                      <textarea
                        rows={2}
                        value={teluguMeaning}
                        onChange={(e) => setTeluguMeaning(e.target.value)}
                        className="w-full p-2.5 rounded-xl border border-warm-200 text-xs outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-extrabold text-warm-700 block mb-1">Practical Lesson for Students</label>
                    <textarea
                      rows={2}
                      value={practicalLesson}
                      onChange={(e) => setPracticalLesson(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-warm-200 text-xs outline-none"
                    />
                  </div>
                </>
              )}

              {/* Shared Date + Active Toggle */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-warm-100 items-center">
                <div>
                  <label className="text-xs font-extrabold text-warm-700 block mb-1">Display Date</label>
                  <input
                    type="date"
                    value={entryDate}
                    onChange={(e) => setEntryDate(e.target.value)}
                    className="w-full p-2 rounded-xl border border-warm-200 text-xs font-semibold outline-none"
                  />
                </div>
                <label className="flex items-center gap-2 pt-4 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isActive}
                    onChange={(e) => setIsActive(e.target.checked)}
                    className="w-4 h-4 rounded text-saffron-600 focus:ring-saffron-500"
                  />
                  <span className="text-xs font-extrabold text-warm-800">
                    Show First on Homepage Today
                  </span>
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-warm-100">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setModalType(null)}
                  className="text-xs font-bold text-warm-600 cursor-pointer"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-saffron-600 hover:bg-saffron-700 text-white text-xs font-extrabold rounded-xl px-6 cursor-pointer"
                >
                  {isSubmitting ? "Saving..." : editingItem ? "Save Changes" : "Publish Live Now"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
