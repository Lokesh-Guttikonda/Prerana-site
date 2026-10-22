'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { BookOpen, Users, Sparkles, Download } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatProps {
  end: number;
  label: string;
  suffix?: string;
  icon: React.ElementType;
  delay?: number;
}

function StatItem({ end, label, suffix = "+", icon: Icon, delay = 0 }: StatProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 2000; // 2 seconds
    const frameDuration = 1000 / 60; // 60fps
    const totalFrames = Math.round(duration / frameDuration);
    let frame = 0;

    const timer = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      // easeOutExpo
      const currentCount = Math.round(end * (progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)));
      
      setCount(currentCount);

      if (frame === totalFrames) {
        clearInterval(timer);
        setCount(end);
      }
    }, frameDuration);

    return () => clearInterval(timer);
  }, [end, isInView]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay }}
      className="flex flex-col items-center text-center p-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 shadow-xl"
    >
      <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-4 text-white">
        <Icon className="w-6 h-6" />
      </div>
      <div className="text-4xl md:text-5xl font-bold text-white mb-2 font-heading">
        {count}{suffix}
      </div>
      <div className="text-sm md:text-base text-white/90 font-medium tracking-wide">
        {label}
      </div>
    </motion.div>
  );
}

export function StatsCounter() {
  const stats = [
    {
      end: 9,
      label: 'Magazine Issues Published',
      icon: BookOpen,
      delay: 0.1
    },
    {
      end: 5000,
      label: 'Young Readers Reached',
      icon: Users,
      delay: 0.2
    },
    {
      end: 6,
      label: 'Activities Conducted',
      icon: Sparkles,
      delay: 0.3
    },
    {
      end: 5,
      label: 'E-Books Available',
      icon: Download,
      delay: 0.4
    }
  ];

  return (
    <section className="py-16 md:py-20 relative overflow-hidden bg-gradient-to-r from-saffron-500 via-saffron-600 to-golden-500">
      {/* Decorative background pattern (tiger stripes abstract) */}
      <div 
        className="absolute inset-0 opacity-5 pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c13.866 0 25.366 11.2 26 25 2.2-22.4 20.8-40 43-40 11.046 0 20 8.954 20 20v20c-11.046 0-20-8.954-20-20 0-13.866-11.2-25.366-25-26C52.8 19.8 35.2 38.4 35.2 60.6c0 11.046-8.954 20-20 20H0v-20c11.046 0 20-8.954 20-20 0-13.866-11.2-25.366-25-26z' fill='%23000000' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
          backgroundSize: '40px 40px'
        }}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <StatItem 
              key={index}
              end={stat.end}
              label={stat.label}
              icon={stat.icon}
              delay={stat.delay}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
