"use client";

import { motion } from "framer-motion";
import {
  HeartHandshake,
  Lightbulb,
  Languages,
  Palette,
  Compass,
  Sprout,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import Link from "next/link";

const PILLARS = [
  {
    icon: HeartHandshake,
    title: "Moral & Character Values",
    desc: "Stories curated to build empathy, honesty, mutual respect, and foundational ethical thinking in young children.",
    badge: "Values First",
    color: "from-saffron-500 to-saffron-600",
  },
  {
    icon: Lightbulb,
    title: "Hands-on STEM & Science",
    desc: "Zero-cost kitchen experiments, nature observations, and logic riddles that ignite scientific inquiry.",
    badge: "Curiosity",
    color: "from-golden-500 to-golden-600",
  },
  {
    icon: Languages,
    title: "Bilingual Literacy (Telugu & English)",
    desc: "Bridging mother-tongue comfort with English vocabulary to enhance reading confidence for rural students.",
    badge: "FLN Aligned",
    color: "from-amber-500 to-amber-600",
  },
  {
    icon: Palette,
    title: "Young Creators Art Showcase",
    desc: "Publishing original drawings, poems, and stories created by rural school children in every monthly edition.",
    badge: "Creativity",
    color: "from-orange-500 to-orange-600",
  },
  {
    icon: Compass,
    title: "Rural Reading Rooms (RRR)",
    desc: "Physical village knowledge corners with storybooks, digital tablets, and weekly volunteer reading circles.",
    badge: "Grassroots",
    color: "from-saffron-600 to-golden-600",
  },
  {
    icon: Sprout,
    title: "Eco & Nature Awareness",
    desc: "Hands-on eco workshops like clay Ganesha sculpting, tree planting, and water conservation guides.",
    badge: "Sustainability",
    color: "from-emerald-500 to-emerald-600",
  },
];

export function WhyPreranaSection() {
  return (
    <section className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <SectionHeading
          badge="Why Prerana?"
          title="The 6 Pillars of Child Enrichment"
          subtitle="How Prerana Digital Magazine and Shiksha Foundation nurture creativity, intellect, and character across Indian classrooms."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PILLARS.map((pillar, i) => {
            const Icon = pillar.icon;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="bg-cream-50/60 rounded-3xl p-6 sm:p-8 border border-saffron-100/80 hover:border-saffron-300 hover:shadow-xl transition-all flex flex-col group relative"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${pillar.color} text-white flex items-center justify-center shadow-md`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-bold text-saffron-800 bg-saffron-100/70 px-3 py-1 rounded-full border border-saffron-200">
                    {pillar.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold font-heading text-warm-900 mb-2.5 group-hover:text-saffron-600 transition-colors">
                  {pillar.title}
                </h3>

                <p className="text-sm text-warm-700 leading-relaxed flex-grow">
                  {pillar.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
