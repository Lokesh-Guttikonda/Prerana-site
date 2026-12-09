"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  RotateCcw,
  CheckCircle2,
  X,
  Send,
  Sparkles,
  Grid,
  Check,
  Volume2,
  Square,
  HeartHandshake,
  School,
} from "lucide-react";
import {
  MAGAZINES,
  BOOKS,
  ACTIVITIES,
  TEAM_MEMBERS,
  DailyActivityItem,
  DailyActivityType,
} from "@/data";
import {
  useLiveDailyActivities,
  useLiveMagazines,
  useLiveBooks,
  useLiveActivities,
  useLiveSettings,
} from "@/lib/live-data";
import { SITE_CONFIG } from "@/constants";
import { saveLead } from "@/lib/leads";
import { cn } from "@/lib/utils";

export interface ConceptMeta {
  id: "1" | "2" | "3" | "4";
  title: string;
  tagline: string;
  vibe: string;
  bestFor: string;
  accentGradient: string;
  bgPreview: string;
  badge: string;
  highlights: string[];
}

export const CONCEPTS: ConceptMeta[] = [
  {
    id: "1",
    title: "Pop-Up Storybook World",
    tagline: "Origami Layers, Paper Airplanes & Interactive Stickers",
    vibe: "Warm Parchment • Poster Paints • Tactile Craft",
    bestFor: "Playful Storybook Charm for Ages 7+ & Parents",
    accentGradient: "from-amber-500 via-orange-500 to-rose-500",
    bgPreview: "bg-gradient-to-br from-amber-50 via-orange-50 to-sky-50",
    badge: "Concept 1 • Craft & Wonder",
    highlights: [
      "Animated drifting paper-airplane canvas hero & 3D book spread",
      "Peel-back 3D Sticker reveal for Panchatantra Moral Stories",
      "Spinning interactive Wonder Dial for India & World Amazing Facts",
      "Origami fold-out Age Segments (Toddlers, Juniors, GenZ) & Desk Trace Slate",
    ],
  },
  {
    id: "2",
    title: "Cosmic Curiosity Arcade",
    tagline: "Starfield Observatory, Orbiting Portals & Earned Explorer Stars",
    vibe: "Twilight Cosmos • Neon Starlight • Gamified Wonder",
    bestFor: "Maximum WOW Factor & Student Engagement",
    accentGradient: "from-cyan-400 via-violet-500 to-amber-400",
    bgPreview: "bg-gradient-to-br from-[#0B1026] via-[#191E46] to-[#27184A]",
    badge: "Concept 2 • High-Motion Galaxy",
    highlights: [
      "Interactive twinkling night-sky constellation canvas & orbiting Learning Planets",
      "Cursor-reactive 3D perspective tilt cards with holographic shimmer",
      "Live Curiosity Star collector + bouncing equalizer audio visualizer",
      "Glowing Neon Tracing Pad & Aurora Women Empowerment showcase",
    ],
  },
  {
    id: "3",
    title: "Kinetic Magazine Studio",
    tagline: "3D Magazine Coverflow, Live Marquees & Split Storyteller",
    vibe: "Print-Editorial Pop • Bold Ink Frames • Dynamic Tickers",
    bestFor: "Modern Digital Magazine Identity & Crisp Punch",
    accentGradient: "from-yellow-400 via-orange-500 to-pink-500",
    bgPreview: "bg-gradient-to-br from-yellow-100 via-white to-rose-100",
    badge: "Concept 3 • Editorial Motion",
    highlights: [
      "Continuous kinetic ticker marquees for Words of Wisdom & segments",
      "Interactive 3D Spring Coverflow carousel for Monthly Magazine Issues",
      "Pinned Split-Screen Storyteller with 1–2 pic comic toggles & audio",
      "Morphing pill program switcher across Handwriting, Women Power & Camps",
    ],
  },
  {
    id: "4",
    title: "Magic Jungle Expedition",
    tagline: "Scroll-Drawn River Trail, Parallax Canopy & Chatur Guide",
    vibe: "Sunlit Emerald • Mango Gold • Guided Journey",
    bestFor: "Continuous Scrollytelling & Discovery Flow",
    accentGradient: "from-emerald-500 via-teal-500 to-amber-500",
    bgPreview: "bg-gradient-to-br from-emerald-50 via-teal-50 to-amber-50",
    badge: "Concept 4 • Scrollytelling Trail",
    highlights: [
      "Scroll-linked animated SVG Knowledge River (draws itself down 7 milestones)",
      "Live reactive Chatur Tiger Trail Guide tracking your adventure progress",
      "Parallax jungle layers & interactive Flip-to-Reveal Fact/Moral tiles",
      "Treehouse Digital Library & Sunlit Chalkboard Handwriting Clearing",
    ],
  },
];

