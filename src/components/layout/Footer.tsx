import Image from 'next/image';
import Link from 'next/link';
import { Mail, Phone, MapPin, Heart, BookOpen, ExternalLink, ShieldCheck, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '@/constants';
import { cn } from '@/lib/utils';

export function Footer() {
  const exploreLinks = [
    { label: 'Latest Magazine (Issue #9)', href: '/magazines' },
    { label: 'Daily Learning & Slokhas', href: '/daily-learning' },
    { label: 'Free E-Books Library', href: '/books' },
    { label: 'Educational Blog & Insights', href: '/blog' },
    { label: 'Activities & Workshops', href: '/activities' },
    { label: 'Young Creators Showcase', href: '/#creators' },
  ];

  const foundationLinks = [
    { label: 'About the Foundation', href: '/about' },
    { label: 'Our Founders & Leadership', href: '/about#team' },
    { label: 'Rural Reading Rooms (RRR)', href: '/about' },
    { label: 'Contact & Office Visit', href: '/contact' },
  ];

  const legalLinks = [
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms of Educational Use', href: '/terms' },
  ];

  return (
    <footer className="w-full bg-warm-950 text-warm-50 border-t border-warm-850">
      {/* Decorative top gradient accent bar */}
      <div className="h-1.5 w-full bg-gradient-to-r from-saffron-500 via-golden-400 to-saffron-500" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          
          {/* Column 1: Brand (Col span 4) */}
          <div className="lg:col-span-4 flex flex-col space-y-5">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-12 h-12 rounded-2xl overflow-hidden border-2 border-saffron-400 bg-white p-0.5 shadow-md shrink-0 group-hover:scale-105 transition-transform">
                <Image 
                  src="/images/prerana-logo.jpeg" 
                  alt="Prerana Logo" 
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <span className="font-bold text-xl text-white tracking-tight flex items-center gap-1.5 leading-none">
                  PRERANA <span className="text-xl">🐯</span>
                </span>
                <span className="text-[11px] font-bold text-golden-400 uppercase tracking-wider block mt-1">
                  Shiksha Foundation
                </span>
              </div>
            </Link>

            <div className="space-y-2">
              <p className="text-sm font-bold text-golden-400 tracking-wider uppercase flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-golden-400 fill-golden-400" />
                Inspire • Explore • Empower
              </p>
              <p className="text-sm text-warm-200 leading-relaxed font-normal">
                A registered Section 8 non-profit empowering children through free digital magazines, community reading rooms, and creative foundational literacy across schools.
              </p>
            </div>

            {/* Social Links & WhatsApp */}
            <div className="flex items-center flex-wrap gap-2.5 pt-2">
              <a 
                href={SITE_CONFIG.social.instagram} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2.5 bg-warm-850 rounded-xl text-warm-200 hover:text-golden-300 hover:bg-warm-800 transition-all border border-warm-800"
                title="Follow us on Instagram"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                <span className="sr-only">Instagram</span>
              </a>

              <a 
                href={SITE_CONFIG.social.whatsapp} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2.5 bg-warm-850 rounded-xl text-emerald-400 hover:text-emerald-300 hover:bg-warm-800 transition-all border border-warm-800 flex items-center gap-1.5 text-xs font-bold"
                title="WhatsApp Us"
              >
                <Phone size={14} />
                <span className="text-emerald-400 font-semibold">Direct Chat</span>
              </a>

              <a 
                href={SITE_CONFIG.social.whatsappChannel || "https://whatsapp.com/channel/0029Vb7L8jxBadmadcRZdK2u"} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2.5 bg-[#25D366]/20 rounded-xl text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all border border-[#25D366]/40 flex items-center gap-1.5 text-xs font-bold"
                title="Join Prerana WhatsApp Channel"
              >
                <ExternalLink size={14} />
                <span>WhatsApp Channel</span>
              </a>
            </div>
          </div>

          {/* Column 2: Explore Links (Col span 3) */}
          <div className="lg:col-span-3 flex flex-col space-y-4">
            <h3 className="text-base font-bold text-white border-b border-warm-800 pb-2.5">
              Digital Publications
            </h3>
            <ul className="flex flex-col space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href}
                    className="text-warm-200 hover:text-golden-300 font-medium text-sm transition-colors flex items-center group"
                  >
                    <span className="text-saffron-400 font-bold mr-2 opacity-75 group-hover:opacity-100">•</span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Foundation Links (Col span 2) */}
          <div className="lg:col-span-2 flex flex-col space-y-4">
            <h3 className="text-base font-bold text-white border-b border-warm-800 pb-2.5">
              Foundation
            </h3>
            <ul className="flex flex-col space-y-3">
              {foundationLinks.map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href}
                    className="text-warm-200 hover:text-golden-300 font-medium text-sm transition-colors flex items-center group"
                  >
                    <span className="text-saffron-400 font-bold mr-2 opacity-75 group-hover:opacity-100">•</span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Legal (Col span 3) */}
          <div className="lg:col-span-3 flex flex-col space-y-4">
            <h3 className="text-base font-bold text-white border-b border-warm-800 pb-2.5">
              Registered Office
            </h3>
            <ul className="flex flex-col space-y-3.5 text-sm text-warm-200">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-saffron-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  3-3-138, 139, Gandhi Nagar,<br />
                  Trunk Road, Khammam,<br />
                  Telangana – 507003
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-saffron-400 shrink-0" />
                <a href="tel:+919640888258" className="hover:text-golden-300 font-semibold transition-colors">
                  +91 9640888258
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-saffron-400 shrink-0" />
                <a href="mailto:hello@preranamagazine.com" className="hover:text-golden-300 font-semibold transition-colors break-all">
                  hello@preranamagazine.com
                </a>
              </li>
              <li className="pt-2 text-xs text-warm-300 border-t border-warm-850 space-y-1">
                <p><strong className="text-white">CIN:</strong> {SITE_CONFIG.legal.cin}</p>
                <p><strong className="text-white">Darpan ID:</strong> {SITE_CONFIG.legal.darpanId}</p>
              </li>
            </ul>
          </div>
          
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-warm-850 bg-black/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-warm-300 text-xs sm:text-sm text-center md:text-left font-medium">
            © 2026 Prerana Shiksha Foundation. All rights reserved. (Section 8 Non-Profit).
          </p>

          <div className="flex items-center gap-6 text-xs sm:text-sm text-warm-300 font-medium">
            {legalLinks.map((l) => (
              <Link key={l.label} href={l.href} className="hover:text-golden-300 transition-colors">
                {l.label}
              </Link>
            ))}
          </div>

          <p className="text-warm-300 text-xs sm:text-sm flex items-center justify-center space-x-1.5 font-medium">
            <span>Made with</span>
            <Heart size={14} className="text-red-500 fill-red-500 animate-pulse mx-1" />
            <span>for children&apos;s education</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
