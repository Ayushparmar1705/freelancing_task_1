import { useEffect, useRef, useState } from 'react';
import Container from '../../ui/Container';
import DestinationCard from '../../ui/DestinationCard';

const ChevronLeftIcon = () => (
  <svg
    width="56"
    height="56"
    viewBox="0 0 56 56"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="h-full w-full"
    aria-hidden="true"
  >
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="m30 36-8-8 8-8"
    />
  </svg>
);

const ChevronRightIcon = () => (
  <svg
    width="56"
    height="56"
    viewBox="0 0 56 56"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="h-full w-full"
    aria-hidden="true"
  >
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="m26 20 8 8-8 8"
    />
  </svg>
);

/**
 * Reusable regional destination carousel row with bottom-right chevron controls.
 */
function RegionCarousel({ title, titleEditableId, children, totalCards }) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [maxIndex, setMaxIndex] = useState(Math.max(0, totalCards - 1));
  const [shift, setShift] = useState(0);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const measure = () => {
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track || !track.firstElementChild) return;

      const cardWidth = track.firstElementChild.offsetWidth;
      const gap = parseFloat(window.getComputedStyle(track).columnGap) || 0;
      const visibleCards = Math.max(
        1,
        Math.round((viewport.clientWidth + gap) / (cardWidth + gap))
      );
      const nextMaxIndex = Math.max(0, totalCards - visibleCards);
      const contentWidth = totalCards * cardWidth + (totalCards - 1) * gap;
      const endShift = Math.min(0, viewport.clientWidth - contentWidth);
      const index = Math.min(slideIndex, nextMaxIndex);

      setMaxIndex(nextMaxIndex);
      if (index !== slideIndex) setSlideIndex(index);
      setShift(index >= nextMaxIndex ? endShift : -index * (cardWidth + gap));
    };

    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [slideIndex, totalCards]);

  const handlePrev = () => {
    setSlideIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  return (
    <div className="w-full pb-[96.4px] last:pb-[56.4px]">
      <h3
        className="m-0 mb-[40px] text-[28px] font-medium leading-[1.1] text-ink min-[576px]:text-[32px] min-[992px]:text-[48px]"
        data-editable={titleEditableId}
      >
        {title}
      </h3>

      <div
        className="relative"
        role="region"
        aria-roledescription="carousel"
        aria-label={`${title} destinations`}
      >
        <div ref={viewportRef} className="w-full overflow-hidden">
          <div
            ref={trackRef}
            className="flex gap-[20px] transition-transform duration-[400ms] ease-[cubic-bezier(0.25,0.1,0.25,1)]"
            style={{
              '--dest-shift': `${shift}px`,
              transform: 'translateX(var(--dest-shift, 0px))',
            }}
          >
            {children}
          </div>
        </div>

        <button
          type="button"
          className="absolute bottom-[-63px] right-[52px] inline-flex h-[40px] w-[40px] cursor-pointer items-center justify-center rounded-full border-0 bg-surface-alt text-accent transition-colors duration-300 hover:bg-accent hover:text-on-accent focus-visible:bg-accent focus-visible:text-on-accent min-[576px]:bottom-[-90px] min-[576px]:h-[56px] min-[576px]:w-[56px] min-[992px]:right-[70px]"
          aria-label={`Previous ${title} destination`}
          onClick={handlePrev}
        >
          <ChevronLeftIcon />
        </button>
        <button
          type="button"
          className="absolute bottom-[-63px] right-0 inline-flex h-[40px] w-[40px] cursor-pointer items-center justify-center rounded-full border-0 bg-surface-alt text-accent transition-colors duration-300 hover:bg-accent hover:text-on-accent focus-visible:bg-accent focus-visible:text-on-accent min-[576px]:bottom-[-90px] min-[576px]:h-[56px] min-[576px]:w-[56px]"
          aria-label={`Next ${title} destination`}
          onClick={handleNext}
        >
          <ChevronRightIcon />
        </button>
      </div>
    </div>
  );
}

/**
 * Destinations page section grouping 16 countries across 4 regional carousels (Asia, Europe, America, Africa).
 */