export const TRACE_WORDS = ["Prerana", "Bravery", "Joy", "Kindness", "అ ఆ ఇ ఈ"];

export const SEGMENTS_DATA = [
  {
    id: "toddlers",
    title: "Prerana Toddlers",
    age: "Ages 4 to 7",
    tagline: "Little Minds... Big Dreams",
    emoji: "🐣",
    description:
      "Joyful foundational learning with colorful picture stories, phonetic rhymes, playful counting, and Parents Corner guidance.",
    highlights: [
      "Joyful rhymes, phonics & sing-along verses",
      "Fun Learning: Colors, numbers & puzzle games",
      "My World: India & Beyond awareness",
      "Parents Corner: Positive parenting & care",
    ],
    href: "/magazines?segment=toddlers",
  },
  {
    id: "juniors",
    title: "Prerana Juniors",
    age: "Ages 8 to 15",
    tagline: "Learn & Grow • Young Achievers",
    emoji: "🦁",
    description:
      "Curiosity-fueled content for school students — moral fables, everyday science experiments, national heritage, and student authors.",
    highlights: [
      "Values for Life: Truth, kindness & empathy",
      "Hands-on STEM curiosity & DIY science",
      "Young Creators Corner: Student poems & art",
      "Eco-nature & water conservation",
    ],
    href: "/magazines?segment=juniors",
  },
  {
    id: "genz",
    title: "Prerana GenZ",
    age: "Ages 16 and above",
    tagline: "Youth Ideas, Sustainability & Wellbeing",
    emoji: "🚀",
    description:
      "Empowering older teens with critical thinking, emotional resilience, community leadership, career discovery, and creative essays.",
    highlights: [
      "Youth ideas & community leadership",
      "Mental health & emotional resilience",
      "Grassroots sports & sustainability",
      "Express Yourself: Thought essays",
    ],
    href: "/magazines?segment=genz",
  },
];

export const HANDWRITING_TIPS = [
  {
    emoji: "🤏",
    title: "Happy 3-Finger Tripod Grip",
    desc: "Rest pencil softly between thumb, index & middle finger with zero hand fatigue.",
  },
  {
    emoji: "☝️",
    title: "Magic One-Finger Space",
    desc: "Leave one pinky-finger space between words so every sentence shines neatly.",
  },
  {
    emoji: "📏",
    title: "Sit Straight, Tilt 20°",
    desc: "Keep both feet flat and tilt your notebook slightly for effortless wrist glide.",
  },
  {
    emoji: "🔤",
    title: "English Cursive & తెలుగు Script",
    desc: "Build confidence in clean English lettering and graceful Telugu & Hindi strokes.",
  },
];

export const WOMEN_PILLARS = [
  {
    emoji: "👩‍👧‍👦",
    title: "Mothers as First Gurus",
    desc: "Workshops helping mothers guide daily home reading, confidence & values for kids 7+.",
    badge: "Home Literacy",
  },
  {
    emoji: "📚",
    title: "Women Reading Room Leaders",
    desc: "Training local women & educators to run village libraries and mentor first-gen learners.",
    badge: "Leadership",
  },
  {
    emoji: "🧵",
    title: "Skill & Self-Reliance Circles",
    desc: "Craft, digital awareness & micro-enterprise circles supporting rural women's independence.",
    badge: "Self-Reliance",
  },
  {
    emoji: "🚀",
    title: "Girls' Education & STEM",
    desc: "Mentoring girl students across Govt & Private schools in science, arts & public speaking.",
    badge: "Young Girls",
  },
];

