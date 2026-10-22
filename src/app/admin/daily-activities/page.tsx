"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Sparkles,
  BookMarked,
  Plus,
  Trash2,
  CheckCircle,
  Volume2,
  Calendar,
  Eye,
  Search,
  Upload,
  Radio,
  ExternalLink,
} from "lucide-react";
import { DailyActivityItem } from "@/data";
import { useLiveDailyActivities } from "@/lib/live-data";
import { Button } from "@/components/ui/Button";

export default function AdminDailyActivitiesPage() {
  const dailyItems = useLiveDailyActivities();
  const [activeTab, setActiveTab] = useState<"words" | "gita">("words");
  const [searchQuery, setSearchQuery] = useState("");

  // Modals
  const [isWordModalOpen, setIsWordModalOpen] = useState(false);
  const [isGitaModalOpen, setIsGitaModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<DailyActivityItem | null>(null);

  // Form states for Word of the Day
  const [word, setWord] = useState("");
  const [phonetic, setPhonetic] = useState("");
  const [wordDate, setWordDate] = useState(new Date().toISOString().split("T")[0]);
  const [meaning, setMeaning] = useState("");
  const [usageHome, setUsageHome] = useState("");
  const [usageWork, setUsageWork] = useState("");
  const [simpleSentence, setSimpleSentence] = useState("");
  const [callToAction, setCallToAction] = useState("");
  const [cardImage, setCardImage] = useState("/images/daily/word-empathy.jpg");
  const [isWordActive, setIsWordActive] = useState(true);

  // Form states for Bhagavad Gita
  const [chapterVerse, setChapterVerse] = useState("");
  const [gitaDate, setGitaDate] = useState(new Date().toISOString().split("T")[0]);
  const [sanskrit, setSanskrit] = useState("");
  const [transliteration, setTransliteration] = useState("");
  const [englishMeaning, setEnglishMeaning] = useState("");
  const [teluguMeaning, setTeluguMeaning] = useState("");
  const [practicalLesson, setPracticalLesson] = useState("");
  const [isGitaActive, setIsGitaActive] = useState(true);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const words = dailyItems.filter((i) => i.type === "word_of_the_day");
  const gitaVerses = dailyItems.filter((i) => i.type === "bhagavad_gita");

  const notifyUpdate = () => {
    window.dispatchEvent(new Event("prerana_daily_activities_updated"));
  };

  // Open Word Modal
  const openWordModal = (item?: DailyActivityItem) => {
    if (item) {
      setEditingItem(item);
      setWord(item.word || "");
      setPhonetic(item.phonetic || "");
      setWordDate(item.date || "");
      setMeaning(item.meaning || "");
      setUsageHome(item.usageHome || "");
      setUsageWork(item.usageWork || "");
      setSimpleSentence(item.simpleSentence || "");
      setCallToAction(item.callToAction || "");
      setCardImage(item.cardImage || "/images/daily/word-empathy.jpg");
      setIsWordActive(item.active || false);
    } else {
      setEditingItem(null);
      setWord("");
      setPhonetic("");
      setWordDate(new Date().toISOString().split("T")[0]);
      setMeaning("");
      setUsageHome("");
      setUsageWork("");
      setSimpleSentence("");
      setCallToAction("");
      setCardImage("/images/daily/word-empathy.jpg");
      setIsWordActive(true);
    }
    setIsWordModalOpen(true);
  };

  // Open Gita Modal
  const openGitaModal = (item?: DailyActivityItem) => {
    if (item) {
      setEditingItem(item);
      setChapterVerse(item.chapterVerse || "");
      setGitaDate(item.date || "");
      setSanskrit(item.sanskrit || "");
      setTransliteration(item.transliteration || "");
      setEnglishMeaning(item.englishMeaning || "");
      setTeluguMeaning(item.teluguMeaning || "");
      setPracticalLesson(item.practicalLesson || "");
      setIsGitaActive(item.active || false);
    } else {
      setEditingItem(null);
      setChapterVerse("Chapter 2, Verse 47");
      setGitaDate(new Date().toISOString().split("T")[0]);
      setSanskrit("");
      setTransliteration("");
      setEnglishMeaning("");
      setTeluguMeaning("");
      setPracticalLesson("");
      setIsGitaActive(true);
    }
    setIsGitaModalOpen(true);
  };

  // Save Word
  const handleSaveWord = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!word || !meaning) {
      alert("Word and Meaning are required");
      return;
    }

    setIsSubmitting(true);
    try {
      const payload: Partial<DailyActivityItem> = {
        type: "word_of_the_day",
        word,
        phonetic,
        date: wordDate,
        meaning,
        usageHome,
        usageWork,
        simpleSentence,
        callToAction,
        cardImage,
        active: isWordActive,
      };

      if (editingItem) {
        payload.id = editingItem.id;
        const res = await fetch("/api/daily-activities", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error('API error');
      } else {
        const res = await fetch("/api/daily-activities", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error('API error');
      }

      notifyUpdate();
      setIsWordModalOpen(false);
    } catch (err) {
      alert("Failed to save word");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Save Gita Slokha
  const handleSaveGita = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chapterVerse || !sanskrit) {
      alert("Chapter:Verse and Sanskrit are required");
      return;
    }

    setIsSubmitting(true);
    try {
      const payload: Partial<DailyActivityItem> = {
        type: "bhagavad_gita",
        chapterVerse,
        date: gitaDate,
        sanskrit,
        transliteration,
        englishMeaning,
        teluguMeaning,
        practicalLesson,
        active: isGitaActive,
      };

      if (editingItem) {
        payload.id = editingItem.id;
        const res = await fetch("/api/daily-activities", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error('API error');
      } else {
        const res = await fetch("/api/daily-activities", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error('API error');
      }

      notifyUpdate();
      setIsGitaModalOpen(false);
    } catch (err) {
      alert("Failed to save slokha");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Toggle active status
  const handleSetActive = async (item: DailyActivityItem) => {
    try {
      const res = await fetch("/api/daily-activities", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.id, type: item.type, active: true }),
      });
      if (!res.ok) throw new Error('API error');
      notifyUpdate();
    } catch (e) {
      alert("Failed to set active");
    }
  };

  // Delete item
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this activity entry?")) return;
    try {
      const res = await fetch(`/api/daily-activities?id=${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error('API error');
      notifyUpdate();
    } catch (e) {
      alert("Failed to delete entry");
    }
  };

  // Filter items
  const displayWords = words.filter((w) =>
    searchQuery
      ? (w.word && w.word.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (w.meaning && w.meaning.toLowerCase().includes(searchQuery.toLowerCase()))
      : true
  );

  const displayGita = gitaVerses.filter((g) =>
    searchQuery
      ? (g.chapterVerse && g.chapterVerse.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (g.englishMeaning && g.englishMeaning.toLowerCase().includes(searchQuery.toLowerCase()))
      : true
  );

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-warm-200 shadow-sm">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-saffron-600 mb-1 block">
            Publication Engine
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold font-heading text-warm-900">
            Daily Activities Studio
          </h1>
          <p className="text-xs sm:text-sm text-warm-500 mt-1">
            Manage daily learning activities: Word of the Day flashcards and Bhagavad Gita slokhas for children and youth.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            onClick={() => openWordModal()}
            className="bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-sm"
          >
            <Plus className="w-4 h-4" />
            Add Word of the Day
          </Button>

          <Button
            onClick={() => openGitaModal()}
            className="bg-golden-600 hover:bg-golden-700 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-sm"
          >
            <Plus className="w-4 h-4" />
            Add Gita Slokha
          </Button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-warm-200 shadow-sm">
          <span className="text-xs font-bold text-warm-500 block">Total Words Published</span>
          <span className="text-2xl font-extrabold text-amber-600 mt-1 block">{words.length}</span>
          <span className="text-[11px] text-warm-400">Vocabulary cards</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-warm-200 shadow-sm">
          <span className="text-xs font-bold text-warm-500 block">Active Word of the Day</span>
          <span className="text-lg font-bold text-warm-900 mt-1 block truncate">
            {words.find((w) => w.active)?.word || "None set"}
          </span>
          <span className="text-[11px] text-emerald-600 font-semibold">Featured on Homepage</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-warm-200 shadow-sm">
          <span className="text-xs font-bold text-warm-500 block">Total Gita Verses</span>
          <span className="text-2xl font-extrabold text-golden-600 mt-1 block">{gitaVerses.length}</span>
          <span className="text-[11px] text-warm-400">Sacred reflections</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-warm-200 shadow-sm">
          <span className="text-xs font-bold text-warm-500 block">Active Gita Slokha</span>
          <span className="text-lg font-bold text-warm-900 mt-1 block truncate">
            {gitaVerses.find((g) => g.active)?.chapterVerse || "None set"}
          </span>
          <span className="text-[11px] text-emerald-600 font-semibold">Featured on Homepage</span>
        </div>
      </div>

      {/* Tabs & Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-warm-200 shadow-sm">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab("words")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === "words"
                ? "bg-amber-600 text-white shadow-sm"
                : "text-warm-600 hover:bg-warm-100"
            }`}
          >
            <Sparkles className="w-4 h-4" />
            Words of the Day ({words.length})
          </button>
          <button
            onClick={() => setActiveTab("gita")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === "gita"
                ? "bg-golden-600 text-white shadow-sm"
                : "text-warm-600 hover:bg-warm-100"
            }`}
          >
            <BookMarked className="w-4 h-4" />
            Bhagavad Gita Slokhas ({gitaVerses.length})
          </button>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-warm-400" />
          <input
            type="text"
            placeholder="Search entries..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-warm-200 text-xs focus:outline-none focus:ring-2 focus:ring-saffron-500"
          />
        </div>
      </div>

      {/* TAB 1: WORDS OF THE DAY TABLE */}
      {activeTab === "words" && (
        <div className="bg-white rounded-3xl border border-warm-200 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-warm-100 flex items-center justify-between">
            <h3 className="font-bold text-warm-900 text-base">Word of the Day Flashcards</h3>
            <span className="text-xs text-warm-500">Showing {displayWords.length} words</span>
          </div>

          <div className="divide-y divide-warm-100">
            {displayWords.map((item) => (
              <div key={item.id} className="p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:bg-warm-50/50 transition-colors">
                <div className="flex items-start gap-4">
                  {/* Thumbnail */}
                  <div className="relative w-14 h-20 rounded-xl overflow-hidden bg-warm-100 border border-warm-200 shrink-0">
                    <Image
                      src={item.cardImage || "/images/daily/word-empathy.jpg"}
                      alt={item.word || "Word"}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-lg font-bold text-warm-900">{item.word}</h4>
                      {item.phonetic && (
                        <span className="text-xs font-mono bg-amber-50 text-amber-800 px-2 py-0.5 rounded border border-amber-200">
                          {item.phonetic}
                        </span>
                      )}
                      {item.active ? (
                        <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                          <CheckCircle className="w-3 h-3 text-emerald-600" /> Active Today
                        </span>
                      ) : (
                        <button
                          onClick={() => handleSetActive(item)}
                          className="text-[10px] font-bold text-warm-500 hover:text-emerald-700 bg-warm-100 hover:bg-emerald-50 px-2 py-0.5 rounded transition-colors"
                        >
                          Make Today&apos;s Active
                        </button>
                      )}
                    </div>

                    <p className="text-xs text-warm-600 line-clamp-1 max-w-xl mb-1">
                      <strong>Meaning:</strong> {item.meaning}
                    </p>
                    <div className="text-[11px] text-warm-400 flex items-center gap-3">
                      <span>Date: {item.date}</span>
                      {item.callToAction && <span>• Motto: “{item.callToAction}”</span>}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => openWordModal(item)}
                    className="text-xs font-bold text-warm-700 hover:text-saffron-600"
                  >
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleDelete(item.id)}
                    className="text-xs font-bold text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}

            {displayWords.length === 0 && (
              <div className="p-12 text-center text-warm-500 text-xs">
                No words match your search.
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: BHAGAVAD GITA SLOKHAS TABLE */}
      {activeTab === "gita" && (
        <div className="bg-white rounded-3xl border border-warm-200 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-warm-100 flex items-center justify-between">
            <h3 className="font-bold text-warm-900 text-base">Bhagavad Gita Slokhas</h3>
            <span className="text-xs text-warm-500">Showing {displayGita.length} verses</span>
          </div>

          <div className="divide-y divide-warm-100">
            {displayGita.map((item) => (
              <div key={item.id} className="p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:bg-warm-50/50 transition-colors">
                <div className="space-y-1.5 flex-grow">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-golden-800 bg-golden-50 px-2.5 py-0.5 rounded-md border border-golden-200">
                      {item.chapterVerse}
                    </span>
                    <span className="text-xs text-warm-400">{item.date}</span>
                    {item.active ? (
                      <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                        <CheckCircle className="w-3 h-3 text-emerald-600" /> Active Today
                      </span>
                    ) : (
                      <button
                        onClick={() => handleSetActive(item)}
                        className="text-[10px] font-bold text-warm-500 hover:text-emerald-700 bg-warm-100 hover:bg-emerald-50 px-2 py-0.5 rounded transition-colors"
                      >
                        Make Today&apos;s Active
                      </button>
                    )}
                  </div>

                  <p className="text-sm font-bold text-warm-900 whitespace-pre-line line-clamp-1 font-heading">
                    {item.sanskrit}
                  </p>

                  <p className="text-xs text-warm-600 line-clamp-1">
                    <strong>Meaning:</strong> {item.englishMeaning}
                  </p>

                  {item.practicalLesson && (
                    <p className="text-[11px] text-saffron-700 font-medium line-clamp-1">
                      <strong>Takeaway:</strong> “{item.practicalLesson}”
                    </p>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => openGitaModal(item)}
                    className="text-xs font-bold text-warm-700 hover:text-saffron-600"
                  >
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleDelete(item.id)}
                    className="text-xs font-bold text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}

            {displayGita.length === 0 && (
              <div className="p-12 text-center text-warm-500 text-xs">
                No Gita verses match your search.
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODAL: ADD / EDIT WORD */}
      {isWordModalOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsWordModalOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="word-modal-title"
            className="bg-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full my-8 border border-warm-200 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <h3 id="word-modal-title" className="text-xl font-bold font-heading text-warm-900 mb-4">
              {editingItem ? "Edit Word of the Day" : "Add New Word of the Day"}
            </h3>

            <form onSubmit={handleSaveWord} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-warm-700 block mb-1">Word</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Empathy, Resilient, Curiosity"
                    value={word}
                    onChange={(e) => setWord(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-warm-200 text-xs focus:ring-2 focus:ring-saffron-500 outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-warm-700 block mb-1">Pronunciation / Phonetic</label>
                  <input
                    type="text"
                    placeholder="e.g. em-puh-thee / ˈɛmpəθi /"
                    value={phonetic}
                    onChange={(e) => setPhonetic(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-warm-200 text-xs focus:ring-2 focus:ring-saffron-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-warm-700 block mb-1">Display Date</label>
                  <input
                    type="date"
                    value={wordDate}
                    onChange={(e) => setWordDate(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-warm-200 text-xs focus:ring-2 focus:ring-saffron-500 outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-warm-700 block mb-1">Flashcard Image Path</label>
                  <input
                    type="text"
                    value={cardImage}
                    onChange={(e) => setCardImage(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-warm-200 text-xs focus:ring-2 focus:ring-saffron-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-warm-700 block mb-1">Meaning / Definition</label>
                <textarea
                  rows={2}
                  required
                  placeholder="Clear and inspiring definition for young minds..."
                  value={meaning}
                  onChange={(e) => setMeaning(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-warm-200 text-xs focus:ring-2 focus:ring-saffron-500 outline-none"
                />
              </div>

              <div className="space-y-3 pt-2 border-t border-warm-100">
                <label className="text-xs font-bold text-warm-800 block">Day-to-Day Usage Examples</label>
                <div>
                  <label className="text-[11px] font-semibold text-warm-600 block mb-0.5">At Home / For Children</label>
                  <input
                    type="text"
                    placeholder="e.g. When my daughter was upset about school, I showed empathy..."
                    value={usageHome}
                    onChange={(e) => setUsageHome(e.target.value)}
                    className="w-full p-2 rounded-lg border border-warm-200 text-xs focus:ring-2 focus:ring-saffron-500 outline-none"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-warm-600 block mb-0.5">At School / With Others</label>
                  <input
                    type="text"
                    placeholder="e.g. Our teacher has so much empathy — she always understands..."
                    value={usageWork}
                    onChange={(e) => setUsageWork(e.target.value)}
                    className="w-full p-2 rounded-lg border border-warm-200 text-xs focus:ring-2 focus:ring-saffron-500 outline-none"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-warm-600 block mb-0.5">Simple Daily Sentence</label>
                  <input
                    type="text"
                    placeholder="e.g. A little empathy can make someone's tough day much better."
                    value={simpleSentence}
                    onChange={(e) => setSimpleSentence(e.target.value)}
                    className="w-full p-2 rounded-lg border border-warm-200 text-xs focus:ring-2 focus:ring-saffron-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-warm-700 block mb-1">Motto / Call to Action</label>
                <input
                  type="text"
                  placeholder="e.g. Practice empathy today — listen, understand, care"
                  value={callToAction}
                  onChange={(e) => setCallToAction(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-warm-200 text-xs focus:ring-2 focus:ring-saffron-500 outline-none"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="wordActive"
                  checked={isWordActive}
                  onChange={(e) => setIsWordActive(e.target.checked)}
                  className="rounded text-saffron-600 focus:ring-saffron-500"
                />
                <label htmlFor="wordActive" className="text-xs font-bold text-warm-800">
                  Set as Today&apos;s Active Word on Homepage & Hub
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-warm-100">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setIsWordModalOpen(false)}
                  className="text-xs font-bold text-warm-600"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-xl"
                >
                  {isSubmitting ? "Saving..." : editingItem ? "Update Word" : "Publish Word"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD / EDIT GITA SLOKHA */}
      {isGitaModalOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsGitaModalOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="gita-modal-title"
            className="bg-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full my-8 border border-warm-200 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <h3 id="gita-modal-title" className="text-xl font-bold font-heading text-warm-900 mb-4">
              {editingItem ? "Edit Bhagavad Gita Slokha" : "Add Bhagavad Gita Slokha"}
            </h3>

            <form onSubmit={handleSaveGita} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-warm-700 block mb-1">Chapter & Verse</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Chapter 2, Verse 47"
                    value={chapterVerse}
                    onChange={(e) => setChapterVerse(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-warm-200 text-xs focus:ring-2 focus:ring-saffron-500 outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-warm-700 block mb-1">Display Date</label>
                  <input
                    type="date"
                    value={gitaDate}
                    onChange={(e) => setGitaDate(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-warm-200 text-xs focus:ring-2 focus:ring-saffron-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-warm-700 block mb-1">Sanskrit Shloka</label>
                <textarea
                  rows={2}
                  required
                  placeholder="कर्मण्येवाधिकारस्ते मा फलेषु कदाचन..."
                  value={sanskrit}
                  onChange={(e) => setSanskrit(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-warm-200 text-xs focus:ring-2 focus:ring-saffron-500 outline-none font-serif"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-warm-700 block mb-1">Transliteration</label>
                <textarea
                  rows={2}
                  placeholder="Karmaṇy-evādhikāras te mā phaleṣhu kadāchana..."
                  value={transliteration}
                  onChange={(e) => setTransliteration(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-warm-200 text-xs focus:ring-2 focus:ring-saffron-500 outline-none italic"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-warm-700 block mb-1">English Translation</label>
                <textarea
                  rows={2}
                  required
                  placeholder="Clear and simple English meaning..."
                  value={englishMeaning}
                  onChange={(e) => setEnglishMeaning(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-warm-200 text-xs focus:ring-2 focus:ring-saffron-500 outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-warm-700 block mb-1">🌸 భావము (Telugu Meaning)</label>
                <textarea
                  rows={2}
                  placeholder="కర్తవ్య నిర్వహణలోనే నీకు అధికారం కలదు..."
                  value={teluguMeaning}
                  onChange={(e) => setTeluguMeaning(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-warm-200 text-xs focus:ring-2 focus:ring-saffron-500 outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-warm-700 block mb-1">Moral Lesson for Students</label>
                <textarea
                  rows={2}
                  placeholder="Practical life application for children and students..."
                  value={practicalLesson}
                  onChange={(e) => setPracticalLesson(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-warm-200 text-xs focus:ring-2 focus:ring-saffron-500 outline-none"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="gitaActive"
                  checked={isGitaActive}
                  onChange={(e) => setIsGitaActive(e.target.checked)}
                  className="rounded text-golden-600 focus:ring-golden-500"
                />
                <label htmlFor="gitaActive" className="text-xs font-bold text-warm-800">
                  Set as Today&apos;s Active Verse on Homepage & Hub
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-warm-100">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setIsGitaModalOpen(false)}
                  className="text-xs font-bold text-warm-600"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-golden-600 hover:bg-golden-700 text-white text-xs font-bold rounded-xl"
                >
                  {isSubmitting ? "Saving..." : editingItem ? "Update Slokha" : "Publish Slokha"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
