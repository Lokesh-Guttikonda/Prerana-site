"use client";

import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Sparkles,
  MessageSquare,
  Building,
} from "lucide-react";
import { SITE_CONFIG } from "@/constants";
import { saveLead } from "@/lib/leads";

const FAQS = [
  {
    q: "Are Prerana Digital Magazines and E-Books completely free?",
    a: "Yes! All digital editions of Prerana Magazine and our children's storybooks are 100% free to read online and download as PDFs for personal, educational, and classroom use.",
  },
  {
    q: "How often is Prerana Magazine published?",
    a: "Prerana Digital Children's Magazine is published on a monthly basis, featuring new cultural themes, science experiments, moral fables, and children's art creations every month.",
  },
  {
    q: "How can our school set up a Rural Reading Room (RRR)?",
    a: "Schools, village panchayats, and community educators can submit a partnership request through this contact page or by messaging us on WhatsApp. Our team coordinates book kits, reading room setup, and mentor support.",
  },
  {
    q: "Can children submit their own stories, poems, and drawings?",
    a: "Absolutely! We love publishing children's original poems, short stories, drawings, and science ideas in our monthly 'Young Creators Corner'. Parents and teachers can email submissions to hello@preranamagazine.com.",
  },
  {
    q: "Are the e-books suitable for specific age groups?",
    a: "Yes, our digital learning library categorizes publications across age brackets: Early Childhood (4-7 yrs), Primary Learners (6-10 yrs), and Young Explorers (8-14 yrs), aligned with Foundational Literacy and Numeracy (FLN) frameworks.",
  },
  {
    q: "Can corporations and NGOs collaborate with Prerana for CSR initiatives?",
    a: "Yes, Prerana Shiksha Foundation is a registered Section 8 Company eligible for CSR educational partnerships, school library adoptions, and digital literacy kit sponsorships across Telangana and India.",
  },
  {
    q: "Is Prerana Shiksha Foundation a registered non-profit?",
    a: "Yes, we are an incorporated Section 8 Non-Profit Company under the Ministry of Corporate Affairs, Govt of India (CIN: U85499TS2026NPL215194) and registered with NITI Aayog NGO Darpan (ID: TS/2026/1087377).",
  },
];