export const CREATOR_ENTRIES = [
  {
    title: "My Village Peepal Tree & The Singing Birds",
    author: "Sahasra (Class 6)",
    school: "Zilla Parishad High School, Khammam",
    type: "Short Story",
    snippet:
      "Under the shade of the old peepal tree, grandfather taught us that every seed we protect becomes a home for a hundred birds...",
    image: "/images/book-folk-tales.jpg",
    issue: "Issue #8",
  },
  {
    title: "The Flying Solar Rickshaw",
    author: "Mohit Karthikeya (Class 5)",
    school: "Govt. Primary School, Nelakondapalli",
    type: "Science Art & Comic",
    snippet:
      "What if rickshaws ran on solar rays and cleaned the city air while taking us to school? Here is my futuristic vehicle design!",
    image: "/images/book-stem-wonders.jpg",
    issue: "Issue #7",
  },
  {
    title: "Raindrops on My Clay Ganesha",
    author: "Dhathri Srivalli (Class 4)",
    school: "Mandal Parishad School, Madhira",
    type: "Poem & Art",
    snippet:
      "Gentle raindrops kiss the clay, Bappa smiles and seems to say, Protect the lakes, protect the trees!",
    image: "/images/act-clay-workshop-formal.jpg",
    issue: "Issue #8",
  },
];

export const TESTIMONIALS_DATA = [
  {
    quote:
      "Prerana Magazine and the Daily Word of Wisdom cards have completely transformed our morning reading assembly. Both Telugu and English learners eagerly read the moral comics!",
    author: "K. Venkateshwarlu",
    role: "Headmaster, Zilla Parishad High School (Govt.)",
    location: "Khammam District",
  },
  {
    quote:
      "The Prerana Handwriting camp and Amazing Facts posters were an instant hit with our Classes 2 to 8! Parents love receiving crisp illustrated learning drops right on WhatsApp.",
    author: "Smt. S. Lakshmi Devi",
    role: "Academic Coordinator, Lotus Public School (Private)",
    location: "Telangana",
  },
  {
    quote:
      "My 8-year-old daughter clicks 'Listen Word!' every morning and races to finish the Moral Picture Stories and tracing pad before school. It replaced empty phone scrolling with joy!",
    author: "M. Ramakrishna",
    role: "Parent of Class 3 Student",
    location: "Madhira, Telangana",
  },
];

export const IMPACT_STATS = [
  { end: 9, suffix: "+", label: "Magazine Issues Published", emoji: "📖" },
  { end: 5000, suffix: "+", label: "Young Readers Reached", emoji: "🧒" },
  { end: 8, suffix: "+", label: "Programs & School Camps", emoji: "🏕️" },
  { end: 5, suffix: "+", label: "Free E-Books & Workbooks", emoji: "📚" },
];

export const SPONSOR_WAYS = [
  {
    emoji: "📚",
    title: "Sponsor a Rural Reading Room Box",
    desc: "Gift 50+ bilingual storybooks and magazines to a village or school reading corner.",
  },
  {
    emoji: "✍️",
    title: "Fund Student Handwriting Kits",
    desc: "Provide guided practice workbooks, pens & certificates for 100 young writers.",
  },
  {
    emoji: "🌸",
    title: "Support Women Literacy & Skills",
    desc: "Help fund sewing, digital skills & mother mentoring circles led by local women.",
  },
];

export function useDesignHomeData() {
  const dailyItems = useLiveDailyActivities();
  const magazines = useLiveMagazines(MAGAZINES);
  const books = useLiveBooks(BOOKS);
  const activities = useLiveActivities(ACTIVITIES);
  const settings = useLiveSettings();

  const words = dailyItems.filter((i) => i.type === "word_of_the_day");
  const stories = dailyItems.filter((i) => i.type === "moral_story");
  const facts = dailyItems.filter((i) => i.type === "amazing_fact");
  const gitaVerses = dailyItems.filter((i) => i.type === "bhagavad_gita");

  return {
    dailyItems,
    words,
    stories,
    facts,
    gitaVerses,
    magazines,
    books,
    activities,
    team: TEAM_MEMBERS,
    settings,
    funding: settings.funding || SITE_CONFIG.funding,
    whatsappChannel:
      settings.social?.whatsappChannel || SITE_CONFIG.social.whatsappChannel,
  };
}

