"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Send, Star, X, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { saveLead } from "@/lib/leads";

const CREATOR_ENTRIES = [
  {
    title: "My Village Peepal Tree & The Singing Birds",
    author: "Sahasra (Class 6)",
    school: "Zilla Parishad High School, Khammam",
    type: "Short Story",
    snippet:
      "Under the shade of the old peepal tree, grandfather taught us that every seed we protect becomes a home for a hundred birds...",
    image: "/images/act-reading-room-formal.jpg",
    issue: "Issue #8",
  },
  {
    title: "The Flying Solar Rickshaw",
    author: "Mohit Karthikeya (Class 5)",
    school: "Govt. Primary School, Nelakondapalli",
    type: "Science Art & Comic",
    snippet:
      "What if rickshaws ran on solar rays and cleaned the city air while taking us to school? Here is my futuristic design!",
    image: "/images/act-story-contest-formal.jpg",
    issue: "Issue #7",
  },
  {
    title: "Raindrops on My Clay Ganesha",
    author: "Dhathri Srivalli (Class 4)",
    school: "Mandal Parishad School, Madhira",
    type: "Poem & Art",
    snippet:
      "Gentle raindrops kiss the clay, Bappa smiles and seems to say: Protect the lakes, protect the trees, And dance like peacocks in the breeze.",
    image: "/images/act-clay-workshop-formal.jpg",
    issue: "Issue #8",
  },
];

