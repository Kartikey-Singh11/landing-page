'use client';

import { motion } from 'framer-motion';
import { GraduationCap, School, Building2 } from 'lucide-react';

type Edu = {
  id: string;
  institution: string;
  degree: string;
  period: string;
  detail: string;
  metric: string;
  icon: typeof GraduationCap;
  accent: 'electric' | 'gold';
};

const education: Edu[] = [
  {
    id: 'iim',
    institution: 'IIM Bodh Gaya',
    degree: 'MBA — General Management',
    period: '2024 — 2026',
    detail:
      'Indian Institute of Management Bodh Gaya. Focusing on strategy, leadership, and technology-driven decision making.',
    metric: 'Class of 2026',
    icon: Building2,
    accent: 'gold',
  },
  {
    id: 'jiit',
    institution: 'Jaypee Institute of Information Technology',
    degree: 'B.Tech — Computer Science & Engineering',
    period: '2016 — 2020',
    detail:
      'Foundation in computer science, algorithms, and research — culminating in a CRC Press publication on Image Forgery Detection.',
    metric: 'CGPA 7.2 / 10',
    icon: GraduationCap,
    accent: 'electric',
  },
  {
    id: 'dps',
    institution: 'Delhi Public School',
    degree: 'Secondary & Senior Secondary',
    period: 'Class X & XII',
    detail:
      'Strong academic foundation with top-tier performance across both secondary and senior secondary levels.',
    metric: 'XII: 91.47% · X: 10/10 CGPA',
    icon: School,
    accent: 'electric',
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="relative mx-auto max-w-7xl px-6 py-24 sm:px-10 md:py-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7 }}
        className="mb-16 text-center"
      >
        <span className="text-sm font-semibold uppercase tracking-[0.25em] text-iimgold-bright">
          Academic Foundation
        </span>
        <h2 className="mt-3 text-4xl font-bold sm:text-5xl md:text-6xl">
          <span className="text-gradient">Education</span>
        </h2>
      </motion.div>

      <div className="space-y-6">
        {education.map((edu, i) => {
          const Icon = edu.icon;
          const isGold = edu.accent === 'gold';
          return (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative overflow-hidden rounded-2xl border bg-charcoal/60 p-6 backdrop-blur-md transition-colors duration-300 sm:p-8 ${
                isGold ? 'border-iimgold/25' : 'border-electric/25'
              }`}
            >
              <div
                className={`pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full opacity-15 blur-3xl ${
                  isGold ? 'bg-iimgold-bright' : 'bg-electric'
                }`}
              />
              <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
                <div
                  className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl ${
                    isGold
                      ? 'bg-iimgold/15 text-iimgold-bright'
                      : 'bg-electric/15 text-electric'
                  }`}
                >
                  <Icon className="h-8 w-8" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="text-xl font-bold text-white sm:text-2xl">
                      {edu.institution}
                    </h3>
                    <span
                      className={`rounded-full border px-3 py-0.5 text-xs font-medium ${
                        isGold
                          ? 'border-iimgold/30 text-iimgold-bright'
                          : 'border-electric/30 text-electric'
                      }`}
                    >
                      {edu.period}
                    </span>
                  </div>
                  <p
                    className={`mt-1 text-sm font-semibold ${
                      isGold ? 'text-iimgold-bright' : 'text-electric'
                    }`}
                  >
                    {edu.degree}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-e0e0e0/70">
                    {edu.detail}
                  </p>
                </div>
                <div className="shrink-0 sm:text-right">
                  <div
                    className={`inline-block rounded-lg border px-4 py-2 text-sm font-bold ${
                      isGold
                        ? 'border-iimgold/30 text-iimgold-bright'
                        : 'border-electric/30 text-electric'
                    }`}
                  >
                    {edu.metric}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
