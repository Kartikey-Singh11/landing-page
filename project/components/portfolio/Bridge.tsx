'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GraduationCap,
  Brain,
  Briefcase,
  Sparkles,
  BookOpen,
  Award,
  Users,
} from 'lucide-react';

type Phase = {
  id: string;
  index: number;
  period: string;
  title: string;
  subtitle: string;
  icon: typeof GraduationCap;
  accent: 'electric' | 'gold';
  highlights: { icon: typeof GraduationCap; label: string; value: string }[];
};

const phases: Phase[] = [
  {
    id: 'btech',
    index: 0,
    period: '2016 — 2020',
    title: 'B.Tech CSE + Research',
    subtitle: 'Jaypee Institute of Information Technology, Noida',
    icon: GraduationCap,
    accent: 'electric',
    highlights: [
      { icon: BookOpen, label: 'Degree', value: 'B.Tech Computer Science' },
      { icon: Sparkles, label: 'CGPA', value: '7.2 / 10' },
      {
        icon: Award,
        label: 'Publication',
        value: 'Image Forgery Detection (CRC Press, 2025)',
      },
    ],
  },
  {
    id: 'upsc',
    index: 1,
    period: '2021 — 2023',
    title: 'UPSC + Professional Experience',
    subtitle: 'Civil Services prep · IEEE PR Head · eVidyaloka',
    icon: Brain,
    accent: 'gold',
    highlights: [
      { icon: Brain, label: 'UPSC', value: '2 years · 2 attempts' },
      {
        icon: Briefcase,
        label: 'IEEE PR Head',
        value: 'Raised ₹2.5L for Xenith fest',
      },
      {
        icon: Users,
        label: 'eVidyaloka NGO',
        value: 'Taught 42 students over 6 weeks',
      },
    ],
  },
  {
    id: 'mba',
    index: 2,
    period: '2024 — 2026',
    title: 'MBA · General Management',
    subtitle: 'IIM Bodh Gaya — Class of 2026',
    icon: Briefcase,
    accent: 'electric',
    highlights: [
      { icon: GraduationCap, label: 'Program', value: 'MBA, IIM Bodh Gaya' },
      { icon: Award, label: 'Focus', value: 'General Management' },
      { icon: Sparkles, label: 'Direction', value: 'Strategy × Technology × Leadership' },
    ],
  },
];

const accentMap = {
  electric: {
    text: 'text-electric',
    border: 'border-electric',
    bg: 'bg-electric/10',
    glow: 'shadow-[0_0_30px_rgba(0,180,216,0.4)]',
    ring: 'ring-electric/40',
    gradient: 'from-electric to-electric-bright',
  },
  gold: {
    text: 'text-iimgold-bright',
    border: 'border-iimgold-bright',
    bg: 'bg-iimgold/10',
    glow: 'shadow-[0_0_30px_rgba(201,168,76,0.4)]',
    ring: 'ring-iimgold/40',
    gradient: 'from-iimgold to-iimgold-bright',
  },
} as const;