export function YoungCreatorsSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submittedToast, setSubmittedToast] = useState(false);
  const toastTimerRef = useRef<NodeJS.Timeout | null>(null);

  const [childName, setChildName] = useState("");
  const [ageOrClass, setAgeOrClass] = useState("");
  const [schoolName, setSchoolName] = useState("");
  const [workType, setWorkType] = useState("Short Story");
  const [title, setTitle] = useState("");
  const [textContent, setTextContent] = useState("");
  const [contactInfo, setContactInfo] = useState("");

  useEffect(() => {
    if (!isModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsModalOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isModalOpen]);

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

    setChildName("");
    setAgeOrClass("");
    setSchoolName("");
    setTitle("");
    setTextContent("");
    setContactInfo("");
  };

  return (
    <section
      id="creators"
      className="py-18 md:py-24 bg-sage-100/75 border-y border-sage-200 relative overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {submittedToast && (
          <div className="fixed top-6 right-6 z-50 bg-forest-800 text-white px-6 py-3.5 rounded-2xl shadow-2xl flex items-center gap-2.5 font-bold text-sm border border-forest-500">
            <CheckCircle2 className="w-5 h-5 text-diya-300" />
            <span>Thank you! Your student creation has been submitted to our editorial team.</span>
          </div>
        )}

        <SectionHeading
          badge="Young Voices Corner"
          title="Student Creators & Wall of Fame"
          subtitle="Every month, we publish original stories, poems, and artwork submitted by talented young learners across schools."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mb-14">
          {CREATOR_ENTRIES.map((entry, idx) => (
            <motion.div
              key={entry.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="botanical-card overflow-hidden flex flex-col group"
            >
              <div className="relative aspect-video w-full bg-sage-100 overflow-hidden">
                <Image
                  src={entry.image}
                  alt={entry.title}
                  fill
                  sizes="(max-width: 768px) 92vw, 380px"
                  className="object-cover object-[50%_28%] group-hover:scale-105 transition-transform duration-500"
                />

                <div className="absolute top-3 left-3 bg-white/95 px-3 py-1 rounded-full text-xs font-bold text-forest-800 shadow-xs">
                  {entry.type}
                </div>
                <div className="absolute top-3 right-3 bg-forest-800 text-diya-200 text-[10px] font-bold px-2.5 py-1 rounded-full shadow-xs flex items-center gap-1">
                  <Star className="w-3 h-3 fill-diya-300 text-diya-300" />
                  {entry.issue}
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-lg font-bold font-heading text-forest-950 mb-2 group-hover:text-forest-700 transition-colors line-clamp-1">
                  &ldquo;{entry.title}&rdquo;
                </h3>

                <p className="text-xs text-warm-700 italic bg-sage-50 p-3.5 rounded-xl border border-sage-200/80 mb-4 leading-relaxed line-clamp-3 font-medium">
                  &ldquo;{entry.snippet}&rdquo;
                </p>

                <div className="pt-3 border-t border-sage-100 flex items-center justify-between text-xs mt-auto">
                  <div>
                    <strong className="text-forest-950 block font-bold">{entry.author}</strong>
                    <span className="text-xs text-warm-500 block truncate max-w-[210px] font-medium">
                      {entry.school}
                    </span>
                  </div>
                  <span className="text-lg" aria-hidden="true">🎨</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Submit Callout Banner */}
        <div className="bg-gradient-to-br from-forest-800 via-forest-800 to-forest-950 rounded-3xl p-6 sm:p-10 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 border border-forest-700">
          <div className="space-y-2 text-center md:text-left">
            <span className="bg-white/15 text-diya-200 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider inline-block">
              Calling All Young Creators
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold font-heading">
              Want to feature a student&apos;s artwork or story in Prerana Magazine?
            </h3>
            <p className="text-forest-100/90 text-sm max-w-xl">
              Parents and teachers can submit children&apos;s drawings, poems, riddles, and short stories for our upcoming monthly issue.
            </p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="shrink-0 py-3.5 px-7 rounded-xl bg-white text-forest-900 hover:bg-diya-100 font-bold text-sm shadow-md transition-transform active:scale-95 flex items-center gap-2 cursor-pointer"
          >
            <Send className="w-4 h-4 text-forest-700" />
            <span>Submit Student Creation</span>
          </button>
        </div>
      </div>

      {/* Interactive Submission Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div
            className="fixed inset-0 z-50 bg-forest-950/65 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsModalOpen(false);
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="creator-modal-title"
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              className="bg-white rounded-3xl p-6 sm:p-8 max-w-xl w-full border border-sage-200 shadow-2xl relative my-8"
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-5 right-5 p-2 rounded-full text-warm-400 hover:text-forest-900 hover:bg-sage-100 cursor-pointer"
                aria-label="Close submission dialog"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-2xl bg-sage-100 text-forest-800 flex items-center justify-center text-xl">
                  🎨
                </div>
                <div>
                  <h3 id="creator-modal-title" className="text-xl font-bold font-heading text-forest-950">
                    Young Creators Corner Submission
                  </h3>
                  <p className="text-xs text-warm-500">
                    Submit your student&apos;s poem, story, or artwork to Editor G. Nareshkumar
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="creator-child-name" className="block text-xs font-bold text-forest-900 uppercase mb-1">
                      Child&apos;s Name *
                    </label>
                    <input
                      id="creator-child-name"
                      type="text"
                      required
                      placeholder="e.g. Sahasra Reddy"
                      value={childName}
                      onChange={(e) => setChildName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-sage-200 text-sm focus:outline-none focus:ring-2 focus:ring-forest-600"
                    />
                  </div>

                  <div>
                    <label htmlFor="creator-age-class" className="block text-xs font-bold text-forest-900 uppercase mb-1">
                      Age / Class *
                    </label>
                    <input
                      id="creator-age-class"
                      type="text"
                      required
                      placeholder="e.g. Class 5 (10 Years)"
                      value={ageOrClass}
                      onChange={(e) => setAgeOrClass(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-sage-200 text-sm focus:outline-none focus:ring-2 focus:ring-forest-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="creator-school" className="block text-xs font-bold text-forest-900 uppercase mb-1">
                      School &amp; Town
                    </label>
                    <input
                      id="creator-school"
                      type="text"
                      placeholder="e.g. ZPHS Khammam"
                      value={schoolName}
                      onChange={(e) => setSchoolName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-sage-200 text-sm focus:outline-none focus:ring-2 focus:ring-forest-600"
                    />
                  </div>

                  <div>
                    <label htmlFor="creator-category" className="block text-xs font-bold text-forest-900 uppercase mb-1">
                      Category
                    </label>
                    <select
                      id="creator-category"
                      value={workType}
                      onChange={(e) => setWorkType(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-sage-200 text-sm focus:outline-none focus:ring-2 focus:ring-forest-600"
                    >
                      <option value="Short Story">Short Story</option>
                      <option value="Poem">Poem</option>
                      <option value="Drawing & Art">Drawing &amp; Artwork</option>
                      <option value="Science Invention">Science Comic / Idea</option>
                      <option value="Moral Riddle">Riddle / Puzzle</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="creator-title" className="block text-xs font-bold text-forest-900 uppercase mb-1">
                    Title of Creation *
                  </label>
                  <input
                    id="creator-title"
                    type="text"
                    required
                    placeholder="e.g. The Tree That Spoke with Birds"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-sage-200 text-sm focus:outline-none focus:ring-2 focus:ring-forest-600"
                  />
                </div>

                <div>
                  <label htmlFor="creator-content" className="block text-xs font-bold text-forest-900 uppercase mb-1">
                    Story / Poem Text or Artwork Note
                  </label>
                  <textarea
                    id="creator-content"
                    rows={4}
                    placeholder="Paste the poem, story, or describe the drawing in detail..."
                    value={textContent}
                    onChange={(e) => setTextContent(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-sage-200 text-sm focus:outline-none focus:ring-2 focus:ring-forest-600 resize-none"
                  />
                </div>

                <div>
                  <label htmlFor="creator-contact" className="block text-xs font-bold text-forest-900 uppercase mb-1">
                    Parent / Teacher Phone or Email *
                  </label>
                  <input
                    id="creator-contact"
                    type="text"
                    required
                    placeholder="e.g. +91 9640888258 or parent@gmail.com"
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-sage-200 text-sm focus:outline-none focus:ring-2 focus:ring-forest-600"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-sage-100">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="py-2.5 px-4 rounded-xl text-warm-600 hover:bg-sage-50 text-xs font-bold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="py-2.5 px-6 rounded-xl btn-forest-primary text-xs font-bold flex items-center gap-1.5 cursor-pointer"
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
