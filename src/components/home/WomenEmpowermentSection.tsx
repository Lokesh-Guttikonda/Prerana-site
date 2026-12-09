"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Heart, ArrowRight, Users } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const EMPOWERMENT_PILLARS = [
  {
    emoji: "👩‍👧‍👦",
    title: "Mothers as First Gurus",
    desc: "Practical workshops helping mothers guide daily home reading, positive encouragement, and vocabulary confidence for kids 7+.",
    badge: "Home Literacy",
  },
  {
    emoji: "📚",
    title: "Women Community Library Leaders",
    desc: "Training passionate village women and educators to nurture Rural Reading Rooms and mentor first-generation learners.",
    badge: "Leadership",
  },
  {
    emoji: "🧵",
    title: "Skill & Self-Reliance Circles",
    desc: "Craftsmanship, digital confidence, and community enterprise circles helping women build steady independence.",
    badge: "Self-Reliance",
  },
  {
    emoji: "🚀",
    title: "Girls' Education & STEM Wings",
    desc: "Encouraging girl students across rural and urban schools to lead in science, storytelling, arts, and public speaking.",
    badge: "Young Girls",
  },
];

export function WomenEmpowermentSection() {
  return (
    <section
      id="women-empowerment"
      className="py-18 md:py-24 bg-sage-100/75 border-y border-sage-200 relative overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Women Empowerment Wing"
          title="Empowered Mothers & Educators Build Brighter Children"
          subtitle="Led by Founder & Director Mrs. Parijatha Venkata Narendra, Prerana strengthens mothers, women teachers, and young girls with knowledge, dignity, and leadership."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 items-center mt-8">
          {/* Left: Photo & Founder Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6 space-y-5"
          >
            <div className="relative rounded-3xl overflow-hidden border-2 border-white shadow-xl aspect-video bg-ivory-100">
              <Image
                src="/images/women-empowerment.jpg"
                alt="Women mothers and female educators leading joyful reading, tablet learning, and skill circles with young girls"
                fill
                className="object-cover"
              />
              <div className="absolute top-3 left-3 bg-forest-900/90 text-white text-xs font-bold px-3.5 py-1.5 rounded-full shadow flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 fill-diya-400 text-diya-400" />
                <span>Educate a Woman, Empower a Generation</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-forest-600/15 shadow-sm flex items-center gap-4">
              <div className="relative w-20 h-20 rounded-tl-[1.5rem] rounded-tr-xl rounded-bl-xl rounded-br-[1.5rem] overflow-hidden border-2 border-white ring-2 ring-sage-300 shadow-sm shrink-0 bg-[#F8F5EF]">
                <Image
                  src="/images/founder-parijatha-portrait.jpg"
                  alt="Mrs. Parijatha Venkata Narendra"
                  fill
                  sizes="80px"
                  className="object-cover object-top"
                />
              </div>
              <div>
                <span className="text-[11px] font-bold text-forest-700 uppercase tracking-wider block">
                  Championing Women &amp; Child Literacy
                </span>
                <h4 className="font-bold font-heading text-forest-950 text-base">
                  Mrs. Parijatha Venkata Narendra — Director &amp; Founder
                </h4>
                <p className="text-xs text-warm-600 italic mt-0.5 leading-relaxed">
                  &ldquo;When a mother feels confident with books and ideas, every child in that home walks taller into school.&rdquo;
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: 4 Pillars + Join Wing CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-6 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {EMPOWERMENT_PILLARS.map((item) => (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl p-5 border border-forest-600/15 shadow-xs hover:border-forest-500/40 hover:-translate-y-1 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2.5">
                      <span className="text-2xl" aria-hidden="true">{item.emoji}</span>
                      <span className="text-[10px] font-bold bg-sage-100 text-forest-800 px-2.5 py-0.5 rounded-full border border-sage-200">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="font-bold font-heading text-base text-forest-950 mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-xs text-warm-600 leading-relaxed font-medium">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-2xl p-5 sm:p-6 border border-forest-600/20 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="font-bold font-heading text-forest-950 text-base flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-forest-700" />
                  Join or Volunteer in Women Empowerment Circles
                </h4>
                <p className="text-xs text-warm-600 font-medium mt-0.5">
                  Women educators, mothers &amp; mentors can host reading circles or skill workshops locally.
                </p>
              </div>

              <Link
                href="/contact"
                className="shrink-0 px-5 py-3 rounded-xl btn-forest-primary font-bold text-xs sm:text-sm flex items-center gap-1.5"
              >
                <span>Join Community Wing</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
