'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight, BookOpen, Sparkles, MessageCircle } from 'lucide-react';
import { NAV_LINKS } from '@/constants';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const navLinksVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.08,
        duration: 0.25,
      },
    }),
  };

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-saffron-100'
            : 'bg-white/80 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none'
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo & Brand */}
            <Link href="/" className="flex items-center gap-3 z-50 group">
              <div className="relative w-10 h-10 md:w-12 md:h-12 rounded-2xl overflow-hidden border-2 border-saffron-300 shadow-sm bg-white p-0.5 group-hover:scale-105 transition-transform shrink-0">
                <Image
                  src="/images/prerana-logo.jpeg"
                  alt="Prerana Logo"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg md:text-xl text-warm-900 tracking-tight flex items-center gap-1.5 leading-none">
                  PRERANA <span aria-hidden="true" className="text-lg">🐯</span>
                </span>
                <span className="text-[10px] md:text-[11px] font-semibold text-saffron-700 uppercase tracking-wider mt-0.5">
                  Shiksha Foundation
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-7">
              {NAV_LINKS.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== '/' && pathname.startsWith(link.href + '/'));
                
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={cn(
                      'relative text-sm font-bold transition-all py-1 px-1.5 hover:text-saffron-600',
                      isActive ? 'text-saffron-600' : 'text-warm-700'
                    )}
                  >
                    {link.label}
                    {isActive && (
                      <motion.div
                        layoutId="navbar-indicator"
                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-saffron-500 to-golden-500 rounded-full"
                        transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Side Desktop CTA Action */}
            <div className="hidden sm:flex items-center gap-3">
              <a
                href="https://whatsapp.com/channel/0029Vb7L8jxBadmadcRZdK2u"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-[#25D366]/10 text-[#128C7E] hover:bg-[#25D366] hover:text-white border border-[#25D366]/30 transition-all shadow-xs"
                title="Join Prerana WhatsApp Channel"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-current" />
                <span className="hidden xl:inline">WhatsApp Channel</span>
              </a>

              <Button
                asChild
                size="sm"
                className="font-bold text-xs rounded-xl shadow-sm bg-gradient-to-r from-saffron-500 to-golden-500 hover:from-saffron-600 hover:to-golden-600 text-white"
              >
                <Link href="/magazines">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Explore Magazines</span>
                </Link>
              </Button>
            </div>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={toggleMenu}
              className="lg:hidden p-2 -mr-2 text-warm-800 hover:bg-warm-100 rounded-xl transition-colors z-50"
              aria-expanded={isMobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-warm-900" />
              ) : (
                <Menu className="w-6 h-6 text-warm-900" />
              )}
            </button>
          </div>
        </div>

        {/* Gradient Bottom Accent Line */}
        <div className="h-[2px] w-full bg-gradient-to-r from-saffron-400 via-golden-400 to-saffron-500 opacity-90" />
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 lg:hidden bg-gradient-to-b from-white via-cream-50 to-golden-50/80 pt-24 px-6 pb-8 overflow-y-auto flex flex-col justify-between"
          >
            <div className="flex flex-col gap-2">
              <div className="px-3 pb-2 mb-2 border-b border-warm-200/80 text-xs font-bold text-warm-500 uppercase tracking-wider">
                Explore Prerana
              </div>
              {NAV_LINKS.map((link, i) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== '/' && pathname.startsWith(link.href + '/'));
                
                return (
                  <motion.div
                    custom={i}
                    variants={navLinksVariants}
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    key={link.label}
                  >
                    <Link
                      href={link.href}
                      className={cn(
                        'flex items-center justify-between py-3.5 px-4 rounded-2xl text-base font-bold transition-all',
                        isActive
                          ? 'bg-gradient-to-r from-saffron-500 to-golden-500 text-white shadow-md'
                          : 'text-warm-800 hover:bg-warm-100/70'
                      )}
                    >
                      <span>{link.label}</span>
                      <ChevronRight
                        className={cn(
                          'w-4 h-4',
                          isActive ? 'text-white' : 'text-warm-400'
                        )}
                      />
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            {/* Mobile Footer CTAs */}
            <div className="pt-6 border-t border-warm-200 mt-6 space-y-3">
              <a
                href="https://whatsapp.com/channel/0029Vb7L8jxBadmadcRZdK2u"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-2xl bg-[#25D366] text-white font-bold text-sm text-center flex items-center justify-center gap-2 shadow-sm"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                Join Prerana WhatsApp Channel
              </a>
              <Link
                href="/magazines"
                className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-saffron-500 to-golden-500 text-white font-bold text-sm text-center flex items-center justify-center gap-2 shadow-warm"
              >
                <BookOpen className="w-4 h-4" />
                Read Latest Magazine Editions
              </Link>
              <div className="text-center text-[11px] text-warm-500 font-medium">
                Prerana Shiksha Foundation • Khammam, Telangana
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
