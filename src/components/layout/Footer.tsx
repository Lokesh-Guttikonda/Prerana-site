'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Mail, Phone, MapPin, Heart, ExternalLink, Sparkles, ArrowRight, Globe } from 'lucide-react';
import { SITE_CONFIG } from '@/constants';
import { useLiveSettings } from '@/lib/live-data';

export function Footer() {
  const settings = useLiveSettings(SITE_CONFIG);

  const exploreLinks = [
    { label: 'Daily Word, Stories & Facts', href: '/daily-learning' },
    { label: 'Prerana Digital Magazines', href: '/magazines' },
    { label: 'Free E-Books Library', href: '/books' },
    { label: 'Prerana Handwriting Club', href: '/#handwriting' },
    { label: 'School Activities & Camps', href: '/activities' },
    { label: 'Blog & Educational Insights', href: '/blog' },
  ];

  const foundationLinks = [
    { label: 'Women Empowerment Wing', href: '/#women-empowerment' },
    { label: 'Young Creators Wall', href: '/#creators' },
    { label: 'Support & Funding Mission', href: '/#support-mission' },
    { label: 'About the Foundation', href: '/about' },
    { label: 'Our Founders & Leadership', href: '/about#team' },
    { label: 'Contact & Office Visit', href: '/contact' },
  ];

  const legalLinks = [
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms of Service', href: '/terms' },
  ];

  const websiteUrl = settings.url || SITE_CONFIG.url;
  const websiteDisplay = websiteUrl.replace(/^https?:\/\//, '').replace(/\/$/, '');
  const phone = settings.phone || SITE_CONFIG.phone;
  const email = settings.email || SITE_CONFIG.email;
  const street = settings.address?.street || SITE_CONFIG.address.street;
  const city = settings.address?.city || SITE_CONFIG.address.city;
  const state = settings.address?.state || SITE_CONFIG.address.state;
  const zip = settings.address?.zip || SITE_CONFIG.address.zip;
  const instagram = settings.social?.instagram || SITE_CONFIG.social.instagram;
  const whatsappDirect = settings.social?.whatsapp || SITE_CONFIG.social.whatsapp;
  const whatsappChannel = settings.social?.whatsappChannel || SITE_CONFIG.social.whatsappChannel;
  const cin = settings.legal?.cin || SITE_CONFIG.legal.cin;
  const darpanId = settings.legal?.darpanId || SITE_CONFIG.legal.darpanId;

  return (
    <footer className="w-full bg-gradient-to-b from-forest-800 via-forest-900 to-forest-950 text-white border-t border-forest-700/60">
      <div className="h-[3px] w-full bg-gradient-to-r from-diya-500/80 via-forest-400 to-diya-500/80" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-7 xl:gap-9">
          {/* Column 1: Foundation Identity */}
          <div className="lg:col-span-4 flex flex-col space-y-5">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-diya-300/70 bg-white p-0.5 shadow-md shrink-0 group-hover:scale-105 transition-transform">
                <Image
                  src="/images/prerana-logo.jpeg"
                  alt="Prerana Shiksha Foundation Logo"
                  fill
                  className="object-cover rounded-full"
                />
              </div>
              <div>
                <span className="font-bold font-heading text-xl text-white tracking-tight block leading-none">
                  Prerana Shiksha Foundation
                </span>
                <span className="text-[11px] font-semibold text-diya-200 tracking-wide block mt-1.5">
                  Digital Magazine • Rural Literacy • Empowerment
                </span>
              </div>
            </Link>

            <div className="space-y-2.5">
              <p className="text-xs font-bold text-diya-300 tracking-widest uppercase flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-diya-300" />
                {settings.tagline || 'Inspire • Explore • Empower'}
              </p>
              <p className="text-sm text-forest-100/90 leading-relaxed font-normal">
                Empowering curious students (7+ years), parents, and educators across Government and Private schools with daily Words of Wisdom, Moral Picture Stories, Handwriting workshops, Women Empowerment, and free magazines.
              </p>
            </div>

            <div className="flex items-center flex-wrap gap-2.5 pt-1">
              <a
                href={instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-white/10 rounded-xl text-forest-100 hover:text-diya-200 hover:bg-white/15 transition-all border border-white/15"
                title="Follow Prerana on Instagram"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                <span className="sr-only">Instagram</span>
              </a>

              <a
                href={whatsappDirect}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2 bg-white/10 rounded-xl text-forest-50 hover:bg-white/15 transition-all border border-white/15 flex items-center gap-1.5 text-xs font-semibold"
                title="WhatsApp Prerana Team"
              >
                <Phone size={14} className="text-diya-300" />
                <span>Direct WhatsApp</span>
              </a>

              <a
                href={whatsappChannel}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2 bg-white text-forest-900 hover:bg-diya-100 rounded-xl transition-all flex items-center gap-1.5 text-xs font-bold shadow-xs"
                title="Join Prerana WhatsApp Channel"
              >
                <ExternalLink size={13} />
                <span>WhatsApp Channel</span>
              </a>
            </div>
          </div>

          {/* Column 2: Explore Links */}
          <div className="lg:col-span-3 flex flex-col space-y-4">
            <h3 className="text-base font-bold font-heading text-white border-b border-white/15 pb-2.5">
              Publications &amp; Daily Hub
            </h3>
            <ul className="flex flex-col space-y-2.5">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-forest-100/90 hover:text-diya-200 font-medium text-sm transition-colors flex items-center group"
                  >
                    <span className="text-diya-300 font-bold mr-2 opacity-75 group-hover:opacity-100">•</span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Foundation & Initiatives */}
          <div className="lg:col-span-2 flex flex-col space-y-4">
            <h3 className="text-base font-bold font-heading text-white border-b border-white/15 pb-2.5">
              Quick Links
            </h3>
            <ul className="flex flex-col space-y-2.5">
              {foundationLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-forest-100/90 hover:text-diya-200 font-medium text-sm transition-colors flex items-center group"
                  >
                    <span className="text-diya-300 font-bold mr-2 opacity-75 group-hover:opacity-100">•</span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Registered Office & Partner CTA */}
          <div className="lg:col-span-3 flex flex-col space-y-4">
            <h3 className="text-base font-bold font-heading text-white border-b border-white/15 pb-2.5">
              Contact Us
            </h3>
            <ul className="flex flex-col space-y-3 text-sm text-forest-100/90">
              <li className="flex items-start space-x-3">
                <MapPin size={17} className="text-diya-300 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  {street},<br />
                  {city}, {state} – {zip}
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={16} className="text-diya-300 shrink-0" />
                <a href={`tel:${phone.replace(/[^0-9+]/g, '')}`} className="hover:text-diya-200 font-semibold transition-colors">
                  {phone}
                </a>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail size={15} className="text-diya-300 shrink-0" />
                <a
                  href={`mailto:${email}`}
                  className="hover:text-diya-200 font-semibold transition-colors text-[12.5px] xl:text-[13px] tracking-tight break-words min-w-0"
                >
                  {email}
                </a>
              </li>
              <li className="flex items-center space-x-2.5">
                <Globe size={15} className="text-diya-300 shrink-0" />
                <a
                  href={websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-diya-200 font-semibold transition-colors text-[12.5px] xl:text-[13px] tracking-tight break-words min-w-0"
                >
                  {websiteDisplay}
                </a>
              </li>
              <li className="pt-2 text-xs text-forest-200/85 border-t border-white/15 space-y-1">
                <p><strong className="text-white">CIN:</strong> {cin}</p>
                <p><strong className="text-white">Darpan ID:</strong> {darpanId}</p>
              </li>
            </ul>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <Link
                href="/contact"
                className="px-3.5 py-2 rounded-lg bg-white text-forest-900 hover:bg-diya-100 text-xs font-bold transition-colors inline-flex items-center gap-1"
              >
                Volunteer Today
              </Link>
              <Link
                href="/#support-mission"
                className="px-3.5 py-2 rounded-lg border border-white/40 text-white hover:bg-white/10 text-xs font-bold transition-colors inline-flex items-center gap-1"
              >
                Partner With Us <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-forest-950/90">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-forest-200/90 text-xs sm:text-sm text-center md:text-left font-medium">
            © 2026 Prerana Shiksha Foundation • Section 8 Non-Profit NGO • All Rights Reserved.
          </p>

          <div className="flex items-center gap-6 text-xs sm:text-sm text-forest-200/90 font-medium">
            {legalLinks.map((l) => (
              <Link key={l.label} href={l.href} className="hover:text-diya-200 transition-colors">
                {l.label}
              </Link>
            ))}
          </div>

          <p className="text-forest-200/90 text-xs sm:text-sm flex items-center justify-center space-x-1.5 font-medium">
            <span>Crafted with</span>
            <Heart size={13} className="text-diya-400 fill-diya-400 mx-0.5" />
            <span>for curious young minds</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
