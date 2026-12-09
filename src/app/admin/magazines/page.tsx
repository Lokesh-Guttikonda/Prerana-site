"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BookOpen,
  PlusCircle,
  Upload,
  Trash2,
  Edit,
  Eye,
  CheckCircle2,
  Sparkles,
  Calendar,
  Layers,
  X,
  ExternalLink,
} from "lucide-react";
import { MAGAZINES, Magazine } from "@/data";
import { Button } from "@/components/ui/Button";

const STORAGE_KEY = "prerana_admin_magazines";

export default function AdminMagazinesPage() {
  const [magazinesList, setMagazinesList] = useState<Magazine[]>(MAGAZINES);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMag, setEditingMag] = useState<Magazine | null>(null);
  const [successToast, setSuccessToast] = useState(false);

  // Load from server and localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setMagazinesList(JSON.parse(stored));
      }
    } catch (e) {}

    // Fetch from server API
    fetch("/api/magazines")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.magazines)) {
          setMagazinesList(data.magazines);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(data.magazines));
        }
      })
      .catch(() => {});
  }, []);

  // Sync to localStorage and Server DB
  const updateList = (newList: Magazine[], actionPayload?: { type: "create" | "update" | "delete"; data?: any; id?: string }) => {
    setMagazinesList(newList);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newList));
      if (typeof window !== "undefined") {
        window.dispatchEvent(new Event("prerana_magazines_updated"));
      }
    } catch (e) {}

    if (actionPayload) {
      if (actionPayload.type === "create") {
        fetch("/api/magazines", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(actionPayload.data),
        }).catch(() => {});
      } else if (actionPayload.type === "update") {
        fetch("/api/magazines", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(actionPayload.data),
        }).catch(() => {});
      } else if (actionPayload.type === "delete") {
        fetch(`/api/magazines?id=${actionPayload.id}`, {
          method: "DELETE",
        }).catch(() => {});
      }
    }
  };

  useEffect(() => {
    if (!isModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsModalOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen]);

  // Form State
  const [title, setTitle] = useState("");
  const [issueNumber, setIssueNumber] = useState(magazinesList.length + 1);
  const [monthYear, setMonthYear] = useState("October 2026");
  const [theme, setTheme] = useState("");
  const [description, setDescription] = useState("");
  const [pagesCount, setPagesCount] = useState(24);
  const [coverPreview, setCoverPreview] = useState<string>("/images/mag-cover-issue8.jpg");
  const [pdfUrl, setPdfUrl] = useState<string>("/files/prerana-magazine-issue-8.pdf");
  const [highlightsText, setHighlightsText] = useState<string>("Special Children's Edition, Curated Stories & Science Puzzles");
  const [segment, setSegment] = useState<"toddlers" | "juniors" | "genz" | "special" | "all">("toddlers");
  const [ageGroup, setAgeGroup] = useState<string>("4 to 7 Years (Toddlers)");
  const [isSpecialEdition, setIsSpecialEdition] = useState<boolean>(false);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, field: "cover" | "pdf") => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (data.success && data.url) {
        if (field === "cover") setCoverPreview(data.url);
        if (field === "pdf") setPdfUrl(data.url);
      } else {
        alert(data.error || "Upload failed");
      }
    } catch (err) {
      alert("Error uploading file to server");
    } finally {
      setIsUploading(false);
    }
  };

  const openCreateModal = () => {
    setEditingMag(null);
    const maxIssue = magazinesList.reduce((max, m) => Math.max(max, m.issueNumber || 0), 0);
    setIssueNumber(maxIssue + 1);
    setMonthYear("November 2026");
    setTitle("");
    setTheme("");
    setDescription("");
    setPagesCount(28);
    setCoverPreview("/images/mag-cover-issue9.jpg");
    setPdfUrl("/files/prerana-magazine-issue-9.pdf");
    setHighlightsText("Special Children's Edition, Curated Stories & Science Puzzles");
    setSegment("toddlers");
    setAgeGroup("4 to 7 Years (Toddlers)");
    setIsSpecialEdition(false);
    setIsModalOpen(true);
  };

  const openEditModal = (mag: Magazine) => {
    setEditingMag(mag);
    setIssueNumber(mag.issueNumber);
    setMonthYear(mag.monthYear);
    setTitle(mag.title);
    setTheme(mag.theme);
    setDescription(mag.description);
    setPagesCount(mag.pagesCount);
    setCoverPreview(mag.coverImage);
    setPdfUrl(mag.pdfUrl || "/files/prerana-magazine-issue-8.pdf");
    setHighlightsText(mag.highlights ? mag.highlights.join(", ") : "");
    setSegment(mag.segment || "juniors");
    setAgeGroup(mag.ageGroup || "8 to 15 Years (Juniors)");
    setIsSpecialEdition(mag.isSpecialEdition || false);
    setIsModalOpen(true);
  };

  const handleSaveMagazine = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !theme) return;

    const parsedHighlights = highlightsText
      .split(",")
      .map((h) => h.trim())
      .filter(Boolean);

    if (editingMag) {
      // Update existing
      const updatedMag: Magazine = {
        ...editingMag,
        issueNumber: Number(issueNumber),
        monthYear,
        title,
        theme,
        description,
        pagesCount: Number(pagesCount),
        coverImage: coverPreview,
        pdfUrl: pdfUrl || editingMag.pdfUrl,
        highlights: parsedHighlights.length > 0 ? parsedHighlights : editingMag.highlights,
        segment,
        ageGroup,
        isSpecialEdition,
      };
      const updated = magazinesList.map((m) => (m.id === editingMag.id ? updatedMag : m));
      updateList(updated, { type: "update", data: updatedMag });
    } else {
      // Create new
      const newMag: Magazine = {
        id: `mag-${Date.now()}`,
        slug: `issue-${issueNumber}-${monthYear.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
        issueNumber: Number(issueNumber),
        monthYear,
        title,
        theme,
        coverImage: coverPreview,
        description,
        pagesCount: Number(pagesCount),
        pdfUrl: pdfUrl || "/files/prerana-magazine-issue-8.pdf",
        highlights: parsedHighlights.length > 0 ? parsedHighlights : ["Special Children's Edition", "Curated Stories & Science Puzzles"],
        downloadCount: 0,
        segment,
        ageGroup,
        isSpecialEdition,
      };
      updateList([newMag, ...magazinesList], { type: "create", data: newMag });
    }

    setIsModalOpen(false);
    setSuccessToast(true);
    setTimeout(() => setSuccessToast(false), 3500);
  };

  const handleDeleteMagazine = (id: string) => {
    if (confirm("Are you sure you want to remove this magazine edition?")) {
      updateList(magazinesList.filter((m) => m.id !== id), { type: "delete", id });
    }
  };

  return (
    <div className="space-y-8">
      
      {/* Toast */}
      {successToast && (
        <div className="fixed top-6 right-6 z-50 bg-emerald-600 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-2 font-bold text-sm animate-bounce">
          <CheckCircle2 className="w-5 h-5" />
          <span>Magazine Issue Saved Successfully!</span>
        </div>
      )}

      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-saffron-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-saffron-600">
            Publishing Management
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold font-heading text-warm-900 mt-1">
            Magazines Manager
          </h1>
          <p className="text-xs sm:text-sm text-warm-500">
            Create, upload, edit, and organize monthly digital magazine issues.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="py-3 px-6 rounded-2xl bg-gradient-to-r from-saffron-500 to-golden-500 hover:from-saffron-600 hover:to-golden-600 text-white font-bold text-xs sm:text-sm shadow-warm flex items-center gap-2 transition-all active:scale-95 cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Upload New Magazine Issue</span>
        </button>
      </div>

      {/* Magazine Table / Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {magazinesList.map((mag) => (
          <div
            key={mag.id}
            className="bg-white rounded-3xl p-5 border border-saffron-100 shadow-sm hover:shadow-lg transition-all flex flex-col group relative"
          >
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-4 bg-amber-50 border border-saffron-100">
              <Image src={mag.coverImage} alt={mag.title} fill className="object-cover" />
              <div className="absolute top-3 left-3 bg-white/95 px-3 py-1 rounded-full text-xs font-bold text-saffron-800 shadow">
                Issue #{mag.issueNumber} • {mag.monthYear}
              </div>
            </div>

            <span className="text-xs font-bold uppercase text-golden-600 tracking-wider mb-1">
              {mag.theme}
            </span>
            <h3 className="font-bold text-lg text-warm-900 line-clamp-1 mb-2">
              {mag.title}
            </h3>
            <p className="text-xs text-warm-600 line-clamp-2 mb-4 leading-relaxed flex-grow">
              {mag.description}
            </p>

            <div className="pt-3 border-t border-warm-100 flex items-center justify-between text-xs">
              <span className="font-medium text-warm-500">{mag.pagesCount} Pages • {mag.downloadCount}+ Reads</span>
              
              <div className="flex items-center gap-1.5">
                <Link
                  href={`/magazines/${mag.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-warm-600 hover:bg-warm-100 rounded-xl transition-colors"
                  title="Preview in Reader"
                >
                  <Eye className="w-4 h-4" />
                </Link>

                <button
                  onClick={() => openEditModal(mag)}
                  className="p-2 text-saffron-600 hover:bg-saffron-50 rounded-xl transition-colors cursor-pointer"
                  title="Edit Issue"
                >
                  <Edit className="w-4 h-4" />
                </button>

                <button
                  onClick={() => handleDeleteMagazine(mag.id)}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-xl transition-colors cursor-pointer"
                  title="Delete Issue"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Upload/Edit Magazine Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-warm-950/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsModalOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="mag-modal-title"
            className="bg-white rounded-3xl p-6 sm:p-8 max-w-xl w-full border-2 border-saffron-300 shadow-2xl relative my-8"
          >
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-warm-400 hover:text-warm-800 hover:bg-warm-100 cursor-pointer"
              aria-label="Close magazine dialog"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-saffron-100 text-saffron-600 flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h2 id="mag-modal-title" className="text-xl font-bold font-heading text-warm-900">
                  {editingMag ? "Edit Magazine Issue" : "Upload Magazine Issue"}
                </h2>
                <span className="text-xs text-warm-500">
                  {editingMag ? `Updating Issue #${editingMag.issueNumber}` : "Publish a new monthly edition"}
                </span>
              </div>
            </div>

            <form onSubmit={handleSaveMagazine} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Issue Number *</label>
                  <input
                    type="number"
                    required
                    value={issueNumber}
                    onChange={(e) => setIssueNumber(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Month & Year *</label>
                  <input
                    type="text"
                    required
                    value={monthYear}
                    onChange={(e) => setMonthYear(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Target Segment *</label>
                  <select
                    value={segment}
                    onChange={(e) => {
                      const val = e.target.value as any;
                      setSegment(val);
                      if (val === "toddlers") setAgeGroup("4 to 7 Years (Toddlers)");
                      else if (val === "juniors") setAgeGroup("8 to 15 Years (Juniors)");
                      else if (val === "genz") setAgeGroup("16+ Years (GenZ)");
                      else if (val === "special") setAgeGroup("All Ages (Special Edition)");
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400 bg-white"
                  >
                    <option value="toddlers">Prerana Toddlers (Ages 4-7)</option>
                    <option value="juniors">Prerana Juniors (Ages 8-15)</option>
                    <option value="genz">Prerana GenZ (Ages 16+)</option>
                    <option value="special">Special Edition (All Ages)</option>
                  </select>
                </div>
                <div className="flex items-center pt-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isSpecialEdition}
                      onChange={(e) => setIsSpecialEdition(e.target.checked)}
                      className="rounded text-saffron-600 focus:ring-saffron-500"
                    />
                    <span className="text-xs font-bold text-warm-800">Special Edition Release</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Magazine Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Teachers Day & Science Wonders Special"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Theme / Focus *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Respect for Educators & Nature Discoveries"
                  value={theme}
                  onChange={(e) => setTheme(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Pages Count</label>
                  <input
                    type="number"
                    value={pagesCount}
                    onChange={(e) => setPagesCount(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Cover Image / Asset</label>
                  <div className="space-y-1.5">
                    <select
                      value={coverPreview}
                      onChange={(e) => setCoverPreview(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-warm-200 text-xs focus:outline-none focus:ring-2 focus:ring-saffron-400"
                    >
                      <option value="/images/mag-cover-issue8.jpg">Issue #8 Cover</option>
                      <option value="/images/mag-cover-issue7.jpg">Issue #7 Cover</option>
                      <option value="/images/mag-cover-issue6.jpg">Issue #6 Cover</option>
                      <option value="/images/mag-cover-issue5.jpg">Issue #5 Cover</option>
                      {(coverPreview.startsWith("/uploads/") || coverPreview.startsWith("/api/uploads/")) && (
                        <option value={coverPreview}>Uploaded: {coverPreview.split("/").pop()}</option>
                      )}
                    </select>
                    <label className="inline-flex items-center gap-1.5 text-[11px] font-bold text-saffron-600 hover:text-saffron-700 cursor-pointer">
                      <span>📁 Upload Custom Cover</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleFileUpload(e, "cover")}
                      />
                    </label>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Magazine PDF File URL</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    placeholder="/files/prerana-magazine-issue-8.pdf"
                    value={pdfUrl}
                    onChange={(e) => setPdfUrl(e.target.value)}
                    className="flex-1 px-3.5 py-2.5 rounded-xl border border-warm-200 text-xs focus:outline-none focus:ring-2 focus:ring-saffron-400 font-mono"
                  />
                  <label className="py-2.5 px-3 rounded-xl bg-warm-100 hover:bg-warm-200 text-warm-800 text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload PDF</span>
                    <input
                      type="file"
                      accept=".pdf,application/pdf"
                      className="hidden"
                      onChange={(e) => handleFileUpload(e, "pdf")}
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Highlights (Comma-separated)</label>
                <input
                  type="text"
                  placeholder="e.g. Science Puzzles, Young Poets Corner, Clay Craft"
                  value={highlightsText}
                  onChange={(e) => setHighlightsText(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Description / Summary</label>
                <textarea
                  rows={3}
                  placeholder="Write a welcoming synopsis for children and parents..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400 resize-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-warm-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="py-2.5 px-4 rounded-xl text-warm-600 hover:bg-warm-100 text-xs font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="py-2.5 px-6 rounded-xl bg-gradient-to-r from-saffron-500 to-golden-500 hover:from-saffron-600 hover:to-golden-600 text-white font-bold text-xs shadow-warm cursor-pointer"
                >
                  {editingMag ? "Save Changes" : "Publish Magazine Issue"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
