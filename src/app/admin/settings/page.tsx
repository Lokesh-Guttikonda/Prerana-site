"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  Settings,
  ShieldCheck,
  Building,
  Save,
  CheckCircle2,
  Sparkles,
  Phone,
  Mail,
  MapPin,
  Globe,
  Heart,
} from "lucide-react";
import { SITE_CONFIG } from "@/constants";

const STORAGE_KEY = "prerana_admin_settings";

export default function AdminSettingsPage() {
  const [successToast, setSuccessToast] = useState(false);

  // Settings State typed as generic strings
  const [cin, setCin] = useState<string>(SITE_CONFIG.legal.cin);
  const [darpanId, setDarpanId] = useState<string>(SITE_CONFIG.legal.darpanId);
  const [phone, setPhone] = useState<string>(SITE_CONFIG.phone);
  const [email, setEmail] = useState<string>(SITE_CONFIG.email);
  const [url, setUrl] = useState<string>(SITE_CONFIG.url);
  const [street, setStreet] = useState<string>(SITE_CONFIG.address.street);
  const [city, setCity] = useState<string>(SITE_CONFIG.address.city);
  const [state, setState] = useState<string>(SITE_CONFIG.address.state);
  const [zip, setZip] = useState<string>(SITE_CONFIG.address.zip);
  const [tagline, setTagline] = useState<string>(SITE_CONFIG.tagline);
  const [foundationTagline, setFoundationTagline] = useState<string>(SITE_CONFIG.foundationTagline);
  const [instagram, setInstagram] = useState<string>(SITE_CONFIG.social.instagram);
  const [whatsappChannel, setWhatsappChannel] = useState<string>(
    SITE_CONFIG.social.whatsappChannel || "https://whatsapp.com/channel/0029Vb7L8jxBadmadcRZdK2u"
  );
  const [fundingHeadline, setFundingHeadline] = useState<string>(SITE_CONFIG.funding.headline);
  const [fundingNotice, setFundingNotice] = useState<string>(SITE_CONFIG.funding.notice);
  const [fundingComingSoonNote, setFundingComingSoonNote] = useState<string>(SITE_CONFIG.funding.comingSoonNote);

  // Load from server and localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const data = JSON.parse(stored);
        if (data.cin || data.legal?.cin) setCin(data.cin || data.legal.cin);
        if (data.darpanId || data.legal?.darpanId) setDarpanId(data.darpanId || data.legal.darpanId);
        if (data.phone) setPhone(data.phone);
        if (data.email) setEmail(data.email);
        if (data.url) setUrl(data.url);
        if (data.street || data.address?.street) setStreet(data.street || data.address.street);
        if (data.city || data.address?.city) setCity(data.city || data.address.city);
        if (data.state || data.address?.state) setState(data.state || data.address.state);
        if (data.zip || data.address?.zip) setZip(data.zip || data.address.zip);
        if (data.tagline) setTagline(data.tagline);
        if (data.foundationTagline) setFoundationTagline(data.foundationTagline);
        if (data.instagram || data.social?.instagram) setInstagram(data.instagram || data.social.instagram);
        if (data.whatsappChannel || data.social?.whatsappChannel) setWhatsappChannel(data.whatsappChannel || data.social.whatsappChannel);
        if (data.fundingHeadline || data.funding?.headline) setFundingHeadline(data.fundingHeadline || data.funding.headline);
        if (data.fundingNotice || data.funding?.notice) setFundingNotice(data.fundingNotice || data.funding.notice);
        if (data.fundingComingSoonNote || data.funding?.comingSoonNote) setFundingComingSoonNote(data.fundingComingSoonNote || data.funding.comingSoonNote);
      }
    } catch (e) {}

    fetch("/api/settings")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.settings) {
          const s = data.settings;
          if (s.legal?.cin) setCin(s.legal.cin);
          if (s.legal?.darpanId) setDarpanId(s.legal.darpanId);
          if (s.phone) setPhone(s.phone);
          if (s.email) setEmail(s.email);
          if (s.url) setUrl(s.url);
          if (s.tagline) setTagline(s.tagline);
          if (s.foundationTagline) setFoundationTagline(s.foundationTagline);
          if (s.address?.street) setStreet(s.address.street);
          if (s.address?.city) setCity(s.address.city);
          if (s.address?.state) setState(s.address.state);
          if (s.address?.zip) setZip(s.address.zip);
          if (s.social?.instagram) setInstagram(s.social.instagram);
          if (s.social?.whatsappChannel) setWhatsappChannel(s.social.whatsappChannel);
          if (s.funding?.headline) setFundingHeadline(s.funding.headline);
          if (s.funding?.notice) setFundingNotice(s.funding.notice);
          if (s.funding?.comingSoonNote) setFundingComingSoonNote(s.funding.comingSoonNote);
        }
      })
      .catch(() => {});
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      cin,
      darpanId,
      phone,
      email,
      url,
      street,
      city,
      state,
      zip,
      tagline,
      foundationTagline,
      instagram,
      whatsappChannel,
      fundingHeadline,
      fundingNotice,
      fundingComingSoonNote,
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      if (typeof window !== "undefined") {
        window.dispatchEvent(new Event("prerana_settings_updated"));
      }
    } catch (e) {}

    fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Save failed");
        setSuccessToast(true);
        setTimeout(() => setSuccessToast(false), 3500);
      })
      .catch(() => {
        alert("Failed to save settings. Please try again.");
      });
  };

  return (
    <div className="space-y-8 max-w-4xl">
      
      {/* Toast */}
      {successToast && (
        <div className="fixed top-6 right-6 z-50 bg-emerald-600 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-2 font-bold text-sm animate-bounce">
          <CheckCircle2 className="w-5 h-5" />
          <span>Foundation Settings Saved Successfully!</span>
        </div>
      )}

      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-saffron-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-saffron-600">
            System & Foundation Configuration
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold font-heading text-warm-900 mt-1">
            Site Settings & Compliance
          </h1>
          <p className="text-xs sm:text-sm text-warm-500">
            Configure contact coordinates, statutory non-profit IDs, and site branding.
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        
        {/* Statutory Compliance Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-saffron-100 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-warm-100">
            <ShieldCheck className="w-5 h-5 text-saffron-600" />
            <h2 className="text-lg font-bold font-heading text-warm-900">
              Statutory Non-Profit & Govt. Registrations
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-warm-700 uppercase mb-1">
                Corporate CIN (Ministry of Corporate Affairs)
              </label>
              <input
                type="text"
                value={cin}
                onChange={(e) => setCin(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-warm-200 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-saffron-400"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-warm-700 uppercase mb-1">
                NITI Aayog NGO Darpan ID
              </label>
              <input
                type="text"
                value={darpanId}
                onChange={(e) => setDarpanId(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-warm-200 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-saffron-400"
              />
            </div>
          </div>
        </div>

        {/* Brand & Slogan */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-golden-100 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-warm-100">
            <Sparkles className="w-5 h-5 text-golden-600" />
            <h2 className="text-lg font-bold font-heading text-warm-900">
              Brand Identity & Slogans
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-warm-700 uppercase mb-1">
                Magazine Tagline
              </label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-golden-400"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-warm-700 uppercase mb-1">
                Foundation Motto
              </label>
              <input
                type="text"
                value={foundationTagline}
                onChange={(e) => setFoundationTagline(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-golden-400"
              />
            </div>
          </div>
        </div>

        {/* Contact Coordinates */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-saffron-100 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-warm-100">
            <MapPin className="w-5 h-5 text-saffron-600" />
            <h2 className="text-lg font-bold font-heading text-warm-900">
              Registered Office & Contact Details
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Phone Contact</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Official Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Official Website Domain / URL</label>
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://www.preranashikshafoundation.com"
              className="w-full px-4 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Street Address</label>
            <input
              type="text"
              value={street}
              onChange={(e) => setStreet(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-warm-700 uppercase mb-1">City</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-warm-700 uppercase mb-1">State</label>
              <input
                type="text"
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Pincode</label>
              <input
                type="text"
                value={zip}
                onChange={(e) => setZip(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Instagram Profile URL</label>
            <input
              type="text"
              value={instagram}
              onChange={(e) => setInstagram(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-warm-700 uppercase mb-1">WhatsApp Channel URL</label>
            <input
              type="text"
              placeholder="https://whatsapp.com/channel/..."
              value={whatsappChannel}
              onChange={(e) => setWhatsappChannel(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
            />
          </div>
        </div>

        {/* Funding & Support Section Configuration (Ready for future donation details!) */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-amber-200 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-warm-100">
            <Heart className="w-5 h-5 text-rose-500" />
            <h2 className="text-lg font-bold font-heading text-warm-900">
              Funding & Sponsorship Section Notice
            </h2>
          </div>
          <p className="text-xs text-warm-500">
            Customize the Funding & Donation banner shown on the public homepage whenever you are ready to share bank/UPI or 80G details.
          </p>

          <div>
            <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Status Badge (e.g. Updating Soon / Bank & 80G Details)</label>
            <input
              type="text"
              value={fundingComingSoonNote}
              onChange={(e) => setFundingComingSoonNote(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Section Headline</label>
            <input
              type="text"
              value={fundingHeadline}
              onChange={(e) => setFundingHeadline(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Contribution / Sponsorship Description</label>
            <textarea
              rows={3}
              value={fundingNotice}
              onChange={(e) => setFundingNotice(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
            />
          </div>
        </div>

        {/* Save Bar */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="py-3.5 px-8 rounded-2xl bg-gradient-to-r from-saffron-500 to-golden-500 hover:from-saffron-600 hover:to-golden-600 text-white font-bold text-sm shadow-warm flex items-center gap-2 active:scale-95 transition-all cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save All Configuration</span>
          </button>
        </div>

      </form>
    </div>
  );
}
