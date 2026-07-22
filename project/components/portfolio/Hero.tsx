'use client';

import { motion } from 'framer-motion';
import {
  Download,
  CalendarDays,
  FlaskConical,
  ArrowDown,
  Linkedin,
  Mail,
  Phone,
} from 'lucide-react';
import TypingText from './TypingText';

const phrases = [
  'Researcher.',
  'Strategist.',
  'MBA Candidate.',
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-24 pb-16 sm:px-10"
    >
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto flex max-w-5xl flex-col items-center text-center"
      >
        {/* Eyebrow */}
        <motion.div
          variants={item}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wide text-e0e0e0 backdrop-blur-sm sm:text-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-electric opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-electric" />
          </span>
          IIM Bodh Gaya · MBA Class of 2026
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={item}
          className="text-6xl font-bold tracking-tight sm:text-7xl md:text-8xl lg:text-9xl"
        >
          <span className="text-gradient">Kartikey</span>
        </motion.h1>

        {/* Typing tagline */}
        <motion.div
          variants={item}
          className="mt-6 h-10 text-2xl font-semibold text-e0e0e0 sm:text-3xl md:text-4xl"
        >
          <TypingText phrases={phrases} />
        </motion.div>

        {/* Bio */}
        <motion.p
          variants={item}
          className="mt-8 max-w-2xl text-base text-e0e0e0/80 sm:text-lg md:text-xl"
        >
          B.Tech CSE <span className="text-electric">|</span> IIM Bodh Gaya{' '}
          <span className="text-electric">|</span> Published Researcher{' '}
          <span className="text-electric">|</span> Former UPSC Aspirant
        </motion.p>

        {/* Sub-tagline */}
        <motion.p
          variants={item}
          className="mt-4 max-w-2xl text-sm text-e0e0e0/60 sm:text-base"
        >
          Bridging AI, Strategy, and Resilience — a tech-enabled leader forged by UPSC discipline.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={item}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:gap-5"
        >
          <a
            href="#resume"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-electric to-iimgold-bright px-7 py-3.5 text-sm font-semibold text-charcoal-deep shadow-[0_0_25px_rgba(0,180,216,0.35)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(0,180,216,0.6)]"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-iimgold-bright to-electric transition-transform duration-500 group-hover:translate-x-0" />
            <Download className="relative h-4 w-4" />
            <span className="relative">Download Resume</span>
          </a>

          <a
            href="mailto:kartikey.2028@iimbg.ac.in?subject=Scheduling%20a%20call%20with%20Kartikey"
            className="group inline-flex items-center gap-2 rounded-full border border-electric/40 bg-electric/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-electric hover:bg-electric/15 hover:shadow-[0_0_30px_rgba(0,180,216,0.4)]"
          >
            <CalendarDays className="h-4 w-4 text-electric transition-transform group-hover:rotate-6" />
            Schedule a Call
          </a>

          <a
            href="#research"
            className="group inline-flex items-center gap-2 rounded-full border border-iimgold/40 bg-iimgold/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-iimgold-bright hover:bg-iimgold/15 hover:shadow-[0_0_30px_rgba(201,168,76,0.4)]"
          >
            <FlaskConical className="h-4 w-4 text-iimgold-bright transition-transform group-hover:rotate-12" />
            View My Research
          </a>
        </motion.div>

        {/* Social quick links */}
        <motion.div variants={item} className="mt-10 flex items-center gap-4">
          <a
            href="https://www.linkedin.com/in/kartikey-432b29205"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-e0e0e0/70 transition-all duration-300 hover:scale-110 hover:border-electric hover:text-electric"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href="mailto:kartikey.2028@iimbg.ac.in"
            aria-label="Email"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-e0e0e0/70 transition-all duration-300 hover:scale-110 hover:border-iimgold-bright hover:text-iimgold-bright"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href="tel:+919709235550"
            aria-label="Phone"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-e0e0e0/70 transition-all duration-300 hover:scale-110 hover:border-electric hover:text-electric"
          >
            <Phone className="h-4 w-4" />
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#bridge"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-xs text-e0e0e0/50"
      >
        <span className="tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4 text-electric" />
        </motion.div>
      </motion.a>
    </section>
  );
}
