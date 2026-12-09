'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { BookOpen, Users, Sparkles, Sun } from 'lucide-react';
import { MAGAZINES, ACTIVITIES, INITIAL_DAILY_ACTIVITIES } from '@/data';
import { useLiveMagazines, useLiveActivities, useLiveDailyActivities } from '@/lib/live-data';

interface StatProps {
  end: number;
  title: string;
  subtitle: string;
  suffix?: string;
  icon: React.ElementType;
  delay?: number;
}

function StatCard({ end, title, subtitle, suffix = '+', icon: Icon, delay = 0 }: StatProps) {
  const [count, setCount] = useState(end);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-20px' });
  const animatedRef = useRef(false);

  useEffect(() => {
    setCount(end);
  }, [end]);

  useEffect(() => {
    if (!isInView || animatedRef.current || end <= 0) return;
    animatedRef.current = true;

    const startVal = Math.max(0, Math.floor(end * 0.72));
    const duration = 550;
    const frameDuration = 1000 / 60;
    const totalFrames = Math.max(1, Math.round(duration / frameDuration));
    let frame = 0;

    const timer = setInterval(() => {
      frame++;
      const progress = Math.min(1, frame / totalFrames);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(startVal + (end - startVal) * eased));
      if (frame >= totalFrames) {
        clearInterval(timer);
        setCount(end);
      }
    }, frameDuration);

    return () => clearInterval(timer);
  }, [end, isInView]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 14 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
      transition={{ duration: 0.4, delay }}
      className="bg-white rounded-2xl p-5 sm:p-6 border border-forest-600/12 shadow-[0_8px_24px_-6px_rgba(15,38,26,0.08)] hover:shadow-[0_14px_30px_-8px_rgba(21,83,46,0.16)] transition-all flex items-center gap-4 group"
    >
      <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-forest-700 group-hover:bg-forest-600 text-white flex items-center justify-center shrink-0 shadow-xs transition-colors">
        <Icon className="w-6 h-6 text-white" />
      </div>

      <div className="min-w-0">
        <div className="text-2xl sm:text-3xl font-bold font-heading text-forest-950 leading-none tabular-nums">
          {count.toLocaleString()}{suffix}
        </div>
        <div className="text-sm font-bold text-forest-900 mt-1 leading-snug">
          {title}
        </div>
        <div className="text-xs text-warm-500 font-medium mt-0.5 leading-snug">
          {subtitle}
        </div>
      </div>
    </motion.div>
  );
}

export function StatsCounter() {
  const magazines = useLiveMagazines(MAGAZINES);
  const activities = useLiveActivities(ACTIVITIES);
  const daily = useLiveDailyActivities(INITIAL_DAILY_ACTIVITIES);

  const highestIssue = magazines.reduce((max, m) => Math.max(max, m.issueNumber || 0), 0);

  const stats = [
    {
      end: 5000,
      title: 'Young Readers',
      subtitle: 'Across 150+ schools & homes',
      icon: Users,
      delay: 0.04,
    },
    {
      end: Math.max(highestIssue, magazines.length),
      title: 'Magazine Editions',
      subtitle: 'Monthly bilingual publications',
      icon: BookOpen,
      delay: 0.08,
    },
    {
      end: activities.length,
      title: 'Field Programs',
      subtitle: 'Handwriting, Akshara & Camps',
      icon: Sparkles,
      delay: 0.12,
    },
    {
      end: daily.length,
      title: 'Daily Learning Cards',
      subtitle: 'Words, Moral Stories & Facts',
      icon: Sun,
      delay: 0.16,
    },
  ];

  return (
    <section className="py-10 md:py-12 bg-sage-200/80 border-y border-sage-300/75 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {stats.map((s) => (
            <StatCard key={s.title} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default StatsCounter;
