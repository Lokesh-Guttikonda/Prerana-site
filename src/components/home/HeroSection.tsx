'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { BookOpen, ArrowRight, Sparkles, MessageCircle, CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG } from '@/constants';
import { useLiveSettings } from '@/lib/live-data';

const QUICK_JUMP_PILLS = [
  { label: 'Word of Wisdom', href: '/#daily-learning', emoji: '🌟' },
  { label: 'Moral Stories', href: '/daily-learning', emoji: '📖' },
  { label: 'Handwriting Pad', href: '/#handwriting', emoji: '✍️' },
  { label: 'Women Empowerment', href: '/#women-empowerment', emoji: '🌸' },
  { label: 'Akshara Abhyas', href: '/activities/prerana-akshara-abhyas', emoji: '🪷' },
];

export function HeroSection() {
  const settings = useLiveSettings(SITE_CONFIG);
  const whatsappChannelUrl =
    settings.social?.whatsappChannel || 'https://whatsapp.com/channel/0029Vb7L8jxBadmadcRZdK2u';

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-ivory-50 via-sage-50 to-sage-100/75 pt-24 pb-12 sm:pt-28 sm:pb-14 lg:pt-28 lg:pb-16">
      {/* Subtle Ambient Botanical & Diya Warm Glows behind grid (never over photo subject!) */}
      <div
        className="hidden lg:block absolute -top-24 -left-24 w-[460px] h-[460px] rounded-full bg-sage-200/45 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="hidden lg:block absolute top-12 right-[6%] w-[440px] h-[440px] rounded-full bg-diya-300/25 blur-3xl animate-diya-pulse pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            {/* Eyebrow Botanical Pill */}
            <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-white/95 border border-forest-300/75 text-forest-800 text-xs font-bold shadow-2xs mb-5">
              <span className="w-2 h-2 rounded-full bg-diya-500 animate-pulse" aria-hidden="true" />
              <span>Lighting Young Minds • Ages 7+, Parents &amp; Schools</span>
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-[3.45rem] font-bold font-heading leading-[1.09] text-forest-950 tracking-tight mb-5">
              Lighting Young Minds{' '}
              <span className="text-forest-700 block sm:inline">
                with Wisdom &amp; Wonder
              </span>
            </h1>

            <p className="text-base sm:text-[1.075rem] text-warm-700 max-w-xl mb-7 leading-relaxed font-medium">
              A joyful digital sanctuary by{' '}
              <strong className="text-forest-900 font-semibold">Prerana Shiksha Foundation</strong>{' '}
              — empowering Government &amp; Private school students (7+), parents, and educators with daily{' '}
              <em>Words of Wisdom</em>, illustrated <em>Moral Stories</em>, <em>Handwriting Camps</em>, and free magazines.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 w-full sm:w-auto mb-5">
              <Link
                href="/daily-learning"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl btn-forest-primary font-bold text-sm sm:text-base flex items-center justify-center gap-2 group"
              >
                <Sparkles className="w-4 h-4 text-diya-300" />
                <span>Explore Daily Drops</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/magazines"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl btn-forest-outline font-bold text-sm sm:text-base flex items-center justify-center gap-2"
              >
                <BookOpen className="w-4 h-4" />
                <span>Read Free Magazine</span>
              </Link>
            </div>

            {/* Clean WhatsApp Channel Link Pill */}
            <a
              href={whatsappChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-white hover:bg-sage-100/90 border border-forest-300/60 text-forest-900 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold shadow-2xs transition-all group mb-5"
            >
              <span className="w-6 h-6 rounded-full bg-[#1F9E4E] text-white flex items-center justify-center shrink-0">
                <MessageCircle className="w-3.5 h-3.5 fill-white" />
              </span>
              <span>Follow Daily WhatsApp Channel Drops</span>
              <ArrowRight className="w-3.5 h-3.5 text-forest-700 group-hover:translate-x-0.5 transition-transform" />
            </a>

            {/* Verification Trust Marks */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs font-semibold text-warm-600 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-forest-600" />
                <span>100% Free for All Students</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-forest-600" />
                <span>Govt &amp; Private Schools</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-forest-600" />
                <span>Section 8 Registered NGO</span>
              </span>
            </div>

            {/* Subtle Student & Parent Quick-Jump Pills */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mt-6 pt-5 border-t border-sage-200/80 w-full max-w-xl">
              {QUICK_JUMP_PILLS.map((pill) => (
                <Link
                  key={pill.label}
                  href={pill.href}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 hover:bg-forest-700 hover:text-white border border-sage-200 hover:border-forest-700 text-xs font-bold text-forest-800 shadow-2xs transition-all"
                >
                  <span aria-hidden="true">{pill.emoji}</span>
                  <span>{pill.label}</span>
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Crystal-Clear Unobscured Hero Portrait in Organic Leaf-Arch Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative flex flex-col items-center"
          >
            {/* Delicate Glowing Botanical Rim Aura behind portrait */}
            <div className="relative w-full max-w-[570px] mx-auto">
              <div
                className="hidden sm:block absolute -inset-3 rounded-tl-[6.5rem] rounded-tr-[2.25rem] rounded-bl-[2.25rem] rounded-br-[6.5rem] bg-gradient-to-tr from-diya-200/60 via-sage-200/50 to-forest-200/40 blur-xl opacity-80 pointer-events-none"
                aria-hidden="true"
              />

              {/* Pure Unobstructed Crystal-Clear Photo Showcase */}
              <div className="relative rounded-tl-[4.5rem] rounded-tr-[1.75rem] rounded-bl-[1.75rem] rounded-br-[4.5rem] sm:rounded-tl-[6rem] sm:rounded-tr-[2rem] sm:rounded-bl-[2rem] sm:rounded-br-[6rem] overflow-hidden border-[4px] border-white shadow-[0_24px_54px_-14px_rgba(14,58,36,0.28)] aspect-[1025/880] bg-ivory-100">
                <Image
                  src="/images/hero-diya-child.jpg"
                  alt="Young Indian girl in an embroidered rose kurta holding a glowing clay diya at golden hour — Prerana Shiksha Foundation"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 570px"
                  className="object-cover object-[52%_20%]"
                />
              </div>

              {/* Clean Beneath-Frame Caption Strip (Zero Obstruction Over Girl or Diya!) */}
              <div className="mt-3.5 bg-white/95 backdrop-blur-sm px-4 py-2.5 rounded-2xl border border-sage-200 shadow-xs flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-full bg-diya-100 border border-diya-200 flex items-center justify-center text-base shrink-0" aria-hidden="true">
                    🪔
                  </span>
                  <div className="text-left">
                    <span className="text-[11px] font-bold text-forest-800 uppercase tracking-wider block leading-none">
                      Prerana Shiksha Foundation
                    </span>
                    <span className="text-xs font-medium text-warm-600 block mt-0.5">
                      Kindling lifelong curiosity, moral values &amp; joyful reading in every home
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
