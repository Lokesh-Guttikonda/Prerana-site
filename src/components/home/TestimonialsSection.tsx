"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Star } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const TESTIMONIALS = [
  {
    quote:
      "Prerana Magazine and Daily Word of Wisdom cards have completely transformed our morning reading assembly. Both Telugu and English learners eagerly discuss the moral stories.",
    author: "K. Venkateshwarlu",
    role: "Headmaster • ZPHS Govt. School",
    location: "Khammam District",
    image: "/images/act-reading-room-formal.jpg",
    rating: 5,
  },
  {
    quote:
      "The Prerana Handwriting camp and Amazing Facts posters were an instant hit with our Classes 2 to 8. Parents appreciate receiving clean visual lessons right on WhatsApp.",
    author: "Smt. S. Lakshmi Devi",
    role: "Academic Coordinator • Lotus Public School",
    location: "Telangana",
    image: "/images/program-handwriting.jpg",
    rating: 5,
  },
  {
    quote:
      "My 8-year-old daughter clicks Listen Word every morning and practices her letter tracing pad before school. It replaced passive screen time with genuine joy.",
    author: "M. Ramakrishna",
    role: "Parent of Class 3 Learner",
    location: "Madhira, Telangana",
    image: "/images/act-gita-outdoors.jpg",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-18 md:py-24 bg-sage-100/80 border-y border-sage-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Community Voices"
          title="Loved by Students, Teachers & Parents"
          subtitle="Real stories of curiosity and joy from Government & Private schools, educators, and families across Telangana."
        />

        {/* Reference 1 Signature Lifted Top Portrait Cards (flow-safe overhang prevents overlap) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 mt-8 items-stretch">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={t.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="relative bg-white rounded-2xl px-6 pb-7 pt-0 sm:px-7 sm:pb-8 border border-forest-600/20 shadow-[0_10px_28px_-8px_rgba(15,38,26,0.08)] hover:border-forest-600/45 hover:shadow-[0_20px_38px_-10px_rgba(21,83,46,0.15)] transition-all flex flex-col text-center group"
            >
              {/* Lifted Wide Thumbnail Photo matching Reference 1 without collision risk */}
              <div className="relative -mt-8 mx-auto w-[86%] aspect-[16/9] rounded-2xl overflow-hidden border-4 border-white shadow-lg bg-sage-50 mb-5 shrink-0">
                <Image
                  src={t.image}
                  alt={t.role}
                  fill
                  sizes="(max-width: 768px) 80vw, 320px"
                  className="object-cover object-[50%_25%] group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="flex flex-col flex-grow justify-between">
                <div>
                  <h4 className="font-bold font-heading text-lg text-forest-950">
                    {t.author}
                  </h4>

                  <span className="inline-block mt-1.5 mb-3 text-[11px] font-bold bg-forest-700 text-white px-3 py-1 rounded-full shadow-2xs leading-snug">
                    {t.role} • {t.location}
                  </span>

                  <div className="flex items-center justify-center gap-0.5 mb-3">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-diya-400 text-diya-400" />
                    ))}
                  </div>
                </div>

                <p className="text-sm text-warm-600 leading-relaxed italic font-medium mt-auto">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