export function useSpeechAloud() {
  const [isSpeaking, setIsSpeaking] = useState(false);

  const stop = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  const speak = useCallback(
    (text: string) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
      if (isSpeaking) {
        stop();
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1.05;
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    },
    [isSpeaking, stop]
  );

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return { isSpeaking, speak, stop };
}

export function getSpeechTextForDailyItem(item: DailyActivityItem): string {
  if (item.type === "word_of_the_day") {
    return `${item.word || ""}. ${item.meaning || ""}. Example: ${item.simpleSentence || ""}`;
  }
  if (item.type === "moral_story") {
    return `${item.storyTitle || ""}. ${item.storyText || ""}. Moral of the story: ${item.moral || ""}`;
  }
  if (item.type === "amazing_fact") {
    return `${item.factTitle || ""}. India Fact: ${item.indiaFactText || ""}. World Fact: ${item.worldFactText || ""}`;
  }
  return `${item.chapterVerse || ""}. ${item.englishMeaning || ""}. Student lesson: ${item.practicalLesson || ""}`;
}

/**
 * Reusable interactive Handwriting Canvas pad parameterized by visual variant.
 */
export function HandwritingTracePad({
  variant = "parchment",
  onStrokeComplete,
}: {
  variant?: "parchment" | "cosmic" | "editorial" | "jungle";
  onStrokeComplete?: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [traceIdx, setTraceIdx] = useState(0);
  const [penColor, setPenColor] = useState(
    variant === "cosmic" ? "#38BDF8" : "#2563EB"
  );
  const [hasDrawn, setHasDrawn] = useState(false);
  const celebratedRef = useRef(false);

  const inkSwatches =
    variant === "cosmic"
      ? ["#38BDF8", "#FBBF24", "#F472B6", "#34D399"]
      : ["#2563EB", "#EA580C", "#059669", "#7C3AED"];

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx?.clearRect(0, 0, canvas.width, canvas.height);
    setHasDrawn(false);
    celebratedRef.current = false;
  };

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (canvas.width / rect.width),
      y: (e.clientY - rect.top) * (canvas.height / rect.height),
    };
  };

  const startDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    const { x, y } = getPoint(e);
    ctx.strokeStyle = penColor;
    ctx.lineWidth = variant === "cosmic" ? 5 : 4.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    if (variant === "cosmic") {
      ctx.shadowColor = penColor;
      ctx.shadowBlur = 10;
    } else {
      ctx.shadowBlur = 0;
    }
    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
    setHasDrawn(true);
    if (!celebratedRef.current) {
      celebratedRef.current = true;
      onStrokeComplete?.();
    }
  };

  const moveDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { x, y } = getPoint(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDraw = () => setIsDrawing(false);

  const isDark = variant === "cosmic" || variant === "jungle";

  return (
    <div
      className={cn(
        "rounded-3xl p-4 sm:p-5 transition-all",
        variant === "parchment" &&
          "bg-[#FFFDF7] border-2 border-amber-300 shadow-lg",
        variant === "cosmic" &&
          "bg-[#0F172A]/90 border border-cyan-400/40 shadow-[0_0_30px_rgba(56,189,248,0.18)]",
        variant === "editorial" &&
          "bg-white border-2 border-zinc-900 shadow-[6px_6px_0_#18181b]",
        variant === "jungle" &&
          "bg-[#133A2E] border-2 border-emerald-400/50 shadow-xl"
      )}
    >
      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {TRACE_WORDS.map((word, idx) => (
            <button
              key={word}
              type="button"
              onClick={() => {
                setTraceIdx(idx);
                clearCanvas();
              }}
              className={cn(
                "px-2.5 py-1 rounded-full text-xs font-extrabold transition-all cursor-pointer",
                traceIdx === idx
                  ? variant === "cosmic"
                    ? "bg-cyan-400 text-slate-950"
                    : variant === "jungle"
                    ? "bg-amber-400 text-emerald-950"
                    : "bg-saffron-600 text-white"
                  : isDark
                  ? "bg-white/10 text-white/80 hover:bg-white/20"
                  : "bg-amber-100/70 text-warm-800 hover:bg-amber-200/70"
              )}
            >
              {word}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            {inkSwatches.map((hex) => (
              <button
                key={hex}
                type="button"
                aria-label={`Select ink color ${hex}`}
                onClick={() => setPenColor(hex)}
                className={cn(
                  "w-5 h-5 rounded-full border-2 transition-transform cursor-pointer",
                  penColor === hex
                    ? "scale-125 border-white ring-2 ring-amber-400"
                    : "border-white/60"
                )}
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={clearCanvas}
            className={cn(
              "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold cursor-pointer",
              isDark
                ? "bg-white/10 text-white hover:bg-white/20"
                : "bg-warm-100 text-warm-800 hover:bg-warm-200"
            )}
          >
            <RotateCcw className="w-3 h-3" />
            Clear
          </button>
        </div>
      </div>

      {/* Ruled Canvas Surface */}
      <div
        className={cn(
          "relative w-full h-44 sm:h-48 rounded-2xl overflow-hidden touch-none select-none",
          variant === "cosmic"
            ? "bg-slate-950 border border-cyan-500/30"
            : variant === "jungle"
            ? "bg-[#0D2A21] border border-emerald-300/30"
            : "bg-[#FFFDF9] border border-sky-200"
        )}
      >
        {/* Notebook Guide Lines */}
        <div className="absolute inset-0 pointer-events-none flex flex-col justify-between py-6 px-4">
          <div
            className={cn(
              "border-b border-dashed",
              isDark ? "border-rose-400/30" : "border-rose-300/70"
            )}
          />
          <div
            className={cn(
              "border-b border-dashed",
              isDark ? "border-sky-400/25" : "border-sky-300/70"
            )}
          />
          <div
            className={cn(
              "border-b",
              isDark ? "border-sky-400/40" : "border-sky-400/80"
            )}
          />
          <div
            className={cn(
              "border-b border-dashed",
              isDark ? "border-rose-400/30" : "border-rose-300/70"
            )}
          />
        </div>

        {/* Faint Tracing Guide Text */}
        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-0 flex items-center justify-center pointer-events-none font-heading font-bold text-5xl sm:text-6xl tracking-wide select-none",
            isDark ? "text-white/15" : "text-warm-900/12"
          )}
        >
          {TRACE_WORDS[traceIdx]}
        </div>

        <canvas
          ref={canvasRef}
          width={680}
          height={220}
          onPointerDown={startDraw}
          onPointerMove={moveDraw}
          onPointerUp={stopDraw}
          onPointerLeave={stopDraw}
          onPointerCancel={stopDraw}
          className="w-full h-full cursor-crosshair relative z-10"
        />

        {!hasDrawn && (
          <div
            className={cn(
              "absolute bottom-2 right-3 text-[11px] font-bold pointer-events-none",
              isDark ? "text-cyan-300/80" : "text-sky-700/80"
            )}
          >
            Trace with finger or mouse ✍️
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Fullscreen Poster / Comic Zoom Modal
 */
export function PosterLightboxModal({
  image,
  onClose,
}: {
  image: { src: string; title: string } | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!image) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [image, onClose]);

  return (
    <AnimatePresence>
      {image && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={image.title}
          className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.92, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white rounded-3xl max-w-3xl w-full p-4 shadow-2xl border-2 border-amber-300"
          >
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-warm-100">
              <h3 className="font-bold font-heading text-warm-900 text-base sm:text-lg truncate">
                {image.title}
              </h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close zoom preview"
                className="w-8 h-8 rounded-full bg-warm-100 hover:bg-warm-200 text-warm-800 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] mt-3 rounded-2xl overflow-hidden bg-amber-50">
              <Image
                src={image.src}
                alt={image.title}
                fill
                className="object-contain"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Shared Action Modal for Handwriting School Booking OR Support Pledge
 */
export function QuickActionModal({
  mode,
  onClose,
}: {
  mode: "handwriting" | "support" | null;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [org, setOrg] = useState("");
  const [detail, setDetail] = useState("Government School");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSubmitted(false);
    setName("");
    setContact("");
    setOrg("");
    setDetail(
      mode === "support" ? "Sponsor Rural Reading Room" : "Government School"
    );
  }, [mode]);

  useEffect(() => {
    if (!mode) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mode, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) return;
    const isEmail = contact.includes("@");
    saveLead({
      type: mode === "support" ? "support" : "handwriting",
      name: name.trim(),
      email: isEmail ? contact.trim() : "",
      phone: !isEmail ? contact.trim() : "",
      schoolName: org.trim() || "Not specified",
      subject:
        mode === "support"
          ? `Funding / Sponsorship Interest: ${detail}`
          : `Handwriting Workshop Request (${detail})`,
      message:
        mode === "support"
          ? `Interest: ${detail}\nOrganization/Note: ${org}`
          : `School Type: ${detail}\nSchool: ${org}`,
    });
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {mode && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ y: 20, scale: 0.95, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 20, scale: 0.95, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border-2 border-amber-300 text-warm-900"
          >
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-amber-100 text-saffron-700 flex items-center justify-center">
                  {mode === "support" ? (
                    <HeartHandshake className="w-5 h-5" />
                  ) : (
                    <School className="w-5 h-5" />
                  )}
                </div>
                <div>
                  <h3 className="font-bold font-heading text-lg">
                    {mode === "support"
                      ? "Pledge Support or Sponsorship"
                      : "Invite Prerana Handwriting Camp"}
                  </h3>
                  <p className="text-xs text-warm-600">
                    {mode === "support"
                      ? "For CSR grants, reading room boxes & kits"
                      : "For Government & Private Schools"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="w-8 h-8 rounded-full bg-warm-100 hover:bg-warm-200 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {submitted ? (
              <div className="py-6 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                <h4 className="font-bold font-heading text-xl">
                  Thank You! Received
                </h4>
                <p className="text-sm text-warm-600">
                  Our Foundation Directors will reach out shortly on your
                  contact number or email.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-xl bg-saffron-600 text-white font-bold text-sm cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div>
                  <label className="text-xs font-bold text-warm-700 block mb-1">
                    Your Name *
                  </label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Principal / Teacher / Donor Name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-warm-700 block mb-1">
                    Phone or Email *
                  </label>
                  <input
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="+91 98... or name@email.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-warm-700 block mb-1">
                    {mode === "support"
                      ? "How Would You Like to Help?"
                      : "School Type"}
                  </label>
                  <select
                    value={detail}
                    onChange={(e) => setDetail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
                  >
                    {mode === "support" ? (
                      <>
                        <option>Sponsor Rural Reading Room</option>
                        <option>Fund Student Handwriting Kits</option>
                        <option>Support Women Literacy Circle</option>
                        <option>CSR / Institutional Grant</option>
                      </>
                    ) : (
                      <>
                        <option>Government School</option>
                        <option>Private School</option>
                        <option>Community / Welfare Hostel</option>
                      </>
                    )}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-warm-700 block mb-1">
                    {mode === "support" ? "City / Note" : "School Name & City"}
                  </label>
                  <input
                    value={org}
                    onChange={(e) => setOrg(e.target.value)}
                    placeholder={
                      mode === "support"
                        ? "e.g., Khammam / Monthly kits"
                        : "e.g., ZPHS Madhira"
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-saffron-600 to-amber-500 text-white font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer hover:shadow-lg transition-all"
                >
                  <Send className="w-4 h-4" />
                  Submit Request
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Floating Switcher Dock allowing client to switch seamlessly across Concepts 1-4 and confirm favorite!
 */
export function DesignSwitcherBar({ activeId }: { activeId: "1" | "2" | "3" | "4" }) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [clientName, setClientName] = useState("");
  const [notes, setNotes] = useState("");
  const [voted, setVoted] = useState(false);

  const currentConcept = CONCEPTS.find((c) => c.id === activeId) || CONCEPTS[0];

  const handleVote = (e: React.FormEvent) => {
    e.preventDefault();
    saveLead({
      type: "contact",
      name: clientName.trim() || "Client Reviewer",
      email: "",
      phone: "",
      subject: `Confirmed Homepage Concept ${activeId}: ${currentConcept.title}`,
      message: `Client confirmed Concept ${activeId} (${currentConcept.title}).\nNotes: ${
        notes.trim() || "Approved this interactive design direction!"
      }`,
    });
    setVoted(true);
  };

  return (
    <>
      <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-[90] w-[calc(100vw-1rem)] max-w-lg">
        <div className="bg-zinc-950/90 backdrop-blur-xl text-white border border-white/20 rounded-2xl px-2.5 py-1.5 shadow-2xl flex items-center justify-between gap-1.5">
          <Link
            href="/designs"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold transition-colors shrink-0"
          >
            <Grid className="w-3.5 h-3.5 text-amber-300" />
            <span className="hidden sm:inline">All 4 Concepts</span>
            <span className="sm:hidden">Gallery</span>
          </Link>

          <div className="flex items-center gap-1">
            {CONCEPTS.map((c) => (
              <Link
                key={c.id}
                href={`/designs/${c.id}`}
                className={cn(
                  "px-2.5 py-1.5 rounded-xl text-xs font-extrabold transition-all",
                  c.id === activeId
                    ? "bg-gradient-to-r from-amber-400 to-orange-500 text-zinc-950 shadow-md scale-105"
                    : "bg-white/10 text-white/80 hover:bg-white/20"
                )}
              >
                #{c.id}
              </Link>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setVoted(false);
              setConfirmOpen(true);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-extrabold text-xs transition-all cursor-pointer shrink-0"
          >
            <Check className="w-3.5 h-3.5 stroke-[3]" />
            <span>Confirm #{activeId}</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {confirmOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setConfirmOpen(false)}
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-[110] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl text-warm-900 border-2 border-emerald-400"
            >
              <div className="flex items-start justify-between gap-2 mb-3">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                    {currentConcept.badge}
                  </span>
                  <h3 className="font-bold font-heading text-xl mt-2">
                    Confirm &ldquo;{currentConcept.title}&rdquo;?
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setConfirmOpen(false)}
                  aria-label="Close confirmation dialog"
                  className="w-8 h-8 rounded-full bg-warm-100 hover:bg-warm-200 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {voted ? (
                <div className="py-5 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                  <p className="font-bold font-heading text-lg">
                    Selection Saved!
                  </p>
                  <p className="text-sm text-warm-600">
                    Concept #{activeId} ({currentConcept.title}) has been logged
                    in the Admin Leads dashboard for final rollout.
                  </p>
                  <button
                    type="button"
                    onClick={() => setConfirmOpen(false)}
                    className="px-6 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-sm cursor-pointer"
                  >
                    Great!
                  </button>
                </div>
              ) : (
                <form onSubmit={handleVote} className="space-y-3">
                  <p className="text-xs text-warm-600">
                    Send your approval or tweaks directly to the team Admin
                    panel:
                  </p>
                  <input
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Your Name (optional)"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
                  />
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Any tweaks or favorite part? (optional)"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
                  />
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    Confirm This Homepage Design
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/**
 * Reusable Audio Listen button
 */
export function ListenButton({
  isSpeaking,
  onClick,
  label = "Listen Aloud",
  className,
}: {
  isSpeaking: boolean;
  onClick: () => void;
  label?: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-extrabold transition-all cursor-pointer",
        className
      )}
    >
      {isSpeaking ? (
        <>
          <Square className="w-3.5 h-3.5 fill-current" />
          <span>Stop Audio</span>
        </>
      ) : (
        <>
          <Volume2 className="w-3.5 h-3.5" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
