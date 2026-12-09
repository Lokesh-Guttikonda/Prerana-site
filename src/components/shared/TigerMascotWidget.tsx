"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { X, Sparkles, BookOpen, Compass, Heart } from "lucide-react";

const MASCOT_TIPS = [
  "Did you know? Gir Forest in Gujarat is the ONLY place on Earth where wild Asiatic Lions roam freely! 🦁",
  "Chatur says: 'Today's Word of Wisdom is BRAVERY — speaking the truth and trying new things even when nervous!' ⭐",
  "Amazing Fact: Manipur's Loktak Lake has real floating islands where families live! 🌊",
  "Handwriting Tip: Leave one gentle finger space between words so your notebook reads neatly! ✍️",
  "Read 'The Wooden Chessboard' moral comic today — inclusion turns every game into a joyful memory! ♟️",
];

export function TigerMascotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [tipIndex, setTipIndex] = useState(0);

  const nextTip = () => {
    setTipIndex((prev) => (prev + 1) % MASCOT_TIPS.length);
  };

  return (
    <div className="fixed bottom-5 right-5 z-30 flex flex-col items-end pointer-events-none">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.88, y: 16 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className="mb-4 bg-white/98 backdrop-blur-md rounded-3xl p-5 shadow-2xl border border-forest-300 w-[calc(100vw-2.5rem)] max-w-sm text-forest-950 pointer-events-auto relative"
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-3 right-3 p-1.5 rounded-full text-warm-400 hover:text-forest-800 hover:bg-sage-100 transition-colors cursor-pointer"
              aria-label="Close Chatur Tiger message"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 mb-2.5 text-forest-800 font-bold font-heading text-base">
              <span className="text-xl">🐯</span>
              <span>Chatur&apos;s Daily Study Tip</span>
            </div>

            <p className="text-xs sm:text-sm text-warm-800 font-medium leading-relaxed mb-4 min-h-[60px] bg-sage-50 p-3.5 rounded-2xl border border-sage-200">
              {MASCOT_TIPS[tipIndex]}
            </p>

            <div className="grid grid-cols-2 gap-2.5 mb-3">
              <Link
                href="/daily-learning"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-forest-700 hover:bg-forest-800 text-white rounded-xl text-xs font-bold transition-all shadow-xs active:scale-95"
              >
                <Compass className="w-3.5 h-3.5" />
                Daily Learning
              </Link>
              <Link
                href="/magazines"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 border border-forest-600/40 bg-sage-50 hover:bg-sage-100 text-forest-800 rounded-xl text-xs font-bold transition-all active:scale-95"
              >
                <BookOpen className="w-3.5 h-3.5" />
                Magazines
              </Link>
            </div>

            <div className="flex items-center justify-between pt-2.5 border-t border-sage-100 text-[11px] text-warm-500">
              <button
                onClick={nextTip}
                className="font-bold text-forest-700 hover:text-forest-900 flex items-center gap-1 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-diya-500" />
                Next Fact
              </button>
              <span className="flex items-center gap-1 font-medium">
                Ages 7+ Companion <Heart className="w-3 h-3 text-diya-500 fill-diya-500" />
              </span>
            </div>

            <div className="absolute -bottom-2 right-8 w-4 h-4 bg-white border-r border-b border-forest-300 transform rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.07, rotate: -2 }}
        whileTap={{ scale: 0.94 }}
        className="pointer-events-auto relative group cursor-pointer"
        aria-label="Chat with Chatur the Tiger mascot"
      >
        <div className="w-15 h-15 rounded-full overflow-hidden border-[3px] border-white ring-2 ring-forest-600/60 shadow-xl bg-sage-100 relative z-10">
          <Image
            src="/images/mascot-tiger.jpeg"
            alt="Chatur the Tiger Mascot"
            fill
            className="object-cover"
            sizes="60px"
          />
        </div>

        <span className="absolute -top-1 -right-1 flex h-4 w-4 z-20">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-diya-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-4 w-4 bg-diya-500 border-2 border-white" />
        </span>

        {!isOpen && (
          <div className="hidden md:flex items-center gap-1.5 absolute right-18 top-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full shadow-md border border-sage-200 whitespace-nowrap text-xs font-bold text-forest-800 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
            <Sparkles className="w-3 h-3 text-diya-500" />
            <span>Ask Chatur!</span>
          </div>
        )}
      </motion.button>
    </div>
  );
}
