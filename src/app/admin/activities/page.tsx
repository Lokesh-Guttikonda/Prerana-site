"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Sparkles,
  PlusCircle,
  Upload,
  Trash2,
  Calendar,
  MapPin,
  Users,
  CheckCircle2,
  X,
  Edit,
  Eye,
} from "lucide-react";
import { ACTIVITIES, Activity } from "@/data";

const STORAGE_KEY = "prerana_admin_activities";

export default function AdminActivitiesPage() {
  const [activitiesList, setActivitiesList] = useState<Activity[]>(ACTIVITIES);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAct, setEditingAct] = useState<Activity | null>(null);
  const [successToast, setSuccessToast] = useState(false);

  // Load from localStorage on mount
  // Load from server and localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setActivitiesList(JSON.parse(stored));
      }
    } catch (e) {}

    fetch("/api/activities")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.activities)) {
          setActivitiesList(data.activities);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(data.activities));
        }
      })
      .catch(() => {});
  }, []);

  const updateList = (newList: Activity[], actionPayload?: { type: "create" | "update" | "delete"; data?: any; id?: string }) => {
    setActivitiesList(newList);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newList));
      if (typeof window !== "undefined") {
        window.dispatchEvent(new Event("prerana_activities_updated"));
      }
    } catch (e) {}

    if (actionPayload) {
      if (actionPayload.type === "create") {
        fetch("/api/activities", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(actionPayload.data),
        }).catch(() => {});
      } else if (actionPayload.type === "update") {
        fetch("/api/activities", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(actionPayload.data),
        }).catch(() => {});
      } else if (actionPayload.type === "delete") {
        fetch(`/api/activities?id=${actionPayload.id}`, {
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
  const [category, setCategory] = useState<Activity["category"]>("Workshops");
  const [date, setDate] = useState("November 2026");
  const [location, setLocation] = useState("Khammam District, Telangana");
  const [description, setDescription] = useState("");
  const [attendeesCount, setAttendeesCount] = useState(250);
  const [status, setStatus] = useState<Activity["status"]>("Upcoming");
  const [image, setImage] = useState("/images/act-clay-workshop-formal.jpg");
  const [highlightsText, setHighlightsText] = useState("Community participation, Hands-on learning session");
  const [isUploading, setIsUploading] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (data.success && data.url) {
        setImage(data.url);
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
    setEditingAct(null);
    setTitle("");
    setCategory("Workshops");
    setDate("November 2026");
    setLocation("Khammam District, Telangana");
    setDescription("");
    setAttendeesCount(250);
    setStatus("Upcoming");
    setImage("/images/act-clay-workshop-formal.jpg");
    setHighlightsText("Community participation, Hands-on learning session");
    setIsModalOpen(true);
  };

  const openEditModal = (act: Activity) => {
    setEditingAct(act);
    setTitle(act.title);
    setCategory(act.category);
    setDate(act.date);
    setLocation(act.location);
    setDescription(act.description);
    setAttendeesCount(act.attendeesCount);
    setStatus(act.status);
    setImage(act.image);
    setHighlightsText(act.highlights ? act.highlights.join(", ") : "");
    setIsModalOpen(true);
  };

  const handleSaveActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !location) return;

    const parsedHighlights = highlightsText
      .split(",")
      .map((h) => h.trim())
      .filter(Boolean);

    if (editingAct) {
      const updatedAct = {
        ...editingAct,
        title,
        category,
        date,
        location,
        description,
        attendeesCount: Number(attendeesCount),
        status,
        image,
        highlights: parsedHighlights.length > 0 ? parsedHighlights : editingAct.highlights,
      };
      const updated = activitiesList.map((a) => (a.id === editingAct.id ? updatedAct : a));
      updateList(updated, { type: "update", data: updatedAct });
    } else {
      const newAct: Activity = {
        id: `act-${Date.now()}`,
        slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        title,
        category,
        date,
        location,
        image,
        description,
        attendeesCount: Number(attendeesCount),
        status,
        highlights: parsedHighlights.length > 0 ? parsedHighlights : ["Community participation", "Hands-on learning session"],
      };
      updateList([newAct, ...activitiesList], { type: "create", data: newAct });
    }

    setIsModalOpen(false);
    setSuccessToast(true);
    setTimeout(() => setSuccessToast(false), 3500);
  };

  const handleDeleteActivity = (id: string) => {
    if (confirm("Are you sure you want to remove this activity?")) {
      updateList(activitiesList.filter((a) => a.id !== id), { type: "delete", id });
    }
  };

  return (
    <div className="space-y-8">
      
      {/* Toast */}
      {successToast && (
        <div className="fixed top-6 right-6 z-50 bg-emerald-600 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-2 font-bold text-sm animate-bounce">
          <CheckCircle2 className="w-5 h-5" />
          <span>Activity Saved Successfully!</span>
        </div>
      )}

      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-saffron-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-saffron-600">
            Community & Field Initiatives
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold font-heading text-warm-900 mt-1">
            Activities & Workshops Manager
          </h1>
          <p className="text-xs sm:text-sm text-warm-500">
            Manage Rural Reading Rooms launches, school workshops, and student festivals.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="py-3 px-6 rounded-2xl bg-gradient-to-r from-saffron-500 to-golden-500 hover:from-saffron-600 hover:to-golden-600 text-white font-bold text-xs sm:text-sm shadow-warm flex items-center gap-2 transition-all active:scale-95 cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Add New Activity</span>
        </button>
      </div>

      {/* Activities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {activitiesList.map((act) => (
          <div
            key={act.id}
            className="bg-white rounded-3xl p-5 border border-saffron-100 shadow-sm hover:shadow-lg transition-all flex flex-col group relative"
          >
            <div className="relative aspect-video rounded-2xl overflow-hidden mb-4 bg-amber-50 border border-saffron-100">
              <Image src={act.image} alt={act.title} fill className="object-cover" />
              <div className="absolute top-3 left-3 bg-saffron-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                {act.category}
              </div>
              <div className="absolute top-3 right-3 bg-white/95 text-warm-800 text-[11px] font-bold px-2.5 py-1 rounded-full shadow">
                {act.status}
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs text-warm-500 mb-2">
              <span className="flex items-center gap-1 font-medium">
                <Calendar className="w-3.5 h-3.5 text-saffron-600" /> {act.date}
              </span>
              <span className="flex items-center gap-1 font-medium">
                <MapPin className="w-3.5 h-3.5 text-saffron-600" /> {(act.location || "").split(",")[0]}
              </span>
            </div>

            <h3 className="font-bold text-base text-warm-900 line-clamp-1 mb-2">{act.title}</h3>
            <p className="text-xs text-warm-600 line-clamp-2 leading-relaxed mb-4 flex-grow">
              {act.description}
            </p>

            <div className="pt-3 border-t border-warm-100 flex items-center justify-between text-xs">
              <span className="font-bold text-saffron-700">{(act.attendeesCount || 0)}+ Participants</span>
              
              <div className="flex items-center gap-1.5">
                <Link
                  href={`/activities/${act.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 text-warm-600 hover:bg-warm-100 rounded-lg transition-colors"
                  title="View Activity Details"
                >
                  <Eye className="w-4 h-4" />
                </Link>

                <button
                  onClick={() => openEditModal(act)}
                  className="p-1.5 text-saffron-600 hover:bg-saffron-50 rounded-lg transition-colors cursor-pointer"
                  title="Edit Activity"
                >
                  <Edit className="w-4 h-4" />
                </button>

                <button
                  onClick={() => handleDeleteActivity(act.id)}
                  className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                  title="Delete Activity"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Activity Modal */}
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
            aria-labelledby="act-modal-title"
            className="bg-white rounded-3xl p-6 sm:p-8 max-w-xl w-full border-2 border-saffron-300 shadow-2xl relative my-8"
          >
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-warm-400 hover:text-warm-800 hover:bg-warm-100 cursor-pointer"
              aria-label="Close activity dialog"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-saffron-100 text-saffron-700 flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h2 id="act-modal-title" className="text-xl font-bold font-heading text-warm-900">
                  {editingAct ? "Edit Event / Workshop" : "Create New Foundation Event"}
                </h2>
                <span className="text-xs text-warm-500">
                  {editingAct ? `Updating ${editingAct.title}` : "Record workshops, competitions, and library setups"}
                </span>
              </div>
            </div>

            <form onSubmit={handleSaveActivity} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Activity Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Mobile Science Lab & Telescope Workshop"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
                  >
                    <option value="Handwriting">Prerana Handwriting</option>
                    <option value="Women Empowerment">Women Empowerment</option>
                    <option value="Workshops">Workshops</option>
                    <option value="Rural Reading Rooms">Rural Reading Rooms</option>
                    <option value="Eco & Nature">Eco & Nature</option>
                    <option value="Competitions">Competitions</option>
                    <option value="Creative Arts">Creative Arts</option>
                    <option value="Community & Culture">Community & Culture</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
                  >
                    <option value="Upcoming">Upcoming</option>
                    <option value="Ongoing">Ongoing</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Date / Month</label>
                  <input
                    type="text"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Estimated Attendees</label>
                  <input
                    type="number"
                    value={attendeesCount}
                    onChange={(e) => setAttendeesCount(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Location / Venue *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Zilla Parishad High School, Khammam"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Event Photo</label>
                <div className="space-y-1.5">
                  <select
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-warm-200 text-xs focus:outline-none focus:ring-2 focus:ring-saffron-400"
                  >
                    <option value="/images/program-handwriting.jpg">Prerana Handwriting Program</option>
                    <option value="/images/women-empowerment.jpg">Women Empowerment Circle</option>
                    <option value="/images/act-clay-workshop-formal.jpg">Eco Vinayaka Workshop (Formal)</option>
                    <option value="/images/act-reading-room-formal.jpg">Rural Reading Rooms (Formal)</option>
                    <option value="/images/act-story-contest-formal.jpg">Young Storytellers & Art (Formal)</option>
                    <option value="/images/act-akshara-abhyas.jpg">Akshara Abhyas Literacy Classroom</option>
                    <option value="/images/hero-students-wonder.jpg">Reading & STEM Wonder Session</option>
                    <option value="/images/act-gita-outdoors.jpg">Outdoor Gita & Values Circle</option>
                    {(image.startsWith("/uploads/") || image.startsWith("/api/uploads/")) && (
                      <option value={image}>Uploaded: {image.split("/").pop()}</option>
                    )}
                  </select>
                  <label className="inline-flex items-center gap-1.5 text-[11px] font-bold text-saffron-600 hover:text-saffron-700 cursor-pointer">
                    <span>📁 Upload Custom Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleFileUpload}
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Event Highlights (Comma-separated)</label>
                <input
                  type="text"
                  placeholder="e.g. 500+ Participants, Hands-on Clay Modeling, Certificates Awarded"
                  value={highlightsText}
                  onChange={(e) => setHighlightsText(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Event Summary</label>
                <textarea
                  rows={3}
                  placeholder="Describe the activities, student engagement, and outcomes..."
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
                  {editingAct ? "Save Changes" : "Save Activity"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
