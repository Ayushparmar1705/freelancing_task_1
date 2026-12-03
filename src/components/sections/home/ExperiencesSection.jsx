import { useEffect, useRef, useState } from 'react';
import Container from '../../ui/Container';
import ExperienceCard from '../../ui/ExperienceCard';
import PillButton from '../../ui/PillButton';

const TOTAL_EXPERIENCES = 8;

/**
 * Home section showcasing 8 curated travel experience categories inside a sage-tinted carousel card.
 * The track offset is measured in pixels so it stays exact across the 220 / 280 / 23% card widths.
 */
export default function ExperiencesSection() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [maxIndex, setMaxIndex] = useState(TOTAL_EXPERIENCES - 4);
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
      const nextMaxIndex = Math.max(0, TOTAL_EXPERIENCES - visibleCards);
      const contentWidth = TOTAL_EXPERIENCES * cardWidth + (TOTAL_EXPERIENCES - 1) * gap;
      const endShift = Math.min(0, viewport.clientWidth - contentWidth);
      const index = Math.min(slideIndex, nextMaxIndex);

      setMaxIndex(nextMaxIndex);
      if (index !== slideIndex) setSlideIndex(index);
      setShift(index >= nextMaxIndex ? endShift : -index * (cardWidth + gap));
    };

    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [slideIndex]);

  const handlePrev = () => {
    setSlideIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  return (
    <section
      id="experiences"
      className="reveal-section py-[48px] min-[576px]:py-[64px] min-[992px]:py-[80px]"
      data-page-id="home"
      data-section-id="home-experiences"
    >
      <Container>
        <div className="rounded-[20px] bg-surface-tint px-[16px] pb-[100px] pt-[64px] min-[576px]:px-[40px] min-[576px]:pb-[150px]">
          <div className="mb-[40px] flex flex-col items-center justify-center text-center min-[576px]:mb-[48px] min-[992px]:mb-[64px]">
            <h2
              className="m-0 font-display text-[40px] font-medium leading-[1.14em] tracking-[0px] text-[#1A1A1A] min-[576px]:text-[48px] min-[576px]:leading-[1.16em] min-[992px]:text-[56px] min-[992px]:leading-[1.14em]"
              data-editable="home-experiences-title"
            >
              Find Trips by Experience
            </h2>
            <p
              className="mb-0 mt-[8px] text-[16px] font-normal leading-[24px] text-[#4D4D4D] min-[576px]:mt-[12px] min-[992px]:mt-[16px]"
              data-editable="home-experiences-subtitle"
            >
              Handpicked tours and escapes loved by our travelers.
            </p>
            <div className="mt-[24px]">
              <PillButton href="/experiences">
                <span data-editable="home-experiences-cta-label">Explore All</span>
              </PillButton>
            </div>
          </div>

          <div
            className="relative"
            role="region"
            aria-roledescription="carousel"
            aria-label="Travel experiences"
          >
            <div ref={viewportRef} className="w-full overflow-hidden">
              <div
                ref={trackRef}
                className="experiences-track flex gap-[20px] transition-transform duration-[400ms] ease-[cubic-bezier(0.25,0.1,0.25,1)]"
                data-at-end={slideIndex === maxIndex ? 'true' : 'false'}
                style={{ '--exp-shift': `${shift}px` }}
              >
                <ExperienceCard
                  href="/find-trips/wildlife"
                  className="min-w-0 shrink-0 grow-0 basis-[220px] min-[576px]:basis-[280px] min-[992px]:basis-[23%]"
                  icon={
                    <img
                      className="block h-full w-full object-contain"
                      src="/images/icons/wildlife.webp"
                      alt=""
                      width="100"
                      height="100"
                      loading="lazy"
                      decoding="async"
                    />
                  }
                >
                  <h3
                    className="m-0 text-[20px] font-medium leading-[1.2em] tracking-[0px] text-[#343434] min-[576px]:text-[24px] min-[992px]:text-[28px]"
                    data-editable="home-experience-1-title"
                  >
                    Wildlife
                  </h3>
                </ExperienceCard>

                <ExperienceCard
                  href="/find-trips/mountain"
                  className="min-w-0 shrink-0 grow-0 basis-[220px] min-[576px]:basis-[280px] min-[992px]:basis-[23%]"
                  icon={
                    <img
                      className="block h-full w-full object-contain"
                      src="/images/icons/mountain.webp"
                      alt=""
                      width="100"
                      height="100"
                      loading="lazy"
                      decoding="async"
                    />
                  }
                >
                  <h3
                    className="m-0 text-[20px] font-medium leading-[1.2em] tracking-[0px] text-[#343434] min-[576px]:text-[24px] min-[992px]:text-[28px]"
                    data-editable="home-experience-2-title"
                  >
                    Mountain
                  </h3>
                </ExperienceCard>

                <ExperienceCard
                  href="/find-trips/cultural"
                  className="min-w-0 shrink-0 grow-0 basis-[220px] min-[576px]:basis-[280px] min-[992px]:basis-[23%]"
                  icon={
                    <img
                      className="block h-full w-full object-contain"
                      src="/images/icons/cultural.webp"
                      alt=""
                      width="100"
                      height="100"
                      loading="lazy"
                      decoding="async"
                    />
                  }
                >
                  <h3
                    className="m-0 text-[20px] font-medium leading-[1.2em] tracking-[0px] text-[#343434] min-[576px]:text-[24px] min-[992px]:text-[28px]"
                    data-editable="home-experience-3-title"
                  >
                    Cultural
                  </h3>
                </ExperienceCard>

                <ExperienceCard
                  href="/find-trips/family"
                  className="min-w-0 shrink-0 grow-0 basis-[220px] min-[576px]:basis-[280px] min-[992px]:basis-[23%]"
                  icon={
                    <img
                      className="block h-full w-full object-contain"
                      src="/images/icons/family.webp"
                      alt=""
                      width="100"
                      height="100"
                      loading="lazy"
                      decoding="async"
                    />
                  }
                >
                  <h3
                    className="m-0 text-[20px] font-medium leading-[1.2em] tracking-[0px] text-[#343434] min-[576px]:text-[24px] min-[992px]:text-[28px]"
                    data-editable="home-experience-4-title"
                  >
                    Family
                  </h3>
                </ExperienceCard>

                <ExperienceCard
                  href="/find-trips/luxury"
                  className="min-w-0 shrink-0 grow-0 basis-[220px] min-[576px]:basis-[280px] min-[992px]:basis-[23%]"
                  icon={
                    <img
                      className="block h-full w-full object-contain"
                      src="/images/icons/luxury.webp"
                      alt=""
                      width="100"
                      height="100"
                      loading="lazy"
                      decoding="async"
                    />
                  }
                >
                  <h3
                    className="m-0 text-[20px] font-medium leading-[1.2em] tracking-[0px] text-[#343434] min-[576px]:text-[24px] min-[992px]:text-[28px]"
                    data-editable="home-experience-5-title"
                  >
                    Luxury
                  </h3>
                </ExperienceCard>

                <ExperienceCard
                  href="/find-trips/honeymoon"
                  className="min-w-0 shrink-0 grow-0 basis-[220px] min-[576px]:basis-[280px] min-[992px]:basis-[23%]"
                  icon={
                    <img
                      className="block h-full w-full object-contain"
                      src="/images/icons/honeymoon.webp"
                      alt=""
                      width="100"
                      height="100"
                      loading="lazy"
                      decoding="async"
                    />
                  }
                >
                  <h3
                    className="m-0 text-[20px] font-medium leading-[1.2em] tracking-[0px] text-[#343434] min-[576px]:text-[24px] min-[992px]:text-[28px]"
                    data-editable="home-experience-6-title"
                  >
                    Honeymoon
                  </h3>
                </ExperienceCard>

                <ExperienceCard
                  href="/find-trips/beach"
                  className="min-w-0 shrink-0 grow-0 basis-[220px] min-[576px]:basis-[280px] min-[992px]:basis-[23%]"
                  icon={
                    <img
                      className="block h-full w-full object-contain"
                      src="/images/icons/beach.webp"
                      alt=""
                      width="100"
                      height="100"
                      loading="lazy"
                      decoding="async"
                    />
                  }
                >
                  <h3
                    className="m-0 text-[20px] font-medium leading-[1.2em] tracking-[0px] text-[#343434] min-[576px]:text-[24px] min-[992px]:text-[28px]"
                    data-editable="home-experience-7-title"
                  >
                    Beach
                  </h3>
                </ExperienceCard>

                <ExperienceCard
                  href="/find-trips/adventure"
                  className="min-w-0 shrink-0 grow-0 basis-[220px] min-[576px]:basis-[280px] min-[992px]:basis-[23%]"
                  icon={
                    <img
                      className="block h-full w-full object-contain"
                      src="/images/icons/adventure.webp"
                      alt=""
                      width="100"
                      height="100"
                      loading="lazy"
                      decoding="async"
                    />
                  }
                >
                  <h3
                    className="m-0 text-[20px] font-medium leading-[1.2em] tracking-[0px] text-[#343434] min-[576px]:text-[24px] min-[992px]:text-[28px]"
                    data-editable="home-experience-8-title"
                  >
                    Adventure
                  </h3>
                </ExperienceCard>
              </div>
            </div>

            <div className="absolute bottom-[-75px] left-1/2 flex -translate-x-1/2 items-center justify-center gap-[18px] min-[576px]:bottom-[-120px]">
              <button
                type="button"
                className="inline-flex h-[40px] w-[40px] cursor-pointer items-center justify-center rounded-full border-0 bg-surface-alt text-accent transition-colors duration-300 hover:bg-accent hover:text-on-accent focus-visible:bg-accent focus-visible:text-on-accent min-[576px]:h-[56px] min-[576px]:w-[56px]"
                aria-label="Previous experience"
                onClick={handlePrev}
              >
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
              </button>
              <button
                type="button"
                className="inline-flex h-[40px] w-[40px] cursor-pointer items-center justify-center rounded-full border-0 bg-surface-alt text-accent transition-colors duration-300 hover:bg-accent hover:text-on-accent focus-visible:bg-accent focus-visible:text-on-accent min-[576px]:h-[56px] min-[576px]:w-[56px]"
                aria-label="Next experience"
                onClick={handleNext}
              >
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
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
