"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  HeartHandshake,
  Lightbulb,
  Languages,
  Palette,
  Compass,
  Sprout,
  ArrowRight,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PILLARS = [
  {
    icon: HeartHandshake,
    title: "Moral & Character Values",
    desc: "Stories crafted to cultivate empathy, honesty, respect for elders, and principled daily habits in growing children.",
    badge: "Values First",
  },
  {
    icon: Lightbulb,
    title: "Hands-on STEM & Science",
    desc: "Zero-cost household experiments, nature observations, and logic puzzles that inspire real scientific curiosity.",
    badge: "Curiosity",
  },
  {
    icon: Languages,
    title: "Bilingual Literacy (Telugu & English)",
    desc: "Connecting mother-tongue clarity with English vocabulary to boost speaking and reading confidence across schools.",
    badge: "FLN Aligned",
  },
  {
    icon: Palette,
    title: "Young Creators Art Showcase",
    desc: "Publishing original student poems, drawings, and stories in every monthly edition so young writers shine.",
    badge: "Creativity",
  },
  {
    icon: Compass,
    title: "Rural Reading Rooms (RRR)",
    desc: "Community reading hubs equipped with bilingual books, slates, and volunteer-led weekly reading circles.",
    badge: "Grassroots",
  },
  {
    icon: Sprout,
    title: "Eco & Nature Stewardship",
    desc: "Seed-ball Ganesha workshops, water mindfulness, and environmental awareness nurturing young guardians of nature.",
    badge: "Sustainability",
  },
];

export function WhyPreranaSection() {
  return (
    <section className="py-18 md:py-24 bg-ivory-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Why Prerana"
          title="Six Pillars of Child Enrichment"
          subtitle="How Prerana Digital Magazine and Shiksha Foundation nurture curiosity, clarity, and character across classrooms and homes."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {PILLARS.map((pillar, i) => {
            const Icon = pillar.icon;

            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="botanical-card p-6 sm:p-7 flex flex-col group"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-forest-700 group-hover:bg-forest-600 text-white flex items-center justify-center shadow-xs transition-colors">
                    <Icon className="w-6 h-6 text-diya-200" />
                  </div>
                  <span className="text-[11px] font-bold text-forest-800 bg-sage-100 px-3 py-1 rounded-full border border-sage-200">
                    {pillar.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold font-heading text-forest-950 mb-2.5 group-hover:text-forest-700 transition-colors">
                  {pillar.title}
                </h3>

                <p className="text-sm text-warm-600 leading-relaxed flex-grow">
                  {pillar.desc}
                </p>

                <div className="mt-5 pt-4 border-t border-sage-100 flex items-center justify-between text-xs font-bold text-forest-700">
                  <span>Core Pillar #0{i + 1}</span>
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-1 group-hover:text-forest-900"
                  >
                    Learn More <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
