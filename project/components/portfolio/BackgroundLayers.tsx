'use client';

import { useEffect, useRef } from 'react';

/**
 * Layer 1: shifting gradient mesh (charcoal to deep blue) via CSS.
 * Layer 3: minimalist grid overlay with subtle parallax on scroll.
 * (Layer 2 - floating particles - handled by ParticleBackground.tsx with three.js)
 */
export default function BackgroundLayers() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const handleScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        const offset = window.scrollY * 0.15;
        if (gridRef.current) {
          gridRef.current.style.transform = `translate3d(0, ${offset}px, 0)`;
        }
        frame = 0;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      {/* Layer 1: mesh gradient */}
      <div className="mesh-gradient pointer-events-none fixed inset-0 -z-30" />
      {/* Deep charcoal base for depth */}
      <div className="pointer-events-none fixed inset-0 -z-40 bg-[#0d0d0d]" />
      {/* Layer 3: grid overlay with parallax */}
      <div
        ref={gridRef}
        className="grid-overlay pointer-events-none fixed inset-0 -z-20 will-change-transform"
        style={{ top: '-10%', height: '120%' }}
      />
      {/* Vignette for focus */}
      <div
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 40%, rgba(13,13,13,0.85) 100%)',
        }}
      />
    </>
  );
}
