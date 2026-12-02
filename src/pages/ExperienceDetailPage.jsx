import { useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import SiteLayout from '../layouts/SiteLayout';
import ExperiencePackagesSection from '../components/sections/experiences/ExperiencePackagesSection';
import { getExperienceBySlug } from '../data/experiencesData';
import { getPackageBySlug } from '../data/packagesData';

/**
 * Experience detail page (/find-trips/:slug) listing curated packages for a travel experience.
 */
export default function ExperienceDetailPage() {
  const { slug } = useParams();
  const pageRef = useRef(null);
  const experience = getExperienceBySlug(slug);
  const packages = experience.packageSlugs.map((pkgSlug) => getPackageBySlug(pkgSlug));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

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
    { scope: pageRef, dependencies: [slug] }
  );

  return (
    <SiteLayout
      pageId={`find-trips-${slug}`}
      ref={pageRef}
      mainClassName="w-full overflow-x-clip"
    >
      <ExperiencePackagesSection
        slug={slug || 'adventure'}
        experience={experience}
        packages={packages}
      />
    </SiteLayout>
  );
}