export default function Bridge() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section
      id="bridge"
      className="relative mx-auto max-w-7xl px-6 py-24 sm:px-10 md:py-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7 }}
        className="mb-16 text-center"
      >
        <span className="text-sm font-semibold uppercase tracking-[0.25em] text-electric">
          The Journey
        </span>
        <h2 className="mt-3 text-4xl font-bold sm:text-5xl md:text-6xl">
          A <span className="text-gradient">Bridge</span> Between Three Worlds
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base text-e0e0e0/70 sm:text-lg">
          From engineering research to civil-services discipline to strategic
          management — hover or tap each node to walk the bridge.
        </p>
      </motion.div>

      {/* Desktop: horizontal timeline */}
      <div className="relative hidden md:block">
        {/* Bridge rail */}
        <div className="absolute left-0 right-0 top-[64px] h-[2px] -translate-y-1/2 overflow-hidden rounded-full bg-white/10">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.6, ease: 'easeInOut' }}
            className="h-full w-full origin-left bg-gradient-to-r from-electric via-iimgold-bright to-electric"
          />
        </div>

        <div className="grid grid-cols-3 gap-6">
          {phases.map((phase) => {
            const a = accentMap[phase.accent];
            const isActive = active === phase.index;
            const Icon = phase.icon;
            return (
              <motion.div
                key={phase.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: phase.index * 0.15 }}
                onMouseEnter={() => setActive(phase.index)}
                onMouseLeave={() => setActive((cur) => (cur === phase.index ? null : cur))}
                className="relative flex flex-col items-center"
              >
                {/* Node */}
                <button
                  className={`group relative z-10 flex h-20 w-20 items-center justify-center rounded-full border-2 bg-charcoal-deep transition-all duration-300 ${
                    isActive
                      ? `${a.border} ${a.glow} scale-110`
                      : 'border-white/15 hover:border-white/40'
                  }`}
                >
                  <Icon className={`h-8 w-8 ${isActive ? a.text : 'text-e0e0e0/70'}`} />
                  <span
                    className={`absolute -inset-1 rounded-full ${a.bg} opacity-0 blur-md transition-opacity duration-300 ${
                      isActive ? 'opacity-100' : 'group-hover:opacity-60'
                    }`}
                  />
                </button>

                {/* Period */}
                <span className={`mt-4 text-xs font-semibold uppercase tracking-widest ${a.text}`}>
                  {phase.period}
                </span>

                {/* Detail card */}
                <AnimatePresence mode="wait">
                  {isActive ? (
                    <motion.div
                      key="detail"
                      initial={{ opacity: 0, y: 10, height: 0 }}
                      animate={{ opacity: 1, y: 0, height: 'auto' }}
                      exit={{ opacity: 0, y: -10, height: 0 }}
                      transition={{ duration: 0.35, ease: 'easeOut' }}
                      className="mt-4 w-full overflow-hidden"
                    >
                      <div className={`rounded-2xl border ${a.border}/40 bg-charcoal/80 p-5 backdrop-blur-md`}>
                        <h3 className={`text-lg font-bold ${a.text}`}>{phase.title}</h3>
                        <p className="mt-1 text-sm text-e0e0e0/70">{phase.subtitle}</p>
                        <ul className="mt-4 space-y-3">
                          {phase.highlights.map((h, i) => {
                            const HIcon = h.icon;
                            return (
                              <li key={i} className="flex items-start gap-3 text-sm">
                                <HIcon className={`mt-0.5 h-4 w-4 shrink-0 ${a.text}`} />
                                <span className="text-e0e0e0/85">
                                  <span className="text-e0e0e0/50">{h.label}: </span>
                                  {h.value}
                                </span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="summary"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="mt-4 w-full"
                    >
                      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-center backdrop-blur-sm">
                        <h3 className="text-base font-semibold text-e0e0e0/90">{phase.title}</h3>
                        <p className="mt-2 text-xs text-e0e0e0/50">Hover to reveal details</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Mobile: vertical timeline */}
      <div className="relative md:hidden">
        <div className="absolute bottom-0 left-[39px] top-0 w-[2px] bg-gradient-to-b from-electric via-iimgold-bright to-electric" />
        <div className="space-y-8">
          {phases.map((phase) => {
            const a = accentMap[phase.accent];
            const Icon = phase.icon;
            return (
              <motion.div
                key={phase.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: phase.index * 0.1 }}
                className="relative flex gap-5"
              >
                <div className={`relative z-10 flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-2 ${a.border} bg-charcoal-deep`}>
                  <Icon className={`h-8 w-8 ${a.text}`} />
                </div>
                <div className={`flex-1 rounded-2xl border ${a.border}/40 bg-charcoal/80 p-5 backdrop-blur-md`}>
                  <span className={`text-xs font-semibold uppercase tracking-widest ${a.text}`}>
                    {phase.period}
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-white">{phase.title}</h3>
                  <p className="mt-1 text-sm text-e0e0e0/70">{phase.subtitle}</p>
                  <ul className="mt-3 space-y-2">
                    {phase.highlights.map((h, i) => {
                      const HIcon = h.icon;
                      return (
                        <li key={i} className="flex items-start gap-2 text-xs">
                          <HIcon className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${a.text}`} />
                          <span className="text-e0e0e0/85">
                            <span className="text-e0e0e0/50">{h.label}: </span>
                            {h.value}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
