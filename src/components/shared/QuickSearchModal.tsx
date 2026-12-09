'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowRight, BookOpen, Sparkles, BookMarked, Calendar, FileText } from 'lucide-react';
import { useLiveDailyActivities, useLiveMagazines, useLiveBooks, useLiveActivities, useLiveBlogs } from '@/lib/live-data';
import { MAGAZINES, BOOKS, ACTIVITIES, INITIAL_DAILY_ACTIVITIES } from '@/data';
import { INITIAL_BLOGS } from '@/data/blogs';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export function QuickSearchModal({ isOpen, onClose }: Props) {
  const [query, setQuery] = useState('');

  const daily = useLiveDailyActivities(INITIAL_DAILY_ACTIVITIES);
  const magazines = useLiveMagazines(MAGAZINES);
  const books = useLiveBooks(BOOKS);
  const activities = useLiveActivities(ACTIVITIES);
  const blogs = useLiveBlogs(INITIAL_BLOGS);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const matches: { type: string; title: string; subtitle: string; href: string; badge: string }[] = [];

    daily.forEach((d) => {
      const label = d.word || d.storyTitle || d.factTitle || d.chapterVerse || '';
      const sub = d.meaning || d.moral || d.indiaFactTitle || d.englishMeaning || '';
      if (label.toLowerCase().includes(q) || sub.toLowerCase().includes(q)) {
        matches.push({
          type: 'daily',
          title: label,
          subtitle: sub,
          href: '/daily-learning',
          badge:
            d.type === 'word_of_the_day'
              ? 'Word of Wisdom'
              : d.type === 'moral_story'
              ? 'Moral Story'
              : d.type === 'amazing_fact'
              ? 'Amazing Fact'
              : 'Gita Wisdom',
        });
      }
    });

    magazines.forEach((m) => {
      if (
        m.title.toLowerCase().includes(q) ||
        m.theme.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q)
      ) {
        matches.push({
          type: 'magazine',
          title: m.title,
          subtitle: `Issue #${m.issueNumber} • ${m.theme}`,
          href: `/magazines/${m.slug}`,
          badge: 'Magazine',
        });
      }
    });

    books.forEach((b) => {
      if (b.title.toLowerCase().includes(q) || b.category.toLowerCase().includes(q)) {
        matches.push({
          type: 'book',
          title: b.title,
          subtitle: `${b.category} • ${b.ageGroup}`,
          href: `/books/${b.slug}`,
          badge: 'Free E-Book',
        });
      }
    });

    activities.forEach((a) => {
      if (a.title.toLowerCase().includes(q) || a.category.toLowerCase().includes(q)) {
        matches.push({
          type: 'activity',
          title: a.title,
          subtitle: `${a.category} • ${a.location}`,
          href: `/activities/${a.slug}`,
          badge: 'Program',
        });
      }
    });

    blogs
      .filter((b) => b.status === 'published')
      .forEach((b) => {
        if (b.title.toLowerCase().includes(q) || b.summary.toLowerCase().includes(q)) {
          matches.push({
            type: 'blog',
            title: b.title,
            subtitle: `${b.category} • ${b.readTime}`,
            href: `/blog/${b.slug}`,
            badge: 'Article',
          });
        }
      });

    return matches.slice(0, 8);
  }, [query, daily, magazines, books, activities, blogs]);

  const getIcon = (type: string) => {
    switch (type) {
      case 'daily':
        return <Sparkles className="w-4 h-4 text-diya-600" />;
      case 'magazine':
        return <BookOpen className="w-4 h-4 text-forest-700" />;
      case 'book':
        return <BookMarked className="w-4 h-4 text-forest-700" />;
      case 'activity':
        return <Calendar className="w-4 h-4 text-forest-700" />;
      default:
        return <FileText className="w-4 h-4 text-forest-700" />;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[90] bg-forest-950/60 backdrop-blur-sm flex items-start justify-center p-4 pt-20 sm:pt-28"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Quick site search"
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.16 }}
            className="w-full max-w-xl bg-white rounded-3xl border border-sage-200 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-sage-200 bg-sage-50/60">
              <Search className="w-5 h-5 text-forest-700 shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Words of Wisdom, Stories, Magazines, Books, or Programs..."
                aria-label="Search across all Prerana learning resources"
                className="w-full bg-transparent text-sm text-forest-950 placeholder-warm-500 focus:outline-none font-medium"
              />
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg text-warm-500 hover:text-forest-900 hover:bg-sage-200 cursor-pointer"
                aria-label="Close search modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 max-h-[60vh] overflow-y-auto">
              {!query.trim() ? (
                <div className="space-y-3">
                  <p className="text-[11px] font-bold text-warm-500 uppercase tracking-wider px-1">
                    Popular Student Destinations
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {[
                      { label: 'Word of Wisdom & Stories', href: '/daily-learning' },
                      { label: 'Latest Magazine Issues', href: '/magazines' },
                      { label: 'Prerana Handwriting Pad', href: '/#handwriting' },
                      { label: 'Free E-Book Library', href: '/books' },
                      { label: 'Prerana Akshara Abhyas', href: '/activities/prerana-akshara-abhyas' },
                      { label: 'Women Empowerment Wing', href: '/#women-empowerment' },
                    ].map((quick) => (
                      <Link
                        key={quick.label}
                        href={quick.href}
                        onClick={onClose}
                        className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-ivory-50 hover:bg-sage-100 border border-sage-200 text-xs font-bold text-forest-900 transition-colors"
                      >
                        <span>{quick.label}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-forest-700" />
                      </Link>
                    ))}
                  </div>
                </div>
              ) : results.length === 0 ? (
                <div className="py-10 text-center text-sm text-warm-500">
                  No matches found for &ldquo;<strong className="text-forest-900">{query}</strong>&rdquo;. Try searching <em>Bravery</em>, <em>Dussehra</em>, <em>Handwriting</em>, or <em>Gita</em>.
                </div>
              ) : (
                <div className="space-y-1.5">
                  {results.map((r, i) => (
                    <Link
                      key={`${r.href}-${i}`}
                      href={r.href}
                      onClick={onClose}
                      className="flex items-center justify-between gap-3 p-3 rounded-xl hover:bg-sage-50 border border-transparent hover:border-sage-200 transition-colors group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-xl bg-sage-100 flex items-center justify-center shrink-0">
                          {getIcon(r.type)}
                        </div>
                        <div className="min-w-0">
                          <span className="font-bold text-sm text-forest-950 block truncate group-hover:text-forest-700">
                            {r.title}
                          </span>
                          <span className="text-xs text-warm-500 block truncate">
                            {r.subtitle}
                          </span>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold bg-sage-100 text-forest-800 px-2.5 py-1 rounded-full shrink-0">
                        {r.badge}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
