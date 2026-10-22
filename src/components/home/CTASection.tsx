'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import { ArrowRight, MessageCircle } from 'lucide-react';

export function CTASection() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden bg-gradient-to-br from-golden-50 via-white to-saffron-50">
      {/* Decorative pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, #FF8C00 1px, transparent 0)`,
          backgroundSize: '32px 32px'
        }}
      />

      {/* Floating decorative elements */}
      <motion.div 
        animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-10 md:left-1/4 w-12 h-12 rounded-full bg-saffron-200/50 blur-md"
      />
      <motion.div 
        animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/4 right-10 md:right-1/4 w-16 h-16 rounded-full bg-golden-200/40 blur-lg"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center space-y-8"
        >
          {/* Mascot Image */}
          <div className="relative w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden border-4 border-white shadow-warm-lg bg-saffron-100 flex items-center justify-center">
            <Image
              src="/images/mascot-tiger.jpeg"
              alt="Prerana Tiger Mascot"
              fill
              className="object-cover"
              sizes="112px"
            />
          </div>

          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold text-warm-900 font-heading">
              Ready to Inspire Young Minds?
            </h2>
            <p className="text-lg md:text-xl text-warm-600 max-w-2xl mx-auto">
              Join thousands of parents, teachers, and children who love Prerana Magazine. Start exploring our rich collection of educational content today.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 w-full sm:w-auto">
            <Button asChild size="lg" className="w-full sm:w-auto bg-saffron-600 hover:bg-saffron-700 text-white rounded-full group h-14 px-8 text-lg">
              <Link href="/magazines">
                Read Free Magazines
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto border-saffron-200 text-saffron-700 hover:bg-saffron-50 hover:text-saffron-800 hover:border-saffron-300 rounded-full h-14 px-8 text-lg">
              <Link href="/contact">
                <MessageCircle className="mr-2 w-5 h-5" />
                Contact Us
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
