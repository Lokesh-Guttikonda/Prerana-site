"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Sparkles, Send, Star, X, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { saveLead } from "@/lib/leads";

const CREATOR_ENTRIES = [
  {
    title: "My Village Peepal Tree & The Singing Birds",
    author: "Sahasra (Class 6)",
    school: "Zilla Parishad High School, Khammam",
    type: "Short Story",
    snippet: "Under the shade of the old peepal tree, grandfather taught us that every seed we protect becomes a home for a hundred birds...",
    image: "/images/book-folk-tales.jpg",
    issue: "Published in Issue #8",
  },
  {
    title: "The Flying Solar Rickshaw",
    author: "Mohit Karthikeya (Class 5)",
    school: "Govt. Primary School, Nelakondapalli",
    type: "Science Art & Comic",
    snippet: "What if rickshaws ran on solar rays and cleaned the city air while taking us to school? Here is my futuristic vehicle design!",
    image: "/images/book-stem-wonders.jpg",
    issue: "Published in Issue #7",
  },
  {
    title: "Raindrops on My Clay Ganesha",
    author: "Dhathri Srivalli (Class 4)",
    school: "Mandal Parishad School, Madhira",
    type: "Poem & Art",
    snippet: "Gentle raindrops kiss the clay, Bappa smiles and seems to say, Protect the lakes, protect the trees, And dance like peacocks in the breeze.",
    image: "/images/act-clay-ganesha.jpg",
    issue: "Published in Issue #8",
  },
];

