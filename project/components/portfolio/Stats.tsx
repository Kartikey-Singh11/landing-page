'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { IndianRupee, Users, Clock, BookMarked } from 'lucide-react';

type Stat = {
  id: string;
  prefix?: string;
  suffix?: string;
  value: number;
  decimals?: number;
  label: string;
  context: string;
  icon: typeof IndianRupee;
  accent: 'electric' | 'gold';
};

const stats: Stat[] = [
  {
    id: 'sponsorship',
    prefix: '₹',
    suffix: 'L',
    value: 2.5,
    decimals: 1,
    label: 'Sponsorship Raised',
    context: 'Led sponsorship outreach as IEEE PR Head for Xenith, the flagship college fest.',
    icon: IndianRupee,
    accent: 'gold',
  },
  {
    id: 'students',
    value: 42,
    label: 'Students Taught',
    context: 'Volunteered with eVidyaloka NGO, teaching underprivileged students over 6 weeks.',
    icon: Users,
    accent: 'electric',
  },
  {
    id: 'upsc',
    value: 2,
    suffix: ' yrs',
    label: 'UPSC Preparation',
    context: 'Two years and two attempts at Civil Services — building analytical rigor and resilience.',
    icon: Clock,
    accent: 'gold',
  },
  {
    id: 'publication',
    value: 1,
    label: 'CRC Press Publication',
    context: 'Co-authored a research chapter on Image Forgery Detection (Taylor & Francis, 2025).',
    icon: BookMarked,
    accent: 'electric',
  },
];

function useCountUp(target: number, decimals = 0, duration = 1800, start = false) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(target * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
      else setVal(target);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, start]);
  return decimals > 0 ? val.toFixed(decimals) : Math.round(val).toString();
}

function StatCard({ stat, start }: { stat: Stat; start: boolean }) {
  const display = useCountUp(stat.value, stat.decimals ?? 0, 1800, start);
  const Icon = stat.icon;
  const isGold = stat.accent === 'gold';
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6 }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-charcoal/60 p-6 text-center backdrop-blur-md transition-all duration-300 hover:border-white/25 hover:bg-charcoal/80"
    >
      <div
        className={`pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-20 blur-2xl transition-opacity duration-300 group-hover:opacity-40 ${
          isGold ? 'bg-iimgold-bright' : 'bg-electric'
        }`}
      />
      <div
        className={`mx-auto flex h-12 w-12 items-center justify-center rounded-xl ${
          isGold ? 'bg-iimgold/15 text-iimgold-bright' : 'bg-electric/15 text-electric'
        }`}
      >
        <Icon className="h-6 w-6" />
      </div>
      <div className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
        <span className={isGold ? 'text-gradient-gold' : 'text-gradient-blue'}>
          {stat.prefix}
          {display}
          {stat.suffix}
        </span>
      </div>
      <div className="mt-2 text-sm font-semibold uppercase tracking-wider text-e0e0e0/90">
        {stat.label}
      </div>
      <p className="mt-3 text-xs leading-relaxed text-e0e0e0/55">{stat.context}</p>
    </motion.div>
  );
}

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="stats" ref={ref} className="relative mx-auto max-w-7xl px-6 py-24 sm:px-10 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7 }}
        className="mb-14 text-center"
      >
        <span className="text-sm font-semibold uppercase tracking-[0.25em] text-iimgold-bright">
          By the Numbers
        </span>
        <h2 className="mt-3 text-4xl font-bold sm:text-5xl md:text-6xl">
          Key <span className="text-gradient">Achievements</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <StatCard key={s.id} stat={s} start={inView} />
        ))}
      </div>
    </section>
  );
}
