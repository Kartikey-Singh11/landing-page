'use client';

import { motion } from 'framer-motion';
import {
  FlaskConical,
  Trophy,
  HeartHandshake,
  Mountain,
  ArrowUpRight,
} from 'lucide-react';
import TiltCard from './TiltCard';

type Highlight = {
  id: string;
  title: string;
  tag: string;
  description: string;
  bullets: string[];
  icon: typeof FlaskConical;
  accent: 'electric' | 'gold';
};

const highlights: Highlight[] = [
  {
    id: 'research',
    title: 'Research & Publication',
    tag: 'CRC Press · 2025',
    description:
      'Co-authored a research chapter on Image Forgery Detection, published by CRC Press (Taylor & Francis Group).',
    bullets: [
      'Image Forgery Detection techniques',
      'CRC Press / Taylor & Francis Group',
      'Bridges CS fundamentals with real-world security',
    ],
    icon: FlaskConical,
    accent: 'electric',
  },
  {
    id: 'sponsorship',
    title: 'Sponsorship & Leadership',
    tag: 'IEEE PR Head',
    description:
      'Led sponsorship outreach as IEEE PR Head, raising ₹2.5 lakhs for Xenith — the flagship college fest.',
    bullets: [
      '₹2.5L+ sponsorship raised',
      'Led PR & outreach for IEEE',
      'Xenith fest flagship event',
    ],
    icon: Trophy,
    accent: 'gold',
  },
  {
    id: 'mentorship',
    title: 'Mentorship & Volunteering',
    tag: 'eVidyaloka NGO',
    description:
      'Volunteered with eVidyaloka NGO, teaching 42 underprivileged students over 6 weeks.',
    bullets: [
      '42 students taught',
      '6-week teaching program',
      'Education for the underprivileged',
    ],
    icon: HeartHandshake,
    accent: 'electric',
  },
  {
    id: 'upsc',
    title: 'UPSC Journey',
    tag: '2 years · 2 attempts',
    description:
      'Two years of disciplined Civil Services preparation — forging analytical rigor, resilience, and strategic thinking.',
    bullets: [
      'Analytical & policy-driven thinking',
      'Discipline & resilience under pressure',
      'Foundation for strategic leadership',
    ],
    icon: Mountain,
    accent: 'gold',
  },
];

export default function Highlights() {
  return (
    <section
      id="highlights"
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
          Experience & Leadership
        </span>
        <h2 className="mt-3 text-4xl font-bold sm:text-5xl md:text-6xl">
          Highlights That <span className="text-gradient">Define</span> the Journey
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base text-e0e0e0/70 sm:text-lg">
          Tilt your cursor over each card to explore.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map((h, i) => {
          const Icon = h.icon;
          const isGold = h.accent === 'gold';
          return (
            <motion.div
              key={h.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <TiltCard className="h-full rounded-2xl">
                <div
                  className={`relative h-full overflow-hidden rounded-2xl border bg-charcoal/70 p-6 backdrop-blur-md transition-colors duration-300 ${
                    isGold ? 'border-iimgold/25' : 'border-electric/25'
                  }`}
                  style={{ transform: 'translateZ(40px)' }}
                >
                  {/* glow */}
                  <div
                    className={`pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-20 blur-3xl ${
                      isGold ? 'bg-iimgold-bright' : 'bg-electric'
                    }`}
                  />
                  <div className="relative flex items-start justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                        isGold
                          ? 'bg-iimgold/15 text-iimgold-bright'
                          : 'bg-electric/15 text-electric'
                      }`}
                      style={{ transform: 'translateZ(60px)' }}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <ArrowUpRight
                      className={`h-5 w-5 ${
                        isGold ? 'text-iimgold-bright/70' : 'text-electric/70'
                      }`}
                    />
                  </div>

                  <div className="relative mt-5" style={{ transform: 'translateZ(50px)' }}>
                    <span
                      className={`text-[10px] font-semibold uppercase tracking-widest ${
                        isGold ? 'text-iimgold-bright' : 'text-electric'
                      }`}
                    >
                      {h.tag}
                    </span>
                    <h3 className="mt-2 text-xl font-bold text-white">{h.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-e0e0e0/70">
                      {h.description}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {h.bullets.map((b, bi) => (
                        <li
                          key={bi}
                          className="flex items-center gap-2 text-xs text-e0e0e0/60"
                        >
                          <span
                            className={`h-1 w-1 rounded-full ${
                              isGold ? 'bg-iimgold-bright' : 'bg-electric'
                            }`}
                          />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
