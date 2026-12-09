"use client";

import { useState } from "react";
import { CheckCircle2, Bell } from "lucide-react";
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
    <section className="py-16 md:py-22 bg-sage-50 border-t border-sage-200 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-gradient-to-br from-forest-800 via-forest-900 to-forest-950 rounded-3xl p-8 sm:p-12 md:p-14 text-white shadow-2xl border border-forest-700 relative overflow-hidden flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-3xl overflow-hidden border-2 border-diya-300/70 shadow-xl shrink-0 bg-white p-1.5">
            <Image
              src="/images/mascot-tiger.jpeg"
              alt="Chatur the Mascot"
              fill
              sizes="144px"
              className="object-contain p-1 rounded-2xl"
            />
          </div>

          <div className="flex flex-col text-center md:text-left flex-grow z-10">
            <div className="inline-flex items-center justify-center md:justify-start gap-1.5 text-xs font-bold uppercase tracking-wider text-diya-300 mb-2">
              <Bell className="w-3.5 h-3.5" />
              <span>Never Miss an Edition</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold font-heading mb-2 leading-snug">
              Get Notified for New Magazine Issues &amp; Free Books
            </h2>

            <p className="text-forest-100/90 text-sm sm:text-base leading-relaxed mb-6 max-w-lg">
              Join 5,000+ parents and educators. Enter your email or WhatsApp number to receive free magazine links as soon as each monthly issue publishes.
            </p>

            {subscribed ? (
              <div className="bg-forest-700/80 border border-forest-500 rounded-xl p-4 text-center text-white font-bold text-sm flex items-center justify-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-diya-300" />
                <span>You&apos;re subscribed! We&apos;ll notify you when our next edition goes live.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md w-full">
                <input
                  type="text"
                  required
                  placeholder="Enter email or WhatsApp number"
                  value={contactInput}
                  onChange={(e) => setContactInput(e.target.value)}
                  className="px-4 py-3 rounded-xl bg-white/15 border border-white/25 text-white placeholder-forest-200/70 text-sm focus:outline-none focus:ring-2 focus:ring-diya-300 flex-grow"
                />
                <button
                  type="submit"
                  className="py-3 px-6 rounded-xl bg-white text-forest-900 hover:bg-diya-100 font-bold text-sm shadow-md shrink-0 active:scale-95 transition-all cursor-pointer"
                >
                  Subscribe Free
                </button>
              </form>
            )}

            <span className="text-xs text-forest-200/80 mt-3 flex items-center justify-center md:justify-start gap-1 font-medium">
              100% Free Non-Profit Updates • Unsubscribe Anytime
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
