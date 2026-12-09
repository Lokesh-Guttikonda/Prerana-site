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
  Globe,
} from "lucide-react";
import { SITE_CONFIG } from "@/constants";
import { saveLead } from "@/lib/leads";
import { useLiveSettings } from "@/lib/live-data";
import { SectionHeading } from "@/components/ui/SectionHeading";

const FAQS = [
  {
    q: "Are Prerana Digital Magazines and E-Books completely free?",
    a: "Yes! All digital editions of Prerana Magazine and our children's storybooks are 100% free to read online and download as PDFs for personal, educational, and classroom use.",
  },
  {
    q: "How often is Prerana Magazine published?",
    a: "Prerana Digital Children's Magazine publishes monthly with themed cultural stories, home science experiments, moral fables, and student art creations.",
  },
  {
    q: "How can our school request a Prerana Handwriting camp or Rural Reading Room?",
    a: "Schools, teachers, and community educators can submit a request using the form on this page or message our team directly via WhatsApp.",
  },
  {
    q: "Can children submit their own stories, poems, and drawings?",
    a: "Absolutely! We love showcasing original poems, short stories, drawings, and science ideas in our monthly Young Creators Corner. Send entries via our website at preranashikshafoundation.com or email hello@preranashikshafoundation.com.",
  },
  {
    q: "Are your programs designed for both Government and Private schools?",
    a: "Yes! All Prerana daily drops, handwriting programs, Akshara Abhyas drives, and digital magazines are crafted inclusively for Government and Private school learners aged 7+.",
  },
  {
    q: "Can organizations collaborate with Prerana Shiksha Foundation for CSR initiatives?",
    a: "Yes, Prerana Shiksha Foundation is a registered Section 8 Non-Profit Company eligible for CSR literacy initiatives, school library kits, and community empowerment partnerships.",
  },
  {
    q: "Is Prerana Shiksha Foundation a registered non-profit?",
    a: "Yes, incorporated under Section 8 of the Companies Act, Govt of India (CIN: U85499TS2026NPL215194) and registered with NITI Aayog NGO Darpan (ID: TS/2026/1087377).",
  },
];