export function ContactPageClient() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "General Inquiry",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formState.name && (formState.email || formState.phone)) {
      saveLead({
        type: "contact",
        name: formState.name,
        email: formState.email,
        phone: formState.phone,
        subject: formState.subject,
        message: formState.message,
      });
      setSubmitted(true);
    }
  };

  return (
    <div className="pt-28 pb-24 bg-gradient-to-b from-cream-50 via-white to-amber-50/30 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-saffron-100 border border-saffron-200 text-saffron-800 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-golden-500 fill-golden-400" />
            Connect With Us
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-warm-900 leading-tight mb-4">
            We&apos;d Love to Hear From You
          </h1>
          <p className="text-lg text-warm-600 leading-relaxed">
            Have questions about our magazines, want to request books for your school, or interested in volunteering? Send us a message!
          </p>
        </div>

        {/* Contact Grid: Form & Info Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24">
          
          {/* Left Column: Interactive Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-saffron-200 shadow-sm">
            <h2 className="text-2xl font-bold font-heading text-warm-900 mb-2">
              Send a Message to Prerana Team
            </h2>
            <p className="text-xs sm:text-sm text-warm-500 mb-8">
              Fill out the form below and we will respond within 24–48 hours.
            </p>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
                <h3 className="text-xl font-bold text-emerald-900 mb-1">Message Sent Successfully!</h3>
                <p className="text-sm text-emerald-700">
                  Thank you for reaching out to Prerana Shiksha Foundation. Our team will get back to you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-bold text-warm-700 uppercase mb-1">
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-warm-200 bg-cream-50/50 focus:outline-none focus:ring-2 focus:ring-saffron-400 text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-bold text-warm-700 uppercase mb-1">
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-warm-200 bg-cream-50/50 focus:outline-none focus:ring-2 focus:ring-saffron-400 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-bold text-warm-700 uppercase mb-1">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="you@example.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-warm-200 bg-cream-50/50 focus:outline-none focus:ring-2 focus:ring-saffron-400 text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-topic" className="block text-xs font-bold text-warm-700 uppercase mb-1">
                      Inquiry Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={formState.subject}
                      onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-warm-200 bg-cream-50/50 focus:outline-none focus:ring-2 focus:ring-saffron-400 text-sm"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Magazine Subscription / Contribution">Magazine Contribution</option>
                      <option value="Request Rural Reading Room">Request Rural Reading Room</option>
                      <option value="School Workshop Partnership">School Workshop</option>
                      <option value="Volunteering / Mentorship">Volunteering</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-bold text-warm-700 uppercase mb-1">
                    Your Message *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    placeholder="Tell us how we can help or collaborate..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-warm-200 bg-cream-50/50 focus:outline-none focus:ring-2 focus:ring-saffron-400 text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-saffron-500 to-golden-500 hover:from-saffron-600 hover:to-golden-600 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-warm active:scale-95 transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Office Coordinates & Quick WhatsApp */}
          <div className="lg:col-span-5 space-y-6">
            {/* Registered Office Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-saffron-200 shadow-sm">
              <h3 className="text-xl font-bold font-heading text-warm-900 mb-6 flex items-center gap-2">
                <Building className="w-5 h-5 text-saffron-500" />
                Registered Office
              </h3>

              <div className="space-y-5 text-sm text-warm-700">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-saffron-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-warm-900">Prerana Shiksha Foundation</strong>
                    <span>3-3-138, 139, Gandhi Nagar, Trunk Road,</span>
                    <br />
                    <span>Khammam, Telangana – 507003, India</span>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <Phone className="w-5 h-5 text-saffron-500 shrink-0" />
                  <div>
                    <span className="text-xs text-warm-400 block">Phone Contact</span>
                    <a href="tel:+919640888258" className="font-bold text-warm-900 hover:text-saffron-600">
                      +91 9640888258
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <Mail className="w-5 h-5 text-saffron-500 shrink-0" />
                  <div>
                    <span className="text-xs text-warm-400 block">Email Address</span>
                    <a href="mailto:hello@preranamagazine.com" className="font-bold text-warm-900 hover:text-saffron-600">
                      hello@preranamagazine.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp CTA */}
              <div className="mt-8 pt-6 border-t border-warm-100">
                <a
                  href="https://wa.me/919640888258"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  Chat with Us on WhatsApp
                </a>
              </div>
            </div>

            {/* Legal Transparency Card */}
            <div className="bg-amber-50/80 rounded-3xl p-6 border border-amber-200/80 text-xs text-warm-700 space-y-2">
              <div className="font-bold text-warm-900 flex items-center gap-1.5 text-sm mb-1 text-saffron-800">
                <Sparkles className="w-4 h-4" />
                Statutory Registration Info
              </div>
              <p><strong>CIN:</strong> {SITE_CONFIG.legal.cin}</p>
              <p><strong>NITI Aayog Darpan ID:</strong> {SITE_CONFIG.legal.darpanId}</p>
              <p><strong>Incorporation:</strong> Section 8 Non-Profit Company</p>
            </div>
          </div>
        </div>

        {/* FAQ Accordion Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="text-center mb-10">
            <span className="text-xs font-bold text-saffron-600 uppercase tracking-wider">Got Questions?</span>
            <h3 className="text-2xl sm:text-3xl font-bold font-heading text-warm-900 mt-1">
              Frequently Asked Questions
            </h3>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <div
                key={faq.q}
                className="bg-white rounded-2xl border border-saffron-100 overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                  aria-expanded={expandedFaq === idx}
                  aria-controls={`faq-answer-${idx}`}
                  className="w-full p-5 text-left font-bold text-sm sm:text-base text-warm-900 flex items-center justify-between gap-4 hover:bg-cream-50/50 transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <span className="text-saffron-600 font-mono text-lg shrink-0">
                    {expandedFaq === idx ? "−" : "+"}
                  </span>
                </button>

                {expandedFaq === idx && (
                  <div
                    id={`faq-answer-${idx}`}
                    className="px-5 pb-5 text-xs sm:text-sm text-warm-600 leading-relaxed border-t border-warm-100 pt-3"
                  >
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
