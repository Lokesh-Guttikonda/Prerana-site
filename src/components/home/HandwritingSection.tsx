"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  PenTool,
  Sparkles,
  RotateCcw,
  CheckCircle2,
  Send,
  X,
  Star,
  School,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { saveLead } from "@/lib/leads";

const TRACE_WORDS = ["Prerana", "Bravery", "Joy", "Kindness", "అ ఆ ఇ ఈ"];

const HANDWRITING_TIPS = [
  {
    emoji: "🤏",
    title: "The Happy 3-Finger Tripod Grip",
    desc: "Hold your pencil gently between thumb and index finger, resting it softly on the middle finger without squeezing.",
  },
  {
    emoji: "☝️",
    title: "Magic One-Finger Space",
    desc: "Leave one tidy pinky-finger space between every two words so sentences stay neat and inviting to read.",
  },
  {
    emoji: "📏",
    title: "Sit Tall & Tilt Gently",
    desc: "Keep both feet resting flat, relax your shoulders, and tilt your notebook slightly by 20 degrees for smooth strokes.",
  },
  {
    emoji: "🔤",
    title: "English Cursive & తెలుగు Script",
    desc: "Build confidence in clean English lettering alongside graceful Telugu & Hindi mother-tongue handwriting.",
  },
];

const INK_COLORS = [
  { name: "Forest Emerald", hex: "#15532E" },
  { name: "Royal Ink Blue", hex: "#1D4ED8" },
  { name: "Diya Amber", hex: "#D97706" },
  { name: "Plum Ink", hex: "#6D28D9" },
];

