"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HeartHandshake,
  CheckCircle2,
  Send,
  X,
  ShieldCheck,
  Clock,
} from "lucide-react";
import { useLiveSettings } from "@/lib/live-data";
import { saveLead } from "@/lib/leads";

const SPONSOR_WAYS = [
  {
    emoji: "📚",
    title: "Sponsor a Rural Reading Room Box",
    desc: "Gift 50+ bilingual storybooks and magazines to a village or Government school reading corner.",
  },
  {
    emoji: "✍️",
    title: "Fund Student Handwriting Kits",
    desc: "Provide guided practice workbooks, pens, and certificates for 100 young writers.",
  },
  {
    emoji: "🌸",
    title: "Support Women Literacy & Skills",
    desc: "Help sustain sewing, digital literacy, and mother mentoring circles led by local women.",
  },
];

export function SupportMissionSection() {
  const settings = useLiveSettings();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [supporterName, setSupporterName] = useState("");
  const [supporterContact, setSupporterContact] = useState("");
  const [supportInterest, setSupportInterest] = useState("Sponsor Rural Reading Room");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isModalOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supporterName || !supporterContact) return;
    const isEmail = supporterContact.includes("@");
    saveLead({
      type: "support",
      name: supporterName,
      email: isEmail ? supporterContact : "",
      phone: !isEmail ? supporterContact : "",
      subject: `Funding / Sponsorship Interest: ${supportInterest}`,
      message: `${supportInterest}\n\nNote: ${message || "Interested in learning more when contribution portal opens."}`,
    });
    setSubmitted(true);
    setSupporterName("");
    setSupporterContact("");
    setMessage("");
  };

  const funding = (settings as any).funding || {};

  return (
    <section
      id="support-mission"
      className="py-18 md:py-22 bg-gradient-to-br from-forest-800 via-forest-900 to-forest-950 text-white relative overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="rounded-3xl bg-white/[0.06] border border-white/15 p-6 sm:p-10 lg:p-12 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 bg-diya-500/20 border border-diya-300/40 text-diya-200 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                <Clock className="w-3.5 h-3.5" />
                <span>{funding.comingSoonNote || "Online Contribution Details Updating Soon"}</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white leading-tight">
                {funding.headline || "Support Young Learners & Rural Reading Rooms"}
              </h2>

              <p className="text-sm sm:text-base text-forest-100/90 leading-relaxed max-w-2xl">
                {funding.notice ||
                  "Prerana Shiksha Foundation is a registered Section 8 non-profit. As we prepare our verified online contribution portal, educators, donors, and CSR partners can pledge support for books, Handwriting camps, and Women Empowerment programs."}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-diya-200 font-semibold">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-forest-300" />
                  Section 8 Non-Profit (CIN: {settings.legal?.cin})
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-forest-300" />
                  NITI Aayog Darpan: {settings.legal?.darpanId}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3">
              {SPONSOR_WAYS.map((way) => (
                <div
                  key={way.title}
                  className="bg-white/10 hover:bg-white/15 border border-white/15 rounded-2xl p-4 flex items-start gap-3 transition-colors"
                >
                  <span className="text-2xl shrink-0" aria-hidden="true">{way.emoji}</span>
                  <div>
                    <h3 className="font-bold font-heading text-sm text-white">{way.title}</h3>
                    <p className="text-xs text-forest-100/80 mt-0.5 leading-snug">{way.desc}</p>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setIsModalOpen(true);
                }}
                className="w-full py-3.5 px-6 rounded-xl bg-white text-forest-900 hover:bg-diya-100 font-bold text-sm shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-transform active:scale-95"
              >
                <HeartHandshake className="w-5 h-5 text-forest-700" />
                <span>Express Interest to Support / Partner</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Support Interest Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div
            className="fixed inset-0 z-50 bg-forest-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsModalOpen(false);
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="support-modal-title"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              className="bg-white text-forest-950 rounded-3xl p-6 sm:p-8 max-w-md w-full border border-sage-200 shadow-2xl relative"
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full text-warm-400 hover:text-forest-900 hover:bg-sage-100 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 id="support-modal-title" className="text-xl font-bold font-heading text-forest-950 mb-1">
                Support Prerana&apos;s Mission
              </h3>
              <p className="text-xs text-warm-500 mb-5">
                Leave your contact details and our Directors will share verified foundation bank/CSR funding details personally.
              </p>

              {submitted ? (
                <div className="bg-sage-50 border border-forest-300 rounded-2xl p-6 text-center space-y-2">
                  <CheckCircle2 className="w-10 h-10 text-forest-700 mx-auto" />
                  <h4 className="font-bold text-forest-900">Thank You for Caring</h4>
                  <p className="text-xs text-forest-800">
                    Your generous interest has been shared with Mrs. Parijatha and G. Nareshkumar.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div>
                    <label htmlFor="sup-name" className="block text-xs font-bold text-forest-900 mb-1">
                      Your Name / Organization *
                    </label>
                    <input
                      id="sup-name"
                      type="text"
                      required
                      placeholder="e.g. Rajesh Kumar / ABC Foundation"
                      value={supporterName}
                      onChange={(e) => setSupporterName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-sage-200 text-sm focus:ring-2 focus:ring-forest-600 outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="sup-contact" className="block text-xs font-bold text-forest-900 mb-1">
                      Phone / WhatsApp or Email *
                    </label>
                    <input
                      id="sup-contact"
                      type="text"
                      required
                      placeholder="e.g. +91 96408 88258 or email@domain.com"
                      value={supporterContact}
                      onChange={(e) => setSupporterContact(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-sage-200 text-sm focus:ring-2 focus:ring-forest-600 outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="sup-area" className="block text-xs font-bold text-forest-900 mb-1">
                      Area You Wish to Support
                    </label>
                    <select
                      id="sup-area"
                      value={supportInterest}
                      onChange={(e) => setSupportInterest(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-sage-200 text-sm focus:ring-2 focus:ring-forest-600 outline-none"
                    >
                      <option value="Sponsor Rural Reading Room">Sponsor Rural Reading Room</option>
                      <option value="Fund Student Handwriting Kits">Fund Student Handwriting Kits</option>
                      <option value="Support Women Empowerment">Support Women Empowerment Circle</option>
                      <option value="Sponsor Digital Magazine Printing">Sponsor Digital Magazine Edition</option>
                      <option value="General Donation / CSR Grant">General Contribution / CSR Grant</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="sup-msg" className="block text-xs font-bold text-forest-900 mb-1">
                      Optional Note
                    </label>
                    <textarea
                      id="sup-msg"
                      rows={2}
                      placeholder="Any questions or message for our team..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-sage-200 text-sm focus:ring-2 focus:ring-forest-600 outline-none resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl btn-forest-primary font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    Send Support Inquiry
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
