import { useEffect, useRef, useState } from 'react';
import Container from '../../ui/Container';
import DestinationCard from '../../ui/DestinationCard';
import PillButton from '../../ui/PillButton';

const TOTAL_DESTINATIONS = 10;

/**
 * Home section displaying 10 popular travel destinations inside a horizontal carousel.
 */
export default function DestinationsSection() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [maxIndex, setMaxIndex] = useState(TOTAL_DESTINATIONS - 3);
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
      const nextMaxIndex = Math.max(0, TOTAL_DESTINATIONS - visibleCards);
      const contentWidth = TOTAL_DESTINATIONS * cardWidth + (TOTAL_DESTINATIONS - 1) * gap;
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
      id="destinations"
      className="reveal-section overflow-x-clip pb-[48px] pt-[48px] min-[576px]:pb-[168px] min-[576px]:pt-[80px]"
      data-page-id="home"
      data-section-id="home-destinations"
    >
      <Container>
        <div className="mb-[40px] flex flex-col items-center justify-center text-center min-[576px]:mb-[48px] min-[992px]:mb-[64px]">
          <div className="max-w-[600px]">
            <h2
              className="m-0 font-display text-[40px] font-medium leading-[1.14] tracking-[0px] text-ink min-[576px]:text-[48px] min-[992px]:text-[56px]"
              data-editable="home-destinations-title"
            >
              Popular Destinations
            </h2>
            <p
              className="mb-0 mt-[8px] text-[16px] font-normal leading-[24px] text-muted min-[576px]:mt-[12px] min-[992px]:mt-[16px]"
              data-editable="home-destinations-subtitle"
            >
              Handpicked tours and escapes loved by our travelers.
            </p>
          </div>
          <div className="mt-[24px]">
            <PillButton href="/destinations">
              <span data-editable="home-destinations-cta-label">Explore All</span>
            </PillButton>
          </div>
        </div>

        <div
          className="relative"
          role="region"
          aria-roledescription="carousel"
          aria-label="Popular destinations"
        >
          <div ref={viewportRef} className="w-full overflow-hidden">
            <div
              ref={trackRef}
              className="destinations-track flex gap-[20px] transition-transform duration-[400ms] ease-[cubic-bezier(0.25,0.1,0.25,1)]"
              style={{ '--dest-shift': `${shift}px` }}
            >
          <DestinationCard
            href="/destination/japan"
            image={
              <img
                data-editable="home-destination-1-image"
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
                data-editable="home-destination-1-name"
              >
                Japan
              </h3>
            }
          />

          <DestinationCard
            href="/destination/thailand"
            image={
              <img
                data-editable="home-destination-2-image"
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
                data-editable="home-destination-2-name"
              >
                Thailand
              </h3>
            }
          />

          <DestinationCard
            href="/destination/indonesia"
            image={
              <img
                data-editable="home-destination-3-image"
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
                data-editable="home-destination-3-name"
              >
                Indonesia
              </h3>
            }
          />

          <DestinationCard
            href="/destination/china"
            image={
              <img
                data-editable="home-destination-4-image"
                className="block h-full w-full object-cover transition-transform duration-[400ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-[1.1]"
                src="/images/dest-china.jpg"
                alt="Zhangjiajie sandstone peaks rising above a misty valley in China"
              loading="lazy"
              decoding="async"
              />
            }
            title={
              <h3
                className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary min-[576px]:text-[17px] min-[992px]:text-[18px]"
                data-editable="home-destination-4-name"
              >
                China
              </h3>
            }
          />

          <DestinationCard
            href="/destination/spain"
            image={
              <img
                data-editable="home-destination-5-image"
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
                data-editable="home-destination-5-name"
              >
                Spain
              </h3>
            }
          />

          <DestinationCard
            href="/destination/switzerland"
            image={
              <img
                data-editable="home-destination-6-image"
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
                data-editable="home-destination-6-name"
              >
                Switzerland
              </h3>
            }
          />

          <DestinationCard
            href="/destination/italy"
            image={
              <img
                data-editable="home-destination-7-image"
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
                data-editable="home-destination-7-name"
              >
                Italy
              </h3>
            }
          />

          <DestinationCard
            href="/destination/france"
            image={
              <img
                data-editable="home-destination-8-image"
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
                data-editable="home-destination-8-name"
              >
                France
              </h3>
            }
          />

          <DestinationCard
            href="/destination/brazil"
            image={
              <img
                data-editable="home-destination-9-image"
                className="block h-full w-full object-cover transition-transform duration-[400ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-[1.1]"
                src="/images/dest-brazil.jpg"
                alt="Coastal mountains and bay in Rio de Janeiro, Brazil"
              loading="lazy"
              decoding="async"
              />
            }
            title={
              <h3
                className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary min-[576px]:text-[17px] min-[992px]:text-[18px]"
                data-editable="home-destination-9-name"
              >
                Brazil
              </h3>
            }
          />

          <DestinationCard
            href="/destination/canada"
            image={
              <img
                data-editable="home-destination-10-image"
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
                data-editable="home-destination-10-name"
              >
                Canada
              </h3>
            }
          />
            </div>
          </div>

          <button
            type="button"
            className="absolute bottom-[-56px] right-[52px] inline-flex h-[40px] w-[40px] cursor-pointer items-center justify-center rounded-full border-0 bg-surface-alt text-accent transition-colors duration-300 hover:bg-accent hover:text-on-accent focus-visible:bg-accent focus-visible:text-on-accent min-[992px]:bottom-[-84px] min-[992px]:right-[70px] min-[992px]:h-[56px] min-[992px]:w-[56px]"
            aria-label="Previous destination"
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
            className="absolute bottom-[-56px] right-0 inline-flex h-[40px] w-[40px] cursor-pointer items-center justify-center rounded-full border-0 bg-surface-alt text-accent transition-colors duration-300 hover:bg-accent hover:text-on-accent focus-visible:bg-accent focus-visible:text-on-accent min-[992px]:bottom-[-84px] min-[992px]:h-[56px] min-[992px]:w-[56px]"
            aria-label="Next destination"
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
      </Container>
    </section>
  );
}