export default function RegionsSection() {
  return (
    <section
      id="regions"
      className="reveal-section overflow-x-clip py-[48px] min-[576px]:py-[64px] min-[992px]:py-[80px]"
      data-page-id="destinations"
      data-section-id="destinations-regions"
    >
      <Container>
        <div className="flex flex-col items-start">
          <RegionCarousel title="Asia" titleEditableId="destinations-region-1-title" totalCards={4}>
            <DestinationCard
              href="/destination/japan"
              image={
                <img
                  data-editable="destinations-asia-1-image"
                  className="block h-full w-full object-cover transition-transform duration-[400ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-[1.1]"
                  src="/images/dest-japan.jpg"
                  alt="Traditional lantern-lit street in Japan at dusk"
                loading="lazy"
                decoding="async"
                />
              }
              title={
                <h3
                  className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary min-[576px]:text-[17px] min-[992px]:text-[18px]"
                  data-editable="destinations-asia-1-name"
                >
                  Japan
                </h3>
              }
            />
            <DestinationCard
              href="/destination/thailand"
              image={
                <img
                  data-editable="destinations-asia-2-image"
                  className="block h-full w-full object-cover transition-transform duration-[400ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-[1.1]"
                  src="/images/dest-thailand.jpg"
                  alt="Limestone karsts and longtail boat in Thailand"
                loading="lazy"
                decoding="async"
                />
              }
              title={
                <h3
                  className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary min-[576px]:text-[17px] min-[992px]:text-[18px]"
                  data-editable="destinations-asia-2-name"
                >
                  Thailand
                </h3>
              }
            />
            <DestinationCard
              href="/destination/indonesia"
              image={
                <img
                  data-editable="destinations-asia-3-image"
                  className="block h-full w-full object-cover transition-transform duration-[400ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-[1.1]"
                  src="/images/dest-indonesia.jpg"
                  alt="Tropical island cliffs and turquoise bay in Indonesia"
                loading="lazy"
                decoding="async"
                />
              }
              title={
                <h3
                  className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary min-[576px]:text-[17px] min-[992px]:text-[18px]"
                  data-editable="destinations-asia-3-name"
                >
                  Indonesia
                </h3>
              }
            />
            <DestinationCard
              href="/destination/china"
              image={
                <img
                  data-editable="destinations-asia-4-image"
                  className="block h-full w-full object-cover transition-transform duration-[400ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-[1.1]"
                  src="/images/dest-china.jpg"
                  alt="Historic mountain Great Wall winding across misty ridges in China"
                loading="lazy"
                decoding="async"
                />
              }
              title={
                <h3
                  className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary min-[576px]:text-[17px] min-[992px]:text-[18px]"
                  data-editable="destinations-asia-4-name"
                >
                  China
                </h3>
              }
            />
          </RegionCarousel>

          <RegionCarousel title="Europe" titleEditableId="destinations-region-2-title" totalCards={4}>
            <DestinationCard
              href="/destination/spain"
              image={
                <img
                  data-editable="destinations-europe-1-image"
                  className="block h-full w-full object-cover transition-transform duration-[400ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-[1.1]"
                  src="/images/dest-spain.jpg"
                  alt="Sunlit historic plaza and architecture in Spain"
                loading="lazy"
                decoding="async"
                />
              }
              title={
                <h3
                  className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary min-[576px]:text-[17px] min-[992px]:text-[18px]"
                  data-editable="destinations-europe-1-name"
                >
                  Spain
                </h3>
              }
            />
            <DestinationCard
              href="/destination/switzerland"
              image={
                <img
                  data-editable="destinations-europe-2-image"
                  className="block h-full w-full object-cover transition-transform duration-[400ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-[1.1]"
                  src="/images/dest-switzerland.jpg"
                  alt="Alpine valley and mountain peaks in Switzerland"
                loading="lazy"
                decoding="async"
                />
              }
              title={
                <h3
                  className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary min-[576px]:text-[17px] min-[992px]:text-[18px]"
                  data-editable="destinations-europe-2-name"
                >
                  Switzerland
                </h3>
              }
            />
            <DestinationCard
              href="/destination/italy"
              image={
                <img
                  data-editable="destinations-europe-3-image"
                  className="block h-full w-full object-cover transition-transform duration-[400ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-[1.1]"
                  src="/images/dest-italy.jpg"
                  alt="Colorful cliffside coastal village in Italy"
                loading="lazy"
                decoding="async"
                />
              }
              title={
                <h3
                  className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary min-[576px]:text-[17px] min-[992px]:text-[18px]"
                  data-editable="destinations-europe-3-name"
                >
                  Italy
                </h3>
              }
            />
            <DestinationCard
              href="/destination/france"
              image={
                <img
                  data-editable="destinations-europe-4-image"
                  className="block h-full w-full object-cover transition-transform duration-[400ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-[1.1]"
                  src="/images/dest-france.jpg"
                  alt="Classic Parisian boulevard and skyline in France"
                loading="lazy"
                decoding="async"
                />
              }
              title={
                <h3
                  className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary min-[576px]:text-[17px] min-[992px]:text-[18px]"
                  data-editable="destinations-europe-4-name"
                >
                  France
                </h3>
              }
            />
          </RegionCarousel>

          <RegionCarousel title="America" titleEditableId="destinations-region-3-title" totalCards={4}>
            <DestinationCard
              href="/destination/brazil"
              image={
                <img
                  data-editable="destinations-america-1-image"
                  className="block h-full w-full object-cover transition-transform duration-[400ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-[1.1]"
                  src="/images/dest-brazil.jpg"
                  alt="Dramatic coastal mountains and bay in Brazil"
                loading="lazy"
                decoding="async"
                />
              }
              title={
                <h3
                  className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary min-[576px]:text-[17px] min-[992px]:text-[18px]"
                  data-editable="destinations-america-1-name"
                >
                  Brazil
                </h3>
              }
            />
            <DestinationCard
              href="/destination/canada"
              image={
                <img
                  data-editable="destinations-america-2-image"
                  className="block h-full w-full object-cover transition-transform duration-[400ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-[1.1]"
                  src="/images/dest-canada.jpg"
                  alt="Mountain lake reflecting evergreen forests in Canada"
                loading="lazy"
                decoding="async"
                />
              }
              title={
                <h3
                  className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary min-[576px]:text-[17px] min-[992px]:text-[18px]"
                  data-editable="destinations-america-2-name"
                >
                  Canada
                </h3>
              }
            />
            <DestinationCard
              href="/destination/mexico"
              image={
                <img
                  data-editable="destinations-america-3-image"
                  className="block h-full w-full object-cover transition-transform duration-[400ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-[1.1]"
                  src="/images/dest-mexico.jpg"
                  alt="Colorful colonial street and historic architecture in Mexico"
                loading="lazy"
                decoding="async"
                />
              }
              title={
                <h3
                  className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary min-[576px]:text-[17px] min-[992px]:text-[18px]"
                  data-editable="destinations-america-3-name"
                >
                  Mexico
                </h3>
              }
            />
            <DestinationCard
              href="/destination/usa"
              image={
                <img
                  data-editable="destinations-america-4-image"
                  className="block h-full w-full object-cover transition-transform duration-[400ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-[1.1]"
                  src="/images/dest-usa.jpg"
                  alt="Iconic suspension bridge spanning coastal waters in the USA"
                loading="lazy"
                decoding="async"
                />
              }
              title={
                <h3
                  className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary min-[576px]:text-[17px] min-[992px]:text-[18px]"
                  data-editable="destinations-america-4-name"
                >
                  USA
                </h3>
              }
            />
          </RegionCarousel>

          <RegionCarousel title="Africa" titleEditableId="destinations-region-4-title" totalCards={4}>
            <DestinationCard
              href="/destination/morocco"
              image={
                <img
                  data-editable="destinations-africa-1-image"
                  className="block h-full w-full object-cover transition-transform duration-[400ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-[1.1]"
                  src="/images/dest-morocco.jpg"
                  alt="Warm terracotta arches and sunlit courtyard in Morocco"
                loading="lazy"
                decoding="async"
                />
              }
              title={
                <h3
                  className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary min-[576px]:text-[17px] min-[992px]:text-[18px]"
                  data-editable="destinations-africa-1-name"
                >
                  Morocco
                </h3>
              }
            />
            <DestinationCard
              href="/destination/kenya"
              image={
                <img
                  data-editable="destinations-africa-2-image"
                  className="block h-full w-full object-cover transition-transform duration-[400ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-[1.1]"
                  src="/images/dest-kenya.jpg"
                  alt="Golden savanna acacia trees at sunrise in Kenya"
                loading="lazy"
                decoding="async"
                />
              }
              title={
                <h3
                  className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary min-[576px]:text-[17px] min-[992px]:text-[18px]"
                  data-editable="destinations-africa-2-name"
                >
                  Kenya
                </h3>
              }
            />
            <DestinationCard
              href="/destination/south-africa"
              image={
                <img
                  data-editable="destinations-africa-3-image"
                  className="block h-full w-full object-cover transition-transform duration-[400ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-[1.1]"
                  src="/images/dest-south-africa.jpg"
                  alt="Coastal mountain peaks overlooking the ocean in South Africa"
                loading="lazy"
                decoding="async"
                />
              }
              title={
                <h3
                  className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary min-[576px]:text-[17px] min-[992px]:text-[18px]"
                  data-editable="destinations-africa-3-name"
                >
                  South Africa
                </h3>
              }
            />
            <DestinationCard
              href="/destination/egypt"
              image={
                <img
                  data-editable="destinations-africa-4-image"
                  className="block h-full w-full object-cover transition-transform duration-[400ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-[1.1]"
                  src="/images/dest-egypt.jpg"
                  alt="Ancient stone pyramids rising above desert sands in Egypt"
                loading="lazy"
                decoding="async"
                />
              }
              title={
                <h3
                  className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary min-[576px]:text-[17px] min-[992px]:text-[18px]"
                  data-editable="destinations-africa-4-name"
                >
                  Egypt
                </h3>
              }
            />
          </RegionCarousel>
        </div>
      </Container>
    </section>
  );
}
