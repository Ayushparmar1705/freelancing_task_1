import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Container from '../../ui/Container';
import DestinationCard from '../../ui/DestinationCard';
import PillButton from '../../ui/PillButton';

const TOTAL_DESTINATIONS = 10;

/**
 * Home section displaying 10 popular travel destinations inside a horizontal carousel.
 */
export default function DestinationsSection() {
  const [slideIndex, setSlideIndex] = useState(0);
  const maxIndex = TOTAL_DESTINATIONS - 3;

  const handlePrev = () => {
    setSlideIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  return (
    <section
      id="destinations"
      className="reveal-section overflow-x-clip pb-[104px] pt-[48px] min-[576px]:pb-[120px] min-[576px]:pt-[64px] min-[992px]:pb-[168px] min-[992px]:pt-[80px]"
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
          <div className="w-full overflow-hidden">
            <div
              className="destinations-track flex gap-[20px] transition-transform duration-[400ms] ease-[cubic-bezier(0.25,0.1,0.25,1)]"
              style={{ '--dest-slide-index': slideIndex }}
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
                className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary sm:text-[17px] lg:text-[18px]"
                data-editable="home-destination-1-name"
              >
                Japan
              </h3>
            }
          />

          <DestinationCard
            href="/destination/greece"
            image={
              <img
                data-editable="home-destination-2-image"
                className="block h-full w-full object-cover transition-transform duration-[400ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-[1.1]"
                src="/images/dest-greece.jpg"
                alt="Coastal cliffside architecture overlooking blue waters in Greece"
              loading="lazy"
              decoding="async"
              />
            }
            title={
              <h3
                className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary sm:text-[17px] lg:text-[18px]"
                data-editable="home-destination-2-name"
              >
                Greece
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
                className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary sm:text-[17px] lg:text-[18px]"
                data-editable="home-destination-3-name"
              >
                Indonesia
              </h3>
            }
          />

          <DestinationCard
            href="/destination/canada"
            image={
              <img
                data-editable="home-destination-4-image"
                className="block h-full w-full object-cover transition-transform duration-[400ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-[1.1]"
                src="/images/dest-canada.jpg"
                alt="Mountain lake reflecting evergreen forests in Canada"
              loading="lazy"
              decoding="async"
              />
            }
            title={
              <h3
                className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary sm:text-[17px] lg:text-[18px]"
                data-editable="home-destination-4-name"
              >
                Canada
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
                className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary sm:text-[17px] lg:text-[18px]"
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
                className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary sm:text-[17px] lg:text-[18px]"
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
                className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary sm:text-[17px] lg:text-[18px]"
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
                className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary sm:text-[17px] lg:text-[18px]"
                data-editable="home-destination-8-name"
              >
                France
              </h3>
            }
          />

          <DestinationCard
            href="/destination/thailand"
            image={
              <img
                data-editable="home-destination-9-image"
                className="block h-full w-full object-cover transition-transform duration-[400ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-[1.1]"
                src="/images/dest-thailand.jpg"
                alt="Limestone karsts and longtail boat in Thailand"
              loading="lazy"
              decoding="async"
              />
            }
            title={
              <h3
                className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary sm:text-[17px] lg:text-[18px]"
                data-editable="home-destination-9-name"
              >
                Thailand
              </h3>
            }
          />

          <DestinationCard
            href="/destination/norway"
            image={
              <img
                data-editable="home-destination-10-image"
                className="block h-full w-full object-cover transition-transform duration-[400ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-[1.1]"
                src="/images/dest-norway.jpg"
                alt="Dramatic fjord cliffs and calm water in Norway"
              loading="lazy"
              decoding="async"
              />
            }
            title={
              <h3
                className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary sm:text-[17px] lg:text-[18px]"
                data-editable="home-destination-10-name"
              >
                Norway
              </h3>
            }
          />
            </div>
          </div>

          <button
            type="button"
            className="absolute bottom-[-56px] right-[52px] inline-flex h-[40px] w-[40px] cursor-pointer items-center justify-center rounded-full border-0 bg-surface-alt text-accent transition-colors duration-300 hover:bg-accent hover:text-on-accent focus-visible:bg-accent focus-visible:text-on-accent lg:bottom-[-84px] lg:right-[70px] lg:h-[56px] lg:w-[56px]"
            aria-label="Previous destination"
            onClick={handlePrev}
          >
            <ChevronLeft className="h-[20px] w-[20px] lg:h-[24px] lg:w-[24px]" strokeWidth={2} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="absolute bottom-[-56px] right-0 inline-flex h-[40px] w-[40px] cursor-pointer items-center justify-center rounded-full border-0 bg-surface-alt text-accent transition-colors duration-300 hover:bg-accent hover:text-on-accent focus-visible:bg-accent focus-visible:text-on-accent lg:bottom-[-84px] lg:h-[56px] lg:w-[56px]"
            aria-label="Next destination"
            onClick={handleNext}
          >
            <ChevronRight className="h-[20px] w-[20px] lg:h-[24px] lg:w-[24px]" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </Container>
    </section>
  );
}
