"use client";

import { motion } from "framer-motion";
import { Star, Quote, Heart, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const TESTIMONIALS = [
  {
    quote:
      "Prerana Magazine has completely transformed our morning reading hours. The children eagerly await each monthly edition to solve math riddles and read inspiring stories in both Telugu and English.",
    author: "K. Venkateshwarlu",
    role: "Headmaster, Zilla Parishad High School",
    location: "Khammam Rural",
    rating: 5,
  },
  {
    quote:
      "The clay Ganesha workshop conducted by Prerana Foundation was an eye-opener. Over 300 of our primary students took home natural seed Ganeshas. The foundation's commitment to culture and ecology is remarkable.",
    author: "Smt. S. Lakshmi Devi",
    role: "Primary School Educator & FLN Mentor",
    location: "Nelakondapalli Mandal",
    rating: 5,
  },
  {
    quote:
      "As a parent in a small village, finding quality, colorful storybooks was hard. Being able to download Prerana e-books freely on my phone has helped my daughter cultivate a daily reading habit.",
    author: "M. Ramakrishna",
    role: "Parent of Class 4 Student",
    location: "Madhira, Telangana",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <SectionHeading
          badge="Community Voices"
          title="Loved by Teachers, Parents & Young Readers"
          subtitle="Real stories of impact from school headmasters, teachers, and families across rural and semi-urban Telangana."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="bg-cream-50/70 rounded-3xl p-8 border border-saffron-200/70 hover:border-saffron-300 hover:shadow-xl transition-all flex flex-col justify-between group relative"
            >
              <div className="mb-6">
                {/* Rating stars */}
                <div className="flex items-center gap-1 mb-4 text-golden-500">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-golden-400 text-golden-400" />
                  ))}
                </div>

                <Quote className="w-8 h-8 text-saffron-300 mb-3 -scale-x-100" />

                <p className="text-sm sm:text-base text-warm-700 leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-saffron-100 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-sm text-warm-900">{t.author}</h4>
                  <span className="text-xs text-saffron-700 font-semibold block">{t.role}</span>
                  <span className="text-[11px] text-warm-400 font-medium">{t.location}</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-saffron-100 text-saffron-700 font-bold text-xs flex items-center justify-center">
                  ✓
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
