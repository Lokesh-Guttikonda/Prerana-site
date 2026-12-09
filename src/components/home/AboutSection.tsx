"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Award, Heart, ArrowRight, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/constants";
import { TEAM_MEMBERS } from "@/data";

export function AboutSection() {
  return (
    <section className="py-18 md:py-24 bg-ivory-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main 2-column introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center mb-18">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 flex flex-col"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sage-100 border border-forest-300/60 text-forest-800 text-xs font-bold uppercase tracking-wider w-fit mb-4">
              <Sparkles className="w-3.5 h-3.5 text-diya-500" />
              <span>About Prerana Shiksha Foundation</span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-bold font-heading text-forest-950 leading-tight mb-5">
              Empowering Minds, Inspiring Futures for Every Child
            </h2>

            <div className="space-y-4 text-warm-700 text-base md:text-[1.05rem] leading-relaxed mb-7">
              <p>
                <strong className="text-forest-950 font-semibold">{SITE_CONFIG.foundationName}</strong> is an incorporated Section 8 non-profit institution dedicated to strengthening foundational literacy, moral values, handwriting skills, and creative curiosity across rural, semi-urban, and urban communities.
              </p>
              <p>
                Through our flagship publication —{" "}
                <strong className="text-forest-800 font-semibold">{SITE_CONFIG.fullName}</strong> — alongside{" "}
                <em>Rural Reading Rooms</em> and hands-on <em>Akshara Abhyas</em> &amp; <em>Handwriting Camps</em>, we make inspiring learning tools 100% free for both Government and Private school learners.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="bg-white p-4 rounded-2xl border border-sage-200 shadow-xs flex items-start gap-3">
                <ShieldCheck className="w-6 h-6 text-forest-700 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm text-forest-950">Registered Section 8 NGO</h4>
                  <p className="text-xs text-warm-500 font-medium">CIN: {SITE_CONFIG.legal.cin}</p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-sage-200 shadow-xs flex items-start gap-3">
                <Award className="w-6 h-6 text-diya-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm text-forest-950">Govt. Darpan Recognized</h4>
                  <p className="text-xs text-warm-500 font-medium">ID: {SITE_CONFIG.legal.darpanId}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                href="/about"
                className="px-6 py-3 rounded-xl btn-forest-primary font-bold text-sm inline-flex items-center gap-2"
              >
                <span>Read Our Full Mission</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="px-6 py-3 rounded-xl btn-forest-outline font-bold text-sm inline-flex items-center"
              >
                Visit Foundation Office
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-xl border-2 border-white bg-sage-100 aspect-[3/2]">
              <Image
                src="/images/foundation-signboard.jpeg"
                alt="Prerana Shiksha Foundation Registered Signboard in Khammam"
                fill
                className="object-cover"
              />
            </div>

            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-left-5 bg-white/95 backdrop-blur-md p-4 sm:p-5 rounded-2xl shadow-xl border border-sage-200 max-w-xs">
              <div className="flex items-center gap-2 mb-1 text-forest-700 font-bold text-xs">
                <Heart className="w-4 h-4 fill-diya-500 text-diya-500" />
                <span>Our Core Promise</span>
              </div>
              <p className="text-xs text-forest-900 italic leading-snug font-medium">
                &ldquo;Every child deserves the gift of stories and the warmth of mindful guidance.&rdquo;
              </p>
            </div>
          </motion.div>
        </div>

        {/* Founders Spotlight Cards */}
        <div className="pt-12 border-t border-sage-200">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold text-forest-700 uppercase tracking-wider">
              Leadership &amp; Vision
            </span>
            <h3 className="text-2xl md:text-3xl font-bold font-heading text-forest-950 mt-1">
              Meet the Founders Behind Prerana
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 max-w-5xl mx-auto items-stretch">
            {TEAM_MEMBERS.map((member) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="botanical-card p-6 sm:p-7 flex flex-col sm:flex-row items-center sm:items-stretch gap-6 h-full"
              >
                <div className="relative w-32 h-36 sm:w-36 sm:h-40 rounded-tl-[2.75rem] rounded-tr-2xl rounded-bl-2xl rounded-br-[2.75rem] overflow-hidden shrink-0 border-2 border-white ring-2 ring-sage-300/90 shadow-md bg-[#F8F5EF] self-center">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 640px) 128px, 144px"
                    className="object-cover object-top"
                  />
                </div>

                <div className="flex flex-col text-center sm:text-left flex-grow justify-between">
                  <div>
                    <span className="inline-block text-[11px] font-bold text-forest-800 bg-sage-100 border border-sage-200 px-3 py-0.5 rounded-full uppercase tracking-wider mb-1.5">
                      {member.role}
                    </span>
                    <h4 className="text-lg sm:text-xl font-bold font-heading text-forest-950 leading-snug">
                      {member.name}
                    </h4>
                    <p className="text-xs text-warm-600 font-semibold mt-0.5 mb-3.5">
                      {member.title}
                    </p>
                  </div>

                  <p className="text-xs text-warm-700 leading-relaxed italic bg-sage-50 p-3.5 rounded-xl border border-sage-200 border-l-4 border-l-forest-600 mt-auto">
                    &ldquo;{member.quote}&rdquo;
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
