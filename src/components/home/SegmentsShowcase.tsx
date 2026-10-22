"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Sparkles, ArrowRight, BookOpen, GraduationCap, Lightbulb } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const SEGMENTS = [
  {
    id: "toddlers",
    title: "Prerana Toddlers",
    age: "Ages 4 to 7",
    tagline: "Little Minds... Big Dreams",
    description: "Joyful foundational learning designed for early childhood. Filled with colorful picture stories, phonetic rhymes, playful counting, and gentle guidance for loving parents.",
    icon: Sparkles,
    badgeColor: "bg-pink-100 text-pink-700 border-pink-200",
    gradient: "from-pink-500/10 via-amber-500/5 to-transparent",
    accentBorder: "border-pink-200 hover:border-pink-400",
    accentBtn: "bg-pink-600 hover:bg-pink-700 text-white shadow-md shadow-pink-200/60",
    highlights: [
      "Joyful rhymes, phonics & sing-along verses",
      "Fun Learning: Colors, numbers & puzzle games",
      "My World: India & Beyond cultural awareness",
      "Parents Corner: Positive parenting & emotional care",
    ],
    href: "/magazines?segment=toddlers",
  },
  {
    id: "juniors",
    title: "Prerana Juniors",
    age: "Ages 8 to 15",
    tagline: "Learn & Grow • Young Achievers",
    description: "Curiosity-fueled content for school students. Features moral fables, everyday science experiments, national heritage, math puzzles, and young student author spotlights.",
    icon: GraduationCap,
    badgeColor: "bg-saffron-100 text-saffron-800 border-saffron-200",
    gradient: "from-saffron-500/10 via-golden-500/5 to-transparent",
    accentBorder: "border-saffron-200 hover:border-saffron-400",
    accentBtn: "bg-saffron-600 hover:bg-saffron-700 text-white shadow-md shadow-saffron-200/60",
    highlights: [
      "Values for Life: Truth, kindness, and empathy",
      "Hands-on STEM curiosity & DIY science",
      "Young Creators Corner: Real student poems & art",
      "Eco-nature & water conservation awareness",
    ],
    href: "/magazines?segment=juniors",
  },
  {
    id: "genz",
    title: "Prerana GenZ",
    age: "Ages 16 and above",
    tagline: "Youth Ideas, Sustainability & Wellbeing",
    description: "Empowering adolescents and young adults with critical thinking, mental health mindfulness, environmental stewardship, career discovery, and creative expression.",
    icon: Lightbulb,
    badgeColor: "bg-purple-100 text-purple-700 border-purple-200",
    gradient: "from-purple-500/10 via-indigo-500/5 to-transparent",
    accentBorder: "border-purple-200 hover:border-purple-400",
    accentBtn: "bg-purple-600 hover:bg-purple-700 text-white shadow-md shadow-purple-200/60",
    highlights: [
      "Youth ideas & community leadership projects",
      "Mental health, emotional resilience & balance",
      "Grassroots sports & sustainable development",
      "Express Yourself: Thought leadership essays",
    ],
    href: "/magazines?segment=genz",
  },
];

export function SegmentsShowcase() {
  return (
    <section className="py-20 bg-warm-50/60 relative overflow-hidden border-y border-warm-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Three Targeted Editions"
          title="Prerana Magazine Segments"
          subtitle="Every stage of growing up has distinct dreams and learning milestones. Prerana curates dedicated editions for every age group."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {SEGMENTS.map((seg, idx) => {
            const Icon = seg.icon;
            return (
              <motion.div
                key={seg.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.15 }}
                whileHover={{ y: -6 }}
                className={`bg-white rounded-3xl p-7 shadow-sm border transition-all flex flex-col justify-between relative overflow-hidden ${seg.accentBorder}`}
              >
                {/* Subtle gradient wash */}
                <div className={`absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl ${seg.gradient} rounded-bl-full pointer-events-none`} />

                <div>
                  {/* Top Bar: Icon + Age Badge */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-warm-100/70 flex items-center justify-center text-warm-800 shadow-inner">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className={`text-xs font-bold px-3 py-1 rounded-full border ${seg.badgeColor}`}>
                      {seg.age}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold font-heading text-warm-900 mb-1">
                    {seg.title}
                  </h3>
                  <p className="text-xs font-bold uppercase tracking-wider text-golden-600 mb-3">
                    {seg.tagline}
                  </p>

                  <p className="text-warm-600 text-sm leading-relaxed mb-6">
                    {seg.description}
                  </p>

                  {/* Highlights checklist */}
                  <div className="space-y-2 mb-6 pt-4 border-t border-warm-100">
                    {seg.highlights.map((hl, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-warm-700">
                        <span className="text-saffron-500 font-bold mt-0.5">✓</span>
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href={seg.href}
                  className={`w-full py-3 px-4 rounded-xl text-center text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-95 ${seg.accentBtn}`}
                >
                  <BookOpen className="w-4 h-4" />
                  Explore {seg.title}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
