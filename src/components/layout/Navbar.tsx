'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  ChevronRight,
  ChevronDown,
  BookOpen,
  Sparkles,
  MessageCircle,
  HeartHandshake,
  Search,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { QuickSearchModal } from '@/components/shared/QuickSearchModal';
import { SITE_CONFIG } from '@/constants';
import { useLiveSettings } from '@/lib/live-data';

const DESKTOP_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Daily Learning', href: '/daily-learning' },
  { label: 'Magazines', href: '/magazines' },
  { label: 'E-Books', href: '/books' },
  {
    label: 'Programs',
    href: '/activities',
    children: [
      { label: 'Prerana Handwriting', desc: 'Interactive trace pad & school camps', href: '/#handwriting', icon: '✍️' },
      { label: 'Prerana Akshara Abhyas', desc: 'Mother tongue & national script literacy', href: '/activities/prerana-akshara-abhyas', icon: '📖' },
      { label: 'Women Empowerment Wing', desc: 'Mothers, educators & girl leaders', href: '/#women-empowerment', icon: '🌸' },
      { label: 'All Activities & Workshops', desc: 'Field camps, reading rooms & creative arts', href: '/activities', icon: '🎨' },
      { label: 'Blog & Insights', desc: 'Stories & pedagogy for parents & schools', href: '/blog', icon: '📰' },
    ],
  },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

const MOBILE_TILES = [
  { label: 'Home', href: '/', emoji: '🏠' },
  { label: 'Daily Learning', href: '/daily-learning', emoji: '🌞' },
  { label: 'Magazines', href: '/magazines', emoji: '📖' },
  { label: 'E-Books', href: '/books', emoji: '📚' },
  { label: 'Handwriting', href: '/#handwriting', emoji: '✍️' },
  { label: 'Women Wing', href: '/#women-empowerment', emoji: '🌸' },
  { label: 'Activities', href: '/activities', emoji: '🎨' },
  { label: 'Journal & Blog', href: '/blog', emoji: '📰' },
  { label: 'About Us', href: '/about', emoji: '🌿' },
  { label: 'Contact', href: '/contact', emoji: '✉️' },
];

