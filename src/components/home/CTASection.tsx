'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';

export function CTASection() {
  return (
    <section className="relative py-18 md:py-24 overflow-hidden bg-ivory-50">
      <div className="absolute inset-0 pattern-dots opacity-40 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55 }}
          className="flex flex-col items-center space-y-7"
        >
          <div className="relative w-22 h-22 md:w-24 md:h-24 rounded-full overflow-hidden border-2 border-white ring-2 ring-forest-600/35 shadow-lg bg-white p-1.5 flex items-center justify-center">
            <Image
              src="/images/mascot-tiger.jpeg"
              alt="Prerana Tiger Mascot"
              fill
              className="object-contain p-1"
              sizes="96px"
            />
          </div>

          <div className="space-y-3">
            <h2 className="text-3xl md:text-5xl font-bold text-forest-950 font-heading">
              Ready to Inspire Young Minds?
            </h2>
            <p className="text-base md:text-lg text-warm-600 max-w-2xl mx-auto leading-relaxed font-medium">
              Join thousands of students, parents, and educators exploring free magazines, daily wisdom, handwriting camps, and storybooks with Prerana Shiksha Foundation.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2 w-full sm:w-auto">
            <Link
              href="/magazines"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl btn-forest-primary font-bold text-base inline-flex items-center justify-center gap-2 group"
            >
              <span>Read Free Magazines</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="/contact"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl btn-forest-outline font-bold text-base inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Contact Us</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
