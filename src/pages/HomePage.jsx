import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import SiteLayout from '../layouts/SiteLayout';
import HeroSection from '../components/sections/home/HeroSection';
import ExperiencesSection from '../components/sections/home/ExperiencesSection';
import FeaturedPackagesSection from '../components/sections/home/FeaturedPackagesSection';
import DestinationsSection from '../components/sections/home/DestinationsSection';
import ConfidenceSection from '../components/sections/home/ConfidenceSection';
import TestimonialsSection from '../components/sections/home/TestimonialsSection';

/**
 * Home page composition with GSAP ScrollTrigger section & card reveals.
 */
export default function HomePage() {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReduced) return;

      gsap.registerPlugin(ScrollTrigger);

      gsap.utils.toArray('.reveal-section').forEach((section) => {
        gsap.from(section, {
          y: 28,
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: section,
            start: 'top 88%',
            once: true,
          },
        });
      });

      gsap.utils.toArray('.reveal-card').forEach((card, index) => {
        gsap.from(card, {
          y: 20,
          duration: 0.55,
          delay: (index % 4) * 0.06,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
            once: true,
          },
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <SiteLayout pageId="home">
      <div ref={containerRef}>
        <HeroSection />
        <ExperiencesSection />
        <FeaturedPackagesSection />
        <DestinationsSection />
        <ConfidenceSection />
        <TestimonialsSection />
      </div>
    </SiteLayout>
  );
}