export function Navbar() {
  const settings = useLiveSettings(SITE_CONFIG);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();

  const whatsappChannelUrl =
    settings.social?.whatsappChannel || 'https://whatsapp.com/channel/0029Vb7L8jxBadmadcRZdK2u';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setIsMobileMenuOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, []);

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-[70] transition-all duration-300',
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-[0_4px_24px_-8px_rgba(14,58,36,0.12)] border-b border-sage-200'
            : 'bg-white/92 backdrop-blur-md border-b border-sage-200/80'
        )}
      >
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-[76px] gap-2">
            {/* Brand Logo & Serif Title */}
            <Link href="/" className="flex items-center gap-2.5 sm:gap-3 z-50 group shrink-0">
              <div className="relative w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden border-2 border-forest-600/35 ring-2 ring-sage-100 shadow-xs bg-white group-hover:scale-105 transition-transform shrink-0">
                <Image
                  src="/images/prerana-logo.jpeg"
                  alt="Prerana Shiksha Foundation Logo"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <span className="font-bold font-heading text-[15px] sm:text-[1.1rem] text-forest-900 tracking-tight leading-none">
                  Prerana Shiksha Foundation
                </span>
                <span className="text-[10px] sm:text-[11px] font-semibold text-forest-700/85 tracking-wide mt-1">
                  {settings.tagline || 'Inspire • Explore • Empower'}
                </span>
              </div>
            </Link>

            {/* Clean Editorial Desktop Navigation */}
            <nav
              ref={dropdownRef}
              aria-label="Main navigation"
              className="hidden lg:flex items-center gap-0.5 xl:gap-1"
            >
              {DESKTOP_LINKS.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== '/' && pathname.startsWith(link.href + '/'));

                if (link.children) {
                  const isOpen = openDropdown === link.label;
                  return (
                    <div
                      key={link.label}
                      className="relative"
                      onMouseEnter={() => setOpenDropdown(link.label)}
                      onMouseLeave={() => setOpenDropdown(null)}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenDropdown(isOpen ? null : link.label)}
                        aria-expanded={isOpen}
                        className={cn(
                          'relative text-[13px] font-semibold transition-all py-2 px-2.5 xl:px-3 rounded-lg whitespace-nowrap flex items-center gap-1 cursor-pointer',
                          isActive || isOpen
                            ? 'text-forest-800 bg-sage-100/80'
                            : 'text-warm-700 hover:text-forest-800 hover:bg-sage-50'
                        )}
                      >
                        <span>{link.label}</span>
                        <ChevronDown className={cn('w-3.5 h-3.5 transition-transform opacity-75', isOpen && 'rotate-180')} />
                        {isActive && (
                          <span className="absolute bottom-0.5 left-3 right-3 h-0.5 rounded-full bg-forest-600" />
                        )}
                      </button>

                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 8, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 8, scale: 0.97 }}
                            transition={{ duration: 0.16 }}
                            className="absolute left-0 top-full pt-2 w-80 z-50"
                          >
                            <div className="bg-white rounded-2xl p-2 shadow-xl border border-sage-200">
                              {link.children.map((sub) => (
                                <Link
                                  key={sub.label}
                                  href={sub.href}
                                  onClick={() => setOpenDropdown(null)}
                                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-sage-50 transition-colors group"
                                >
                                  <span
                                    className="w-8 h-8 rounded-lg bg-sage-100 flex items-center justify-center text-base shrink-0"
                                    aria-hidden="true"
                                  >
                                    {sub.icon}
                                  </span>
                                  <div>
                                    <span className="text-xs font-bold text-forest-900 group-hover:text-forest-700 block">
                                      {sub.label}
                                    </span>
                                    <span className="text-[11px] text-warm-500 font-medium block mt-0.5">
                                      {sub.desc}
                                    </span>
                                  </div>
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={cn(
                      'relative text-[13px] font-semibold transition-all py-2 px-2.5 xl:px-3 rounded-lg whitespace-nowrap',
                      isActive
                        ? 'text-forest-800 font-bold'
                        : 'text-warm-700 hover:text-forest-800 hover:bg-sage-50'
                    )}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-underline"
                        className="absolute bottom-0.5 left-3 right-3 h-[2.5px] rounded-full bg-forest-600"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Action Cluster: Quick Search + Support Us + Daily Drops */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                className="p-2 rounded-lg text-forest-800 bg-sage-100/80 hover:bg-sage-200 border border-sage-200 transition-colors cursor-pointer"
                aria-label="Quick search across Prerana resources"
                title="Search (Ctrl+K)"
              >
                <Search className="w-4 h-4" />
              </button>

              <Link
                href="/#support-mission"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold border border-forest-600/50 text-forest-800 bg-white hover:bg-forest-700 hover:text-white hover:border-forest-700 transition-all whitespace-nowrap"
              >
                <HeartHandshake className="w-3.5 h-3.5" />
                <span>Support Us</span>
              </Link>

              <Link
                href="/daily-learning"
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold btn-forest-primary whitespace-nowrap"
              >
                <Sparkles className="w-3.5 h-3.5 text-diya-300" />
                <span>Daily Drops</span>
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 rounded-xl bg-sage-100 text-forest-900 hover:bg-sage-200 transition-colors z-50 cursor-pointer border border-sage-200"
                aria-expanded={isMobileMenuOpen}
                aria-label="Toggle navigation menu"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6 text-forest-900" />
                ) : (
                  <Menu className="w-6 h-6 text-forest-900" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Full-Height Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[65] lg:hidden bg-gradient-to-b from-ivory-50 via-white to-sage-50 pt-24 px-5 pb-8 overflow-y-auto flex flex-col justify-between"
          >
            <div>
              <div className="px-2 pb-2 mb-3 border-b border-sage-200 text-xs font-bold text-forest-800 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-diya-500" />
                <span>Explore Prerana</span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {MOBILE_TILES.map((link) => {
                  const isActive =
                    pathname === link.href ||
                    (link.href !== '/' && !link.href.startsWith('/#') && pathname.startsWith(link.href + '/'));

                  return (
                    <Link
                      key={link.label}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={cn(
                        'flex items-center justify-between py-3 px-3.5 rounded-xl text-xs sm:text-sm font-bold border transition-all',
                        isActive
                          ? 'bg-forest-700 text-white border-forest-700 shadow-sm'
                          : 'bg-white text-forest-900 border-sage-200 hover:border-forest-400 hover:bg-sage-50'
                      )}
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-base">{link.emoji}</span>
                        <span>{link.label}</span>
                      </span>
                      <ChevronRight
                        className={cn('w-3.5 h-3.5 shrink-0', isActive ? 'text-white' : 'text-forest-500')}
                      />
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="pt-6 border-t border-sage-200 mt-6 space-y-3">
              <a
                href={whatsappChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 rounded-xl bg-[#1F9E4E] hover:bg-[#198541] text-white font-bold text-sm text-center flex items-center justify-center gap-2 shadow-sm"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Join WhatsApp Channel</span>
              </a>
              <Link
                href="/daily-learning"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full py-3.5 px-4 rounded-xl btn-forest-primary font-bold text-sm text-center flex items-center justify-center gap-2"
              >
                <BookOpen className="w-4 h-4" />
                <span>Explore Daily Wisdom &amp; Stories</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <QuickSearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}

export default Navbar;