export function ContactPageClient() {
  const settings = useLiveSettings(SITE_CONFIG);
  const websiteUrl = settings.url || SITE_CONFIG.url;
  const websiteDisplay = websiteUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const phone = settings.phone || SITE_CONFIG.phone;
  const email = settings.email || SITE_CONFIG.email;
  const street = settings.address?.street || SITE_CONFIG.address.street;
  const city = settings.address?.city || SITE_CONFIG.address.city;
  const state = settings.address?.state || SITE_CONFIG.address.state;
  const zip = settings.address?.zip || SITE_CONFIG.address.zip;
  const whatsappUrl = settings.social?.whatsapp || SITE_CONFIG.social.whatsapp;
  const cin = settings.legal?.cin || SITE_CONFIG.legal.cin;
  const darpanId = settings.legal?.darpanId || SITE_CONFIG.legal.darpanId;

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
    <div className="pt-28 pb-24 bg-gradient-to-b from-sage-100/70 via-ivory-50 to-ivory-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          as="h1"
          badge="Connect With Us"
          title="We'd Love to Hear From You"
          subtitle="Questions about our magazines, school handwriting camps, Rural Reading Rooms, or volunteering? Reach out directly."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-20 mt-6">
          {/* Contact Form */}
          <div className="lg:col-span-7 botanical-card p-6 sm:p-10 bg-white">
            <h2 className="text-2xl font-bold font-heading text-forest-950 mb-2">
              Send a Message to the Prerana Team
            </h2>
            <p className="text-xs sm:text-sm text-warm-500 mb-7">
              Complete the form below and our team will reply within 24–48 hours.
            </p>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-sage-50 border border-forest-300 text-center">
                <CheckCircle2 className="w-12 h-12 text-forest-700 mx-auto mb-3" />
                <h3 className="text-xl font-bold text-forest-950 mb-1">Message Sent Successfully!</h3>
                <p className="text-sm text-forest-800">
                  Thank you for connecting with Prerana Shiksha Foundation. Our team will get back to you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-bold text-forest-900 uppercase mb-1">
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="e.g. Srinivas Rao"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-sage-200 bg-ivory-50 focus:outline-none focus:ring-2 focus:ring-forest-600 text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-bold text-forest-900 uppercase mb-1">
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      placeholder="+91 96408 88258"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-sage-200 bg-ivory-50 focus:outline-none focus:ring-2 focus:ring-forest-600 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-bold text-forest-900 uppercase mb-1">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="you@example.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-sage-200 bg-ivory-50 focus:outline-none focus:ring-2 focus:ring-forest-600 text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-topic" className="block text-xs font-bold text-forest-900 uppercase mb-1">
                      Inquiry Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={formState.subject}
                      onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-sage-200 bg-ivory-50 focus:outline-none focus:ring-2 focus:ring-forest-600 text-sm"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Magazine Subscription / Contribution">Magazine Contribution</option>
                      <option value="Request Rural Reading Room">Request Rural Reading Room</option>
                      <option value="School Workshop Partnership">School Workshop / Handwriting</option>
                      <option value="Volunteering / Mentorship">Volunteering &amp; Women Circles</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-bold text-forest-900 uppercase mb-1">
                    Your Message *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    placeholder="Tell us how we can collaborate or support your school..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-sage-200 bg-ivory-50 focus:outline-none focus:ring-2 focus:ring-forest-600 text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl btn-forest-primary font-bold text-sm sm:text-base flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Right Office Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="botanical-card p-6 sm:p-8 bg-white">
              <h3 className="text-xl font-bold font-heading text-forest-950 mb-6 flex items-center gap-2">
                <Building className="w-5 h-5 text-forest-700" />
                Registered Office
              </h3>

              <div className="space-y-5 text-sm text-warm-700">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-forest-700 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-forest-950">Prerana Shiksha Foundation</strong>
                    <span>{street},</span>
                    <br />
                    <span>{city}, {state} – {zip}, India</span>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <Phone className="w-5 h-5 text-forest-700 shrink-0" />
                  <div>
                    <span className="text-xs text-warm-500 block">Phone Contact</span>
                    <a href={`tel:${phone.replace(/[^0-9+]/g, "")}`} className="font-bold text-forest-950 hover:text-forest-700">
                      {phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <Mail className="w-5 h-5 text-forest-700 shrink-0" />
                  <div>
                    <span className="text-xs text-warm-500 block">Email Address</span>
                    <a href={`mailto:${email}`} className="font-bold text-forest-950 hover:text-forest-700 break-all">
                      {email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <Globe className="w-5 h-5 text-forest-700 shrink-0" />
                  <div>
                    <span className="text-xs text-warm-500 block">Official Website</span>
                    <a
                      href={websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-forest-950 hover:text-forest-700 break-all"
                    >
                      {websiteDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-sage-100">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3.5 px-4 rounded-xl bg-[#1F9E4E] hover:bg-[#198541] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  Chat with Us on WhatsApp
                </a>
              </div>
            </div>

            <div className="bg-sage-100/90 rounded-3xl p-6 border border-sage-200 text-xs text-warm-700 space-y-2">
              <div className="font-bold text-forest-950 flex items-center gap-1.5 text-sm mb-1">
                <Sparkles className="w-4 h-4 text-diya-500" />
                Statutory Registration Info
              </div>
              <p><strong>CIN:</strong> {cin}</p>
              <p><strong>NITI Aayog Darpan ID:</strong> {darpanId}</p>
              <p><strong>Incorporation:</strong> Section 8 Non-Profit Company</p>
            </div>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-xs font-bold text-forest-700 uppercase tracking-wider">Got Questions?</span>
            <h3 className="text-2xl sm:text-3xl font-bold font-heading text-forest-950 mt-1">
              Frequently Asked Questions
            </h3>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <div
                key={faq.q}
                className="bg-white rounded-2xl border border-sage-200 overflow-hidden shadow-2xs"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                  aria-expanded={expandedFaq === idx}
                  aria-controls={`faq-answer-${idx}`}
                  className="w-full p-5 text-left font-bold text-sm sm:text-base text-forest-950 flex items-center justify-between gap-4 hover:bg-sage-50 transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <span className="text-forest-700 font-mono text-lg shrink-0">
                    {expandedFaq === idx ? "−" : "+"}
                  </span>
                </button>

                {expandedFaq === idx && (
                  <div
                    id={`faq-answer-${idx}`}
                    className="px-5 pb-5 text-xs sm:text-sm text-warm-600 leading-relaxed border-t border-sage-100 pt-3"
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
