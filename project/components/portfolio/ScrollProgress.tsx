'use client';

import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed left-0 top-0 z-[80] h-1 w-full origin-left"
    >
      <div className="h-full w-full bg-gradient-to-r from-electric via-electric-bright to-iimgold-bright shadow-[0_0_12px_rgba(0,180,216,0.7)]" />
    </motion.div>
  );
}
