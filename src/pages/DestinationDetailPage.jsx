import { useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import SiteLayout from '../layouts/SiteLayout';
import DestinationPackagesSection from '../components/sections/destinations/DestinationPackagesSection';
import DESTINATIONS_DATA from '../data/destinationsData';

/**
 * Destination detail page (/destination/:slug) displaying packages for the selected country.
 */
export default function DestinationDetailPage() {
  const { slug = 'japan' } = useParams();
  const normalizedSlug = slug.toLowerCase();
  const destination = DESTINATIONS_DATA[normalizedSlug] || DESTINATIONS_DATA.japan;
  const resolvedSlug = DESTINATIONS_DATA[normalizedSlug] ? normalizedSlug : 'japan';
  const containerRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [resolvedSlug]);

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
    { scope: containerRef, dependencies: [resolvedSlug] }
  );

  return (
    <SiteLayout pageId="destination-detail">
      <div ref={containerRef}>
        <DestinationPackagesSection slug={resolvedSlug} destination={destination} />
      </div>
    </SiteLayout>
  );
}
