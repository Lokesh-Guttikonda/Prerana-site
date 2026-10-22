"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Award, BookOpen, Heart, ArrowRight, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/constants";
import { TEAM_MEMBERS } from "@/data";
import { Button } from "@/components/ui/Button";

export function AboutSection() {
  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-amber-50/50 via-cream-50 to-white relative overflow-hidden">
      {/* Decorative floral elements */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main 2-column introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-20">
          
          {/* Left Column: Narrative */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-saffron-100 border border-saffron-200 text-saffron-800 text-xs font-bold uppercase tracking-wider w-fit mb-4">
              <Sparkles className="w-3.5 h-3.5 text-golden-500 fill-golden-400" />
              About Prerana Shiksha Foundation
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading text-warm-900 leading-tight mb-6">
              Empowering Minds, Inspiring Futures for Every Child
            </h2>

            <div className="space-y-4 text-warm-700 text-base md:text-lg leading-relaxed mb-8">
              <p>
                <strong className="text-warm-900 font-semibold">{SITE_CONFIG.foundationName}</strong> is an incorporated Section 8 non-profit institution dedicated to revolutionizing foundational literacy, creative storytelling, and cultural enrichment for children in rural, tribal, and underserved communities.
              </p>
              <p>
                Through our flagship publication — <strong className="text-saffron-700 font-semibold">{SITE_CONFIG.fullName}</strong> — alongside our network of <em>Rural Reading Rooms (RRR)</em> and mobile library interventions, we provide free digital learning tools and storybooks that spark lifelong curiosity and character.
              </p>
            </div>

            {/* Credibility Badges Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="bg-white p-4 rounded-2xl border border-saffron-200 shadow-sm flex items-start gap-3">
                <ShieldCheck className="w-6 h-6 text-saffron-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm text-warm-900">Registered Section 8 NGO</h4>
                  <p className="text-xs text-warm-500">CIN: {SITE_CONFIG.legal.cin}</p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-golden-200 shadow-sm flex items-start gap-3">
                <Award className="w-6 h-6 text-golden-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm text-warm-900">Govt. Darpan Recognized</h4>
                  <p className="text-xs text-warm-500">ID: {SITE_CONFIG.legal.darpanId}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Button asChild size="lg" className="font-bold rounded-xl shadow-warm">
                <Link href="/about">
                  Read Our Full Story & Mission
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="font-bold rounded-xl border-warm-300 hover:bg-warm-100">
                <Link href="/contact">
                  Visit Foundation Office
                </Link>
              </Button>
            </div>
          </motion.div>

          {/* Right Column: Signboard / Visual Identity */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-gradient-to-tr from-saffron-100 to-golden-100 aspect-[4/3]">
              <Image
                src="/images/foundation-signboard.jpeg"
                alt="Prerana Shiksha Foundation Registered Signboard"
                fill
                className="object-cover"
              />
            </div>
            
            {/* Floating Quote card */}
            <div className="absolute -bottom-6 -left-4 sm:-left-6 bg-white/95 backdrop-blur-md p-4 sm:p-5 rounded-2xl shadow-xl border border-saffron-200 max-w-[280px] sm:max-w-xs">
              <div className="flex items-center gap-2 mb-1.5 text-saffron-600 font-bold text-xs">
                <Heart className="w-4 h-4 fill-saffron-500 text-saffron-500" />
                <span>Our Core Promise</span>
              </div>
              <p className="text-xs text-warm-800 italic leading-snug">
                &ldquo;Every child deserves the gift of stories and the power of knowledge.&rdquo;
              </p>
            </div>
          </motion.div>
        </div>

        {/* Founders Spotlight Cards */}
        <div className="pt-12 border-t border-saffron-200/60">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-golden-600 uppercase tracking-wider">Leadership & Vision</span>
            <h3 className="text-2xl md:text-3xl font-bold font-heading text-warm-900 mt-1">
              Meet the Founders Behind Prerana
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {TEAM_MEMBERS.map((member) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-3xl p-6 shadow-sm border border-saffron-100 hover:shadow-lg transition-all flex flex-col sm:flex-row items-center sm:items-start gap-5"
              >
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden shrink-0 border-2 border-saffron-200 shadow-md">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-col text-center sm:text-left flex-grow">
                  <span className="text-xs font-bold text-saffron-600 uppercase tracking-wide">
                    {member.role}
                  </span>
                  <h4 className="text-lg font-bold font-heading text-warm-900 mt-0.5">
                    {member.name}
                  </h4>
                  <p className="text-xs text-warm-500 font-medium mb-3">
                    {member.title}
                  </p>
                  <p className="text-xs text-warm-600 leading-relaxed italic bg-amber-50/70 p-3 rounded-xl border border-amber-100">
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
