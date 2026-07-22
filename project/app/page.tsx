'use client';

import dynamic from 'next/dynamic';
import BackgroundLayers from '@/components/portfolio/BackgroundLayers';
import MouseTrailGlow from '@/components/portfolio/MouseTrailGlow';
import ScrollProgress from '@/components/portfolio/ScrollProgress';
import Hero from '@/components/portfolio/Hero';
import Bridge from '@/components/portfolio/Bridge';
import Stats from '@/components/portfolio/Stats';
import Highlights from '@/components/portfolio/Highlights';
import Education from '@/components/portfolio/Education';
import Resume from '@/components/portfolio/Resume';
import FinalCTA from '@/components/portfolio/FinalCTA';
import Footer from '@/components/portfolio/Footer';

// Three.js canvas — client-only, no SSR
const ParticleBackground = dynamic(
  () => import('@/components/portfolio/ParticleBackground'),
  { ssr: false },
);

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Fixed background layers */}
      <BackgroundLayers />
      <ParticleBackground />

      {/* Global UI overlays */}
      <ScrollProgress />
      <MouseTrailGlow />

      {/* Content */}
      <Hero />
      <Bridge />
      <Stats />
      <Highlights />
      <Education />
      <Resume />
      <FinalCTA />
      <Footer />
    </main>
  );
}
