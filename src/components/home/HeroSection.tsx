'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { BookOpen, Download, Sparkles, Star, ShieldCheck, Heart } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 60, damping: 15 },
  },
};

const floatVariants = {
  animate: {
    y: [0, -14, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut" as const,
    }
  }
};

const floatRotateVariants = {
  animate: {
    y: [0, -8, 0],
    rotate: [0, 8, -8, 0],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut" as const,
    }
  }
};

export function HeroSection() {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-cream-50 via-saffron-100/50 to-golden-100/40 pb-20 pt-28 sm:pt-32 md:pt-36 lg:pt-28">
      {/* Background Decorative Pattern & Glows */}
      <div className="absolute inset-0 z-0 opacity-25 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#F97316 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-saffron-300/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -right-32 w-96 h-96 bg-golden-300/30 rounded-full blur-3xl pointer-events-none" />
      
      {/* Floating Star Accents */}
      <motion.div variants={floatRotateVariants} animate="animate" className="absolute top-24 left-[8%] text-saffron-400 text-3xl select-none pointer-events-none z-0">✦</motion.div>
      <motion.div variants={floatRotateVariants} animate="animate" className="absolute top-36 right-[38%] text-golden-400 text-2xl select-none pointer-events-none z-0">✦</motion.div>
      <motion.div variants={floatRotateVariants} animate="animate" className="absolute bottom-32 left-[25%] text-saffron-500 text-3xl select-none pointer-events-none z-0">✦</motion.div>
      <motion.div variants={floatRotateVariants} animate="animate" className="absolute top-28 right-[12%] text-golden-500 text-4xl select-none pointer-events-none z-0">✦</motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Text Column (Col Span 7) */}
          <motion.div 
            className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Foundation Badge */}
            <motion.div variants={itemVariants} className="mb-4">
              <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-white/90 border border-saffron-200 text-saffron-800 text-xs sm:text-sm font-bold shadow-sm">
                <span className="w-2 h-2 rounded-full bg-saffron-500 animate-ping" />
                <span>Prerana Shiksha Foundation • Section 8 Non-Profit</span>
              </div>
            </motion.div>

            {/* Main Headline */}
            <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-heading leading-[1.12] mb-4 text-warm-900 tracking-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-saffron-600 via-saffron-500 to-golden-500">
                Prerana
              </span>
              <br />
              <span className="text-warm-900">Digital Children&apos;s</span>
              <br />
              <span className="text-warm-800">Magazine</span>
            </motion.h1>

            {/* Tagline Ribbon */}
            <motion.div variants={itemVariants} className="flex items-center gap-2 text-xs sm:text-sm md:text-base text-golden-700 font-bold tracking-widest uppercase mb-6 bg-golden-100/80 py-1.5 px-4 rounded-xl border border-golden-200/80">
              <Sparkles className="w-4 h-4 text-golden-600 fill-golden-500" />
              <span>Inspire • Explore • Empower</span>
            </motion.div>

            {/* Narrative Description */}
            <motion.p variants={itemVariants} className="text-base sm:text-lg text-warm-700 max-w-2xl mb-8 leading-relaxed font-medium">
              A creative digital initiative empowering young minds through rich cultural stories, hands-on STEM experiments, moral values, and 100% free downloadable children&apos;s storybooks & activity workbooks.
            </motion.p>

            {/* Dual CTAs */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-8">
              <Button asChild size="lg" className="w-full sm:w-auto font-bold rounded-2xl text-base px-8 h-14 shadow-warm flex items-center justify-center gap-2.5 hover:scale-105 transition-transform">
                <Link href="/magazines">
                  <BookOpen className="w-5 h-5" />
                  <span>Read Latest Magazine</span>
                </Link>
              </Button>

              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto font-bold rounded-2xl text-base px-8 h-14 border-2 border-saffron-400 text-saffron-700 hover:bg-saffron-50 bg-white/70 flex items-center justify-center gap-2.5 hover:scale-105 transition-transform">
                <Link href="/books">
                  <Download className="w-5 h-5" />
                  <span>Free E-Books Library</span>
                </Link>
              </Button>
            </motion.div>

            {/* Trust Highlights Checklist */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full max-w-xl text-[11px] sm:text-xs text-warm-600 font-semibold text-left pt-4 border-t border-saffron-200/80">
              <div className="flex items-center gap-1.5">
                <span className="text-emerald-600 font-bold text-sm">✓</span>
                <span>100% Free Downloads</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-emerald-600 font-bold text-sm">✓</span>
                <span>Rural Reading Rooms</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-emerald-600 font-bold text-sm">✓</span>
                <span>FLN & STEM Aligned</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Mascot Column (Col Span 5) */}
          <motion.div 
            className="lg:col-span-5 flex justify-center lg:justify-end relative"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="relative w-72 sm:w-80 md:w-96 lg:w-[460px] aspect-square">
              
              {/* Mascot Card */}
              <motion.div variants={floatVariants} animate="animate" className="w-full h-full relative z-10">
                <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-gradient-to-tr from-saffron-200/70 to-golden-200/70 p-2">
                  <Image
                    src="/images/mascot-tiger.jpeg"
                    alt="Chatur the Prerana Mascot Tiger with Glasses"
                    fill
                    className="object-contain drop-shadow-xl"
                    priority
                  />
                </div>

                {/* Floating Mascot Speech Badge */}
                <div className="absolute -bottom-4 -left-4 sm:-left-6 bg-white p-3.5 sm:p-4 rounded-2xl shadow-xl border border-saffron-200 flex items-center gap-3 max-w-[260px]">
                  <span className="text-2xl">🐯</span>
                  <div>
                    <span className="text-xs font-bold text-saffron-800 block">Meet Chatur Tiger!</span>
                    <span className="text-[11px] text-warm-600 font-medium leading-tight block">
                      Your guide to stories, riddles & science fun!
                    </span>
                  </div>
                </div>

                {/* Top Badge */}
                <div className="absolute -top-3 -right-3 bg-gradient-to-r from-saffron-600 to-golden-500 text-white font-bold text-xs px-3 py-1 rounded-full shadow-lg border-2 border-white flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-white" />
                  <span>Children&apos;s Favorite</span>
                </div>
              </motion.div>
              
              {/* Soft radial aura */}
              <div className="absolute inset-0 bg-gradient-to-tr from-saffron-500/20 to-golden-400/30 rounded-full blur-3xl scale-95 z-0" />
            </div>
          </motion.div>

        </div>
      </div>

      {/* SVG Wave Transition at Bottom */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] z-20">
        <svg
          className="relative block w-full h-[50px] sm:h-[70px] lg:h-[90px]"
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.3,195.3,101.9,239.38,89.92,282.47,73.49,321.39,56.44Z"
            className="fill-white"
          />
        </svg>
      </div>
    </section>
  );
}

export default HeroSection;
