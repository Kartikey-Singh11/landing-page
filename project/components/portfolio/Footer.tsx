'use client';

import { Linkedin, Mail, Phone, ArrowUp } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-white/10 bg-charcoal-deep/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-6 py-10 sm:px-10">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="text-center sm:text-left">
            <div className="text-lg font-bold">
              <span className="text-gradient">Kartikey</span>
            </div>
            <p className="mt-1 text-xs text-e0e0e0/50">
              MBA · IIM Bodh Gaya · Class of 2026
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://www.linkedin.com/in/kartikey-432b29205"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-e0e0e0/70 transition-all duration-300 hover:scale-110 hover:border-electric hover:text-electric"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="mailto:kartikey.2028@iimbg.ac.in"
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-e0e0e0/70 transition-all duration-300 hover:scale-110 hover:border-iimgold-bright hover:text-iimgold-bright"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href="tel:+919709235550"
              aria-label="Phone"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-e0e0e0/70 transition-all duration-300 hover:scale-110 hover:border-electric hover:text-electric"
            >
              <Phone className="h-4 w-4" />
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-e0e0e0/70 transition-all duration-300 hover:scale-110 hover:border-white/40 hover:text-white"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/5 pt-6 text-xs text-e0e0e0/40 sm:flex-row">
          <p>© {year} Kartikey. All rights reserved.</p>
          <p>
            Built with{' '}
            <a
              href="https://bolt.new"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-e0e0e0/70 transition-colors hover:text-electric"
            >
              Bolt.new
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
