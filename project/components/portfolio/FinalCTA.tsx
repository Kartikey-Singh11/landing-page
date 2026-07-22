'use client';

import { motion } from 'framer-motion';
import {
  Download,
  CalendarDays,
  FlaskConical,
  Linkedin,
  Mail,
  Phone,
  ArrowUpRight,
} from 'lucide-react';

export default function FinalCTA() {
  return (
    <section
      id="contact"
      className="relative mx-auto max-w-5xl px-6 py-28 sm:px-10 md:py-36"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7 }}
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-charcoal/70 p-8 text-center backdrop-blur-md sm:p-14"
      >
        {/* glow accents */}
        <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-electric/20 opacity-50 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -right-16 h-56 w-56 rounded-full bg-iimgold/20 opacity-50 blur-3xl" />
        <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-electric to-transparent" />

        <div className="relative">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-sm font-semibold uppercase tracking-[0.25em] text-iimgold-bright"
          >
            Open to Opportunities
          </motion.span>

          <h2 className="mt-4 text-5xl font-bold sm:text-6xl md:text-7xl">
            Let&apos;s <span className="text-gradient">Connect</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base text-e0e0e0/70 sm:text-lg">
            Whether it&apos;s strategy, research, or building something at the
            intersection of technology and leadership — I&apos;d love to talk.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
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
              <CalendarDays className="h-4 w-4 text-electric" />
              Schedule a Call
            </a>
            <a
              href="#research"
              className="group inline-flex items-center gap-2 rounded-full border border-iimgold/40 bg-iimgold/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-iimgold-bright hover:bg-iimgold/15 hover:shadow-[0_0_30px_rgba(201,168,76,0.4)]"
            >
              <FlaskConical className="h-4 w-4 text-iimgold-bright" />
              View My Research
            </a>
          </div>

          {/* LinkedIn prominent button */}
          <div className="mt-10 flex flex-col items-center gap-4">
            <a
              href="https://www.linkedin.com/in/kartikey-432b29205"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full border border-electric/40 bg-electric/10 px-7 py-4 text-base font-semibold text-white shadow-[0_0_25px_rgba(0,180,216,0.25)] backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-electric hover:bg-electric/20 hover:shadow-[0_0_50px_rgba(0,180,216,0.55)]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-electric to-iimgold-bright text-charcoal-deep">
                <Linkedin className="h-5 w-5" />
              </span>
              Connect on LinkedIn
              <ArrowUpRight className="h-4 w-4 text-electric transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href="mailto:kartikey.2028@iimbg.ac.in"
              className="inline-flex items-center gap-2 text-sm text-e0e0e0/60 transition-colors hover:text-iimgold-bright"
            >
              <Mail className="h-4 w-4" />
              <span>kartikey.2028@iimbg.ac.in</span>
            </a>
            <a
              href="tel:+919709235550"
              className="inline-flex items-center gap-2 text-sm text-e0e0e0/60 transition-colors hover:text-electric"
            >
              <Phone className="h-4 w-4" />
              <span>+91 97092 35550</span>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