export function HandwritingSection() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [penColor, setPenColor] = useState(INK_COLORS[0].hex);
  const [traceWordIdx, setTraceWordIdx] = useState(0);
  const [hasDrawn, setHasDrawn] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [schoolName, setSchoolName] = useState("");
  const [contactName, setContactName] = useState("");
  const [phone, setPhone] = useState("");
  const [schoolType, setSchoolType] = useState("Government School");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isModalOpen]);

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const startDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { x, y } = getPoint(e);
    ctx.strokeStyle = penColor;
    ctx.lineWidth = 4.2;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
    setHasDrawn(true);
  };

  const draw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { x, y } = getPoint(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const endDraw = () => setIsDrawing(false);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasDrawn(false);
  };

  const handleBookWorkshop = (e: React.FormEvent) => {
    e.preventDefault();
    if (!schoolName || !contactName || !phone) return;
    saveLead({
      type: "handwriting",
      name: contactName,
      email: "",
      phone,
      schoolName,
      subject: `Prerana Handwriting Program Request (${schoolType})`,
      message: `School: ${schoolName} (${schoolType})\nCoordinator: ${contactName}\nPhone: ${phone}\nRequested Prerana Handwriting student workshop.`,
      meta: {
        activityTitle: "Prerana Handwriting School Program",
      },
    });
    setSubmitted(true);
    setSchoolName("");
    setContactName("");
    setPhone("");
  };

  return (
    <section
      id="handwriting"
      className="py-18 md:py-24 bg-sage-100/75 border-y border-sage-200 relative overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Prerana Handwriting Mission"
          title="Beautiful Handwriting, Confident Minds"
          subtitle="We conduct joyful handwriting refinement workshops across both Government and Private schools to help young learners write with rhythm, clarity, and pride."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mt-8">
          {/* Left: Interactive Tracing Slate + Tips */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6 space-y-5"
          >
            <div className="botanical-card p-5 sm:p-6 bg-white">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="w-10 h-10 rounded-xl bg-forest-700 text-white flex items-center justify-center shrink-0">
                    <PenTool className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="font-bold font-heading text-base sm:text-lg text-forest-950">
                      Interactive Practice Notebook
                    </h3>
                    <p className="text-[11px] font-medium text-warm-500">
                      Choose ink color and trace letters smoothly using mouse or touch
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  {INK_COLORS.map((c) => (
                    <button
                      key={c.hex}
                      type="button"
                      onClick={() => setPenColor(c.hex)}
                      aria-label={`Select ink color ${c.name}`}
                      className={`w-6 h-6 rounded-full border-2 cursor-pointer transition-transform ${
                        penColor === c.hex ? "border-forest-950 scale-125 shadow-sm" : "border-white ring-1 ring-sage-300"
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>

              <div className="relative rounded-2xl overflow-hidden border border-sage-300 ruled-notebook h-48 sm:h-54 select-none touch-none">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
                >
                  <span className="text-5xl sm:text-6xl font-bold font-heading tracking-wide text-forest-300/60 italic">
                    {TRACE_WORDS[traceWordIdx]}
                  </span>
                </div>

                <canvas
                  ref={canvasRef}
                  width={680}
                  height={240}
                  onPointerDown={startDraw}
                  onPointerMove={draw}
                  onPointerUp={endDraw}
                  onPointerLeave={endDraw}
                  className="relative z-10 w-full h-full cursor-crosshair"
                />

                {hasDrawn && (
                  <div className="absolute top-2.5 right-3 z-20 bg-sage-100 text-forest-800 text-[11px] font-bold px-2.5 py-1 rounded-full border border-forest-300 flex items-center gap-1">
                    <Star className="w-3 h-3 fill-diya-500 text-diya-500" />
                    Great stroke!
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 mt-3.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-bold text-warm-500 mr-1">Trace:</span>
                  {TRACE_WORDS.map((w, i) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => {
                        setTraceWordIdx(i);
                        clearCanvas();
                      }}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                        traceWordIdx === i
                          ? "bg-forest-700 text-white shadow-2xs"
                          : "bg-sage-50 text-forest-800 hover:bg-sage-100 border border-sage-200"
                      }`}
                    >
                      {w}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={clearCanvas}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-sage-50 hover:bg-sage-100 text-forest-800 border border-sage-200 text-xs font-bold cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Clear Sheet
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {HANDWRITING_TIPS.map((tip) => (
                <div
                  key={tip.title}
                  className="bg-white rounded-2xl p-4 border border-forest-600/15 shadow-2xs hover:border-forest-500/40 transition-colors"
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-lg" aria-hidden="true">{tip.emoji}</span>
                    <h4 className="font-bold font-heading text-sm text-forest-950">{tip.title}</h4>
                  </div>
                  <p className="text-xs text-warm-600 leading-relaxed font-medium">{tip.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Program Photo & School Invitation CTA */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="relative rounded-3xl overflow-hidden border-2 border-white shadow-xl aspect-video bg-ivory-100">
              <Image
                src="/images/program-handwriting.jpg"
                alt="Students practicing neat English cursive and Telugu handwriting in guided notebooks"
                fill
                className="object-cover"
              />
              <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-md rounded-2xl p-3.5 border border-sage-200 shadow-lg flex items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-forest-700 block">
                    Government &amp; Private School Camps
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-forest-950">
                    850+ Students Trained in Neat English &amp; Telugu Script
                  </span>
                </div>
                <span className="text-2xl shrink-0" aria-hidden="true">✍️</span>
              </div>
            </div>

            <div className="bg-gradient-to-br from-forest-800 to-forest-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-forest-700">
              <div className="flex items-center gap-2 text-diya-300 text-xs font-bold uppercase tracking-wider mb-2">
                <School className="w-4 h-4" />
                <span>Bring Prerana Handwriting to Your School</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold font-heading mb-3">
                Transform Students&apos; Confidence Through Mindful Penmanship
              </h3>
              <p className="text-forest-100/90 text-sm leading-relaxed mb-6 font-normal">
                Neat handwriting strengthens concentration, memory, and academic pride. Principals and teachers from both{' '}
                <strong className="text-white">Government and Private schools</strong> can invite our mentors for interactive student sessions.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setIsModalOpen(true);
                }}
                className="px-6 py-3.5 rounded-xl bg-white text-forest-900 hover:bg-diya-100 font-bold text-sm shadow-md flex items-center gap-2 transition-transform active:scale-95 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-diya-600" />
                <span>Invite Handwriting Team to School</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Workshop Booking Modal */}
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
              aria-labelledby="handwriting-modal-title"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full border border-sage-200 shadow-2xl relative"
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full text-warm-400 hover:text-forest-900 hover:bg-sage-100 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 id="handwriting-modal-title" className="text-xl font-bold font-heading text-forest-950 mb-1">
                Request Prerana Handwriting Camp
              </h3>
              <p className="text-xs text-warm-500 mb-5">
                Designed for Government &amp; Private Schools across Classes 2 to 10.
              </p>

              {submitted ? (
                <div className="bg-sage-50 border border-forest-300 rounded-2xl p-6 text-center space-y-2">
                  <CheckCircle2 className="w-10 h-10 text-forest-700 mx-auto" />
                  <h4 className="font-bold text-forest-900">Request Received</h4>
                  <p className="text-xs text-forest-800">
                    Our Prerana Handwriting coordinators will contact you shortly to schedule your school session.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleBookWorkshop} className="space-y-3.5">
                  <div>
                    <label htmlFor="hw-school" className="block text-xs font-bold text-forest-900 mb-1">
                      School Name *
                    </label>
                    <input
                      id="hw-school"
                      type="text"
                      required
                      placeholder="e.g. ZPHS / Vidya Bharathi School, Khammam"
                      value={schoolName}
                      onChange={(e) => setSchoolName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-sage-200 text-sm focus:ring-2 focus:ring-forest-600 outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="hw-type" className="block text-xs font-bold text-forest-900 mb-1">
                      School Category
                    </label>
                    <select
                      id="hw-type"
                      value={schoolType}
                      onChange={(e) => setSchoolType(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-sage-200 text-sm focus:ring-2 focus:ring-forest-600 outline-none"
                    >
                      <option value="Government School">Government School</option>
                      <option value="Private School">Private School</option>
                      <option value="Community Center / Tuition Hub">Community Center / Tuition Hub</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="hw-name" className="block text-xs font-bold text-forest-900 mb-1">
                      Your Name (Principal / Teacher / Parent) *
                    </label>
                    <input
                      id="hw-name"
                      type="text"
                      required
                      placeholder="e.g. Srinivas Rao"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-sage-200 text-sm focus:ring-2 focus:ring-forest-600 outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="hw-phone" className="block text-xs font-bold text-forest-900 mb-1">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="hw-phone"
                      type="tel"
                      required
                      placeholder="e.g. +91 96408 88258"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-sage-200 text-sm focus:ring-2 focus:ring-forest-600 outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl btn-forest-primary font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    Submit School Request
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
