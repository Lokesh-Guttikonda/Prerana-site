"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Sparkles, CheckCircle2, Bell, Heart } from "lucide-react";
import Image from "next/image";

import { saveLead } from "@/lib/leads";

export function NewsletterSection() {
  const [contactInput, setContactInput] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactInput) {
      saveLead({
        type: "newsletter",
        name: "Magazine Subscriber",
        email: contactInput.includes("@") ? contactInput : "",
        phone: !contactInput.includes("@") ? contactInput : "",
        subject: "Monthly Magazine Release Alert",
        message: `Subscriber requested monthly magazine PDF download links to: ${contactInput}`,
      });
      setSubscribed(true);
    }
  };

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-white to-cream-50 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="bg-gradient-to-br from-warm-900 via-warm-850 to-warm-900 rounded-3xl p-8 sm:p-12 md:p-14 text-white shadow-2xl border-4 border-saffron-400/30 relative overflow-hidden flex flex-col md:flex-row items-center gap-8 md:gap-12">
          
          {/* Background Ambient Glows */}
          <div className="absolute -top-20 -left-20 w-60 h-60 bg-saffron-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-golden-500/20 rounded-full blur-3xl pointer-events-none" />

          {/* Tiger Mascot Avatar */}
          <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-3xl overflow-hidden border-4 border-golden-400 shadow-xl shrink-0 bg-gradient-to-tr from-saffron-400 to-golden-300 p-1">
            <Image
              src="/images/mascot-tiger.jpeg"
              alt="Chatur the Mascot"
              fill
              className="object-cover"
            />
          </div>

          {/* Content & Input Form */}
          <div className="flex flex-col text-center md:text-left flex-grow z-10">
            <div className="inline-flex items-center justify-center md:justify-start gap-1.5 text-xs font-bold uppercase tracking-wider text-golden-300 mb-2">
              <Bell className="w-3.5 h-3.5" />
              <span>Never Miss a New Edition</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold font-heading mb-2 leading-snug">
              Get Notified for New Magazine Issues & Books!
            </h2>

            <p className="text-warm-100/90 text-sm sm:text-base leading-relaxed mb-6 max-w-lg">
              Join 5,000+ parents and educators. Enter your email or WhatsApp number to receive free PDF links directly as soon as our monthly issue goes live.
            </p>

            {subscribed ? (
              <div className="bg-emerald-600/90 backdrop-blur-md rounded-2xl p-4 text-center text-white font-bold text-sm flex items-center justify-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-white" />
                <span>🎉 You&apos;re subscribed! We&apos;ll send you the next edition link.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md w-full">
                <input
                  type="text"
                  required
                  placeholder="Enter email or WhatsApp number"
                  value={contactInput}
                  onChange={(e) => setContactInput(e.target.value)}
                  className="px-4 py-3.5 rounded-2xl bg-white/15 border border-white/25 text-white placeholder-warm-300 text-sm focus:outline-none focus:ring-2 focus:ring-golden-400 flex-grow"
                />
                <button
                  type="submit"
                  className="py-3.5 px-6 rounded-2xl bg-gradient-to-r from-saffron-500 to-golden-500 hover:from-saffron-600 hover:to-golden-600 text-white font-bold text-sm shadow-warm shrink-0 active:scale-95 transition-all cursor-pointer"
                >
                  Subscribe Free
                </button>
              </form>
            )}

            <span className="text-xs text-warm-200 mt-3 flex items-center justify-center md:justify-start gap-1 font-medium">
              <span>🔒 100% Free • No spam • Unsubscribe anytime</span>
            </span>
          </div>

        </div>

      </div>
    </section>
  );
}
