import { useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import SiteLayout from '../layouts/SiteLayout';
import PackageDetailSection from '../components/sections/packages/PackageDetailSection';
import RelatedPackagesSection from '../components/sections/packages/RelatedPackagesSection';
import { getPackageBySlug, getRelatedPackages } from '../data/packagesData';

/**
 * Dynamic package detail page (/packages/:slug).
 * Renders full package overview, gallery, itinerary, inclusions, highlights, reviews, and related packages.
 */
export default function PackageDetailPage() {
  const { slug } = useParams();
  const pageRef = useRef(null);
  const pkg = getPackageBySlug(slug);
  const relatedPackages = getRelatedPackages(pkg.slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray('.reveal-section').forEach((sec) => {
          gsap.from(sec, {
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: sec,
              start: 'top 86%',
              once: true,
            },
          });
        });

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
    { scope: pageRef, dependencies: [slug] }
  );

  return (
    <SiteLayout
      pageId={`package-${pkg.slug}`}
      ref={pageRef}
      mainClassName="w-full overflow-x-clip"
    >
      <PackageDetailSection pkg={pkg} />
      <RelatedPackagesSection currentSlug={pkg.slug} packages={relatedPackages} />
    </SiteLayout>
  );
}
