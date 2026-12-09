"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Sparkles, ArrowRight, GraduationCap, Lightbulb, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const SEGMENTS = [
  {
    id: "toddlers",
    title: "Prerana Toddlers",
    age: "Ages 4 to 7",
    tagline: "Little Minds • Big Dreams",
    description:
      "Joyful early literacy filled with colorful picture stories, phonics rhymes, playful numbers, and positive parenting guidance.",
    icon: Sparkles,
    highlights: [
      "Joyful rhymes, phonics & sing-along verses",
      "Fun Learning: Colors, shapes & puzzle games",
      "My World: Cultural roots & kind habits",
      "Parents Corner: Warm evening storytelling",
    ],
    href: "/magazines?segment=toddlers",
  },
  {
    id: "juniors",
    title: "Prerana Juniors",
    age: "Ages 8 to 15",
    tagline: "Learn & Grow • Young Achievers",
    description:
      "Curiosity-fueled stories for school students featuring Panchatantra wisdom, DIY kitchen science, national heritage, and student writers.",
    icon: GraduationCap,
    highlights: [
      "Values for Life: Empathy, bravery & truth",
      "Hands-on STEM curiosity & home science",
      "Young Creators Corner: Real student art",
      "Eco-nature & water conservation projects",
    ],
    href: "/magazines?segment=juniors",
  },
  {
    id: "genz",
    title: "Prerana GenZ",
    age: "Ages 16 & Above",
    tagline: "Youth Ideas, Wellbeing & Leadership",
    description:
      "Empowering teens and youth with critical thinking, emotional mindfulness, sustainability projects, career awareness, and essays.",
    icon: Lightbulb,
    highlights: [
      "Youth ideas & community leadership",
      "Emotional balance & mindful focus habits",
      "Grassroots sports & eco sustainability",
      "Express Yourself: Thought leadership essays",
    ],
    href: "/magazines?segment=genz",
  },
];

export function SegmentsShowcase() {
  return (
    <section className="py-18 md:py-24 bg-sage-100/75 border-y border-sage-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Age-Tailored Editions"
          title="Prerana Magazine Segments"
          subtitle="Every stage of growing up holds unique curiosity and learning milestones. Explore dedicated editions curated for every learner."
        />

        {/* Reference 1 Signature Overlapping Top Medallion Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 mt-8">
          {SEGMENTS.map((seg, idx) => {
            const Icon = seg.icon;
            return (
              <motion.div
                key={seg.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className="relative bg-white rounded-2xl px-6 pb-6 pt-12 sm:px-7 sm:pb-7 sm:pt-12 border border-forest-600/20 shadow-[0_10px_28px_-8px_rgba(15,38,26,0.08)] hover:border-forest-600/45 hover:shadow-[0_20px_38px_-10px_rgba(21,83,46,0.16)] transition-all flex flex-col justify-between group"
              >
                {/* Overlapping Top Emblem Badge matching Reference 1 */}
                <div className="absolute -top-7 left-1/2 -translate-x-1/2 w-14 h-14 rounded-2xl bg-forest-700 group-hover:bg-forest-600 text-white border-4 border-white shadow-md flex items-center justify-center transition-colors">
                  <Icon className="w-6 h-6 text-diya-200" />
                </div>

                <div>
                  <div className="text-center mb-4">
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-sage-100 text-forest-800 border border-sage-200 mb-2">
                      {seg.age}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold font-heading text-forest-950">
                      {seg.title}
                    </h3>
                    <p className="text-xs font-semibold text-diya-700 mt-0.5">
                      {seg.tagline}
                    </p>
                  </div>

                  <p className="text-sm text-warm-600 leading-relaxed text-center mb-5">
                    {seg.description}
                  </p>

                  <ul className="space-y-2 border-t border-sage-100 pt-4 mb-6">
                    {seg.highlights.map((hl) => (
                      <li key={hl} className="flex items-start gap-2 text-xs text-warm-700 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-forest-600 shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={seg.href}
                  className="w-full py-2.5 px-4 rounded-xl btn-forest-outline font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5"
                >
                  <span>Explore {seg.title}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