export function YoungCreatorsSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submittedToast, setSubmittedToast] = useState(false);
  const toastTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Form State
  const [childName, setChildName] = useState("");
  const [ageOrClass, setAgeOrClass] = useState("");
  const [schoolName, setSchoolName] = useState("");
  const [workType, setWorkType] = useState("Short Story");
  const [title, setTitle] = useState("");
  const [textContent, setTextContent] = useState("");
  const [contactInfo, setContactInfo] = useState("");

  // Handle escape key and body scroll lock for modal
  useEffect(() => {
    if (!isModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isModalOpen]);

  // Clean up toast timer on unmount
  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!childName || !contactInfo || !title) return;

    saveLead({
      type: "creator",
      name: childName,
      email: contactInfo.includes("@") ? contactInfo : "",
      phone: !contactInfo.includes("@") ? contactInfo : "",
      schoolName: schoolName || "Not Specified",
      subject: `Student Creation: "${title}" (${workType})`,
      message: `Title: ${title}\nType: ${workType}\nChild: ${childName} (${ageOrClass})\nSchool: ${schoolName}\n\nContent:\n${textContent}`,
      meta: {
        ageOrClass,
        submissionType: workType,
        city: "Telangana",
      },
    });

    setIsModalOpen(false);
    setSubmittedToast(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setSubmittedToast(false), 4000);

    // Reset
    setChildName("");
    setTitle("");
    setTextContent("");
    setContactInfo("");
  };

  return (
    <section id="creators" className="py-20 md:py-28 bg-gradient-to-b from-amber-50/50 via-cream-50 to-white relative overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Toast */}
        {submittedToast && (
          <div className="fixed top-6 right-6 z-50 bg-emerald-600 text-white px-6 py-3.5 rounded-2xl shadow-2xl flex items-center gap-2.5 font-bold text-sm animate-bounce">
            <CheckCircle2 className="w-5 h-5 text-white" />
            <span>🎉 Thank you! Your creation has been submitted to the editorial team.</span>
          </div>
        )}

        <SectionHeading
          badge="Young Voices Corner"
          title="Student Creators & Wall of Fame"
          subtitle="Every month, we publish original stories, poems, and artwork submitted by talented young learners across schools."
        />

        {/* Entries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {CREATOR_ENTRIES.map((entry, idx) => (
            <motion.div
              key={entry.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl overflow-hidden border border-saffron-200/80 shadow-sm hover:shadow-xl transition-all flex flex-col group"
            >
              <div className="relative aspect-video w-full bg-amber-100 overflow-hidden">
                <Image
                  src={entry.image}
                  alt={entry.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                <div className="absolute top-3 left-3 bg-white/95 px-3 py-1 rounded-full text-xs font-bold text-saffron-800 shadow">
                  {entry.type}
                </div>
                <div className="absolute top-3 right-3 bg-golden-500 text-golden-950 text-[10px] font-bold px-2.5 py-1 rounded-full shadow flex items-center gap-1">
                  <Star className="w-3 h-3 fill-golden-950" />
                  {entry.issue}
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-lg font-bold font-heading text-warm-900 mb-2 group-hover:text-saffron-600 transition-colors line-clamp-1">
                  &ldquo;{entry.title}&rdquo;
                </h3>

                <p className="text-xs text-warm-700 italic bg-amber-50/60 p-3 rounded-xl border border-saffron-200/60 mb-4 leading-relaxed line-clamp-3 font-medium">
                  &ldquo;{entry.snippet}&rdquo;
                </p>

                <div className="pt-3 border-t border-warm-100 flex items-center justify-between text-xs mt-auto">
                  <div>
                    <strong className="text-warm-900 block font-bold">{entry.author}</strong>
                    <span className="text-xs text-warm-600 block truncate max-w-[200px] font-medium">{entry.school}</span>
                  </div>
                  <span className="text-xl">🎨</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Submit Work Callout Box */}
        <div className="bg-gradient-to-r from-saffron-600 via-saffron-500 to-golden-500 rounded-3xl p-6 sm:p-10 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              Calling All Young Creators
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold font-heading">
              Want to see your child&apos;s artwork or story in Prerana Magazine?
            </h3>
            <p className="text-white/90 text-sm max-w-xl">
              Parents and teachers can submit children&apos;s drawings, poems, riddles, and short stories for our upcoming monthly edition.
            </p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="shrink-0 py-3.5 px-8 rounded-2xl bg-white text-saffron-800 hover:bg-amber-50 font-bold text-sm shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
          >
            <Send className="w-4 h-4 text-saffron-600" />
            <span>Submit Child&apos;s Creation</span>
          </button>
        </div>

      </div>

      {/* Interactive Submission Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div
            className="fixed inset-0 z-50 bg-warm-950/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsModalOpen(false);
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="creator-modal-title"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-3xl p-6 sm:p-8 max-w-xl w-full border-2 border-saffron-300 shadow-2xl relative my-8"
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-5 right-5 p-2 rounded-full text-warm-400 hover:text-warm-800 hover:bg-warm-100 cursor-pointer"
                aria-label="Close submission dialog"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-saffron-100 text-saffron-700 flex items-center justify-center text-2xl">
                  🎨
                </div>
                <div>
                  <h3 id="creator-modal-title" className="text-xl font-bold font-heading text-warm-900">
                    Young Creators Corner Submission
                  </h3>
                  <p className="text-xs text-warm-500">
                    Submit your child&apos;s poem, story, or artwork to Editor G. Nareshkumar
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="creator-child-name" className="block text-xs font-bold text-warm-700 uppercase mb-1">
                      Child&apos;s Name *
                    </label>
                    <input
                      id="creator-child-name"
                      type="text"
                      required
                      placeholder="e.g. Sahasra Reddy"
                      value={childName}
                      onChange={(e) => setChildName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
                    />
                  </div>

                  <div>
                    <label htmlFor="creator-age-class" className="block text-xs font-bold text-warm-700 uppercase mb-1">
                      Age / Class *
                    </label>
                    <input
                      id="creator-age-class"
                      type="text"
                      required
                      placeholder="e.g. Class 5 (10 Years)"
                      value={ageOrClass}
                      onChange={(e) => setAgeOrClass(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="creator-school" className="block text-xs font-bold text-warm-700 uppercase mb-1">
                      School & Town
                    </label>
                    <input
                      id="creator-school"
                      type="text"
                      placeholder="e.g. ZPHS Khammam"
                      value={schoolName}
                      onChange={(e) => setSchoolName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
                    />
                  </div>

                  <div>
                    <label htmlFor="creator-category" className="block text-xs font-bold text-warm-700 uppercase mb-1">
                      Category
                    </label>
                    <select
                      id="creator-category"
                      value={workType}
                      onChange={(e) => setWorkType(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
                    >
                      <option value="Short Story">Short Story</option>
                      <option value="Poem">Poem</option>
                      <option value="Drawing & Art">Drawing & Artwork</option>
                      <option value="Science Invention">Science Comic / Idea</option>
                      <option value="Moral Riddle">Riddle / Puzzle</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="creator-title" className="block text-xs font-bold text-warm-700 uppercase mb-1">
                    Title of Creation *
                  </label>
                  <input
                    id="creator-title"
                    type="text"
                    required
                    placeholder="e.g. The Tree That Spoke with Birds"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
                  />
                </div>

                <div>
                  <label htmlFor="creator-content" className="block text-xs font-bold text-warm-700 uppercase mb-1">
                    Story / Poem Text or Art Description
                  </label>
                  <textarea
                    id="creator-content"
                    rows={4}
                    placeholder="Paste the poem, story, or describe the drawing in detail..."
                    value={textContent}
                    onChange={(e) => setTextContent(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400 resize-none"
                  />
                </div>

                <div>
                  <label htmlFor="creator-contact" className="block text-xs font-bold text-warm-700 uppercase mb-1">
                    Parent / Teacher Phone or Email *
                  </label>
                  <input
                    id="creator-contact"
                    type="text"
                    required
                    placeholder="e.g. +91 9640888258 or parent@gmail.com"
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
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
                    className="py-2.5 px-6 rounded-xl bg-gradient-to-r from-saffron-500 to-golden-500 hover:from-saffron-600 hover:to-golden-600 text-white font-bold text-xs shadow-warm flex items-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit for Magazine Review</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
