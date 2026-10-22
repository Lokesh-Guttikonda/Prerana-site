"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { X, Sparkles, BookOpen, Download, HelpCircle, Heart } from "lucide-react";

const MASCOT_TIPS = [
  "Did you know? Reading for just 15 minutes a day exposes a child to over 1 million words each year! 📚",
  "Chatur Tiger says: 'Eco-friendly Ganesha idols made from clay nurture our soil and lakes!' 🌱",
  "Explore Issue #9 of Prerana Magazine for inspiring stories, science puzzles, and cultural heritage! 🎨",
  "Download our free Foundational Math activity books to boost problem-solving skills! 🐯",
  "Our Rural Reading Rooms (RRR) are open for all children to read and imagine! ✨",
];

export function TigerMascotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [tipIndex, setTipIndex] = useState(0);

  const nextTip = () => {
    setTipIndex((prev) => (prev + 1) % MASCOT_TIPS.length);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end pointer-events-none">
      {/* Speech Bubble Popup */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="mb-4 bg-white/95 backdrop-blur-md rounded-3xl p-5 shadow-2xl border-2 border-saffron-300 w-[calc(100vw-3rem)] max-w-sm text-warm-900 pointer-events-auto relative"
          >
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-3 right-3 p-1 rounded-full text-warm-400 hover:text-warm-700 hover:bg-warm-100 transition-colors"
              aria-label="Close message"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-2 mb-2 text-saffron-600 font-bold text-sm">
              <span className="text-xl">🐯</span>
              <span>Chatur Tiger&apos;s Learning Corner</span>
            </div>

            {/* Tip Message */}
            <p className="text-xs sm:text-sm text-warm-700 leading-relaxed mb-4 min-h-[48px] bg-amber-50/80 p-3 rounded-xl border border-amber-200/60">
              {MASCOT_TIPS[tipIndex]}
            </p>

            {/* Quick Action Buttons */}
            <div className="grid grid-cols-2 gap-2 mb-3">
              <Link
                href="/magazines"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-1.5 py-2 px-3 bg-saffron-500 hover:bg-saffron-600 text-white rounded-xl text-xs font-bold transition-all shadow-sm active:scale-95"
              >
                <BookOpen className="w-3.5 h-3.5" />
                Read Magazine
              </Link>
              <Link
                href="/books"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-1.5 py-2 px-3 bg-golden-500 hover:bg-golden-600 text-golden-950 rounded-xl text-xs font-bold transition-all shadow-sm active:scale-95"
              >
                <Download className="w-3.5 h-3.5" />
                Free E-Books
              </Link>
            </div>

            {/* Footer switcher */}
            <div className="flex items-center justify-between pt-2 border-t border-warm-100 text-[11px] text-warm-500">
              <button
                onClick={nextTip}
                className="font-bold text-saffron-600 hover:text-saffron-700 flex items-center gap-1 cursor-pointer"
              >
                <Sparkles className="w-3 h-3" />
                Next Learning Fact
              </button>
              <span className="flex items-center gap-1">
                Made with <Heart className="w-3 h-3 text-red-500 fill-red-500" /> for kids
              </span>
            </div>

            {/* Triangular Speech Pointer */}
            <div className="absolute -bottom-2 right-8 w-4 h-4 bg-white border-r-2 border-b-2 border-saffron-300 transform rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Tiger Mascot Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="pointer-events-auto relative group cursor-pointer"
        aria-label="Chat with Chatur Tiger Mascot"
      >
        {/* Glow pulse animation */}
        <span className="absolute inset-0 rounded-full bg-saffron-400 blur-md opacity-40 group-hover:opacity-75 animate-pulse" />

        <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-4 border-white shadow-2xl bg-gradient-to-tr from-saffron-400 to-golden-300 p-0.5">
          <Image
            src="/images/mascot-tiger.jpeg"
            alt="Chatur the Prerana Mascot Tiger"
            fill
            className="object-cover"
          />
        </div>

        {/* Small greeting badge */}
        {!isOpen && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1, type: "spring" }}
            className="absolute -top-2 -left-2 bg-gradient-to-r from-saffron-600 to-golden-500 text-white font-bold text-[10px] px-2 py-0.5 rounded-full shadow-md border border-white flex items-center gap-0.5 animate-bounce"
          >
            <span>Hi Kids!</span>
            <Sparkles className="w-2.5 h-2.5 fill-white" />
          </motion.div>
        )}
      </motion.button>
    </div>
  );
}
