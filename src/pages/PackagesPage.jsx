import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import SiteLayout from '../layouts/SiteLayout';
import AllPackagesSection from '../components/sections/packages/AllPackagesSection';

/**
 * All Travel Packages page (/packages) displaying the full curated collection.
 */
export default function PackagesPage() {
  const pageRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray('.reveal-card').forEach((card) => {
          gsap.from(card, {
            y: 22,
            opacity: 0,
            duration: 0.65,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              once: true,
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: pageRef }
  );

  return (
    <SiteLayout
      pageId="packages"
      ref={pageRef}
      mainClassName="w-full overflow-x-clip"
    >
      <AllPackagesSection />
    </SiteLayout>
  );
}
