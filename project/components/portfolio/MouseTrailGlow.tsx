'use client';

import { useEffect, useRef } from 'react';

export default function MouseTrailGlow() {
  const orbRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    // Disable on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let orbX = mouseX;
    let orbY = mouseY;
    let ringX = mouseX;
    let ringY = mouseY;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const tick = () => {
      // Orb follows quickly
      orbX += (mouseX - orbX) * 0.22;
      orbY += (mouseY - orbY) * 0.22;
      // Ring trails more slowly
      ringX += (mouseX - ringX) * 0.08;
      ringY += (mouseY - ringY) * 0.08;
      if (orbRef.current) {
        orbRef.current.style.transform = `translate3d(${orbX - 40}px, ${orbY - 40}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX - 90}px, ${ringY - 90}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div
        ref={orbRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[60] h-20 w-20 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(0,180,216,0.35) 0%, rgba(0,180,216,0.08) 50%, transparent 70%)',
          mixBlendMode: 'screen',
        }}
      />
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[60] h-44 w-44 rounded-full"
        style={{
          background:
            'radial-gradient(circle, transparent 55%, rgba(201,168,76,0.10) 70%, transparent 80%)',
          mixBlendMode: 'screen',
        }}
      />
    </>
  );
}
