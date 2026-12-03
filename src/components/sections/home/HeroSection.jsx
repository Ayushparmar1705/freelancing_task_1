import { useEffect, useState } from 'react';
import Container from '../../ui/Container';
import PillButton from '../../ui/PillButton';

const SLIDE_COUNT = 5;

/**
 * Home hero section with headline, primary CTA, coastal highlight card, and 5-slide image carousel.
 */
export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SLIDE_COUNT);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  return (
    <section
      id="hero"
      className="pb-[48px] pt-[112px] min-[576px]:pb-[64px] min-[992px]:pb-[80px]"
      data-page-id="home"
      data-section-id="home-hero"
    >
      <Container>
        <div className="flex flex-col gap-y-[40px] min-[992px]:grid min-[992px]:grid-cols-2 min-[992px]:items-stretch min-[992px]:gap-[16px]">
          <div className="relative flex flex-col items-start justify-between gap-y-[24px] pt-[32px] min-[576px]:pt-[40px] min-[992px]:max-w-[516px] min-[992px]:gap-y-[16px] min-[992px]:pt-[146px]">
            <div className="min-[576px]:max-w-[400px] min-[992px]:max-w-none">
              <h1
                className="m-0 font-display text-[44px] font-medium leading-[1.2em] tracking-normal text-ink min-[576px]:text-[56px] min-[992px]:text-[72px] min-[992px]:leading-[72px] min-[992px]:tracking-[-2px]"
                data-editable="home-hero-title"
              >
                Discover Your Next Adventure
              </h1>
              <p
                className="mx-0 mb-[16px] mt-[8px] max-w-full text-[16px] font-normal leading-[24px] text-muted min-[576px]:mb-[24px] min-[576px]:mt-[16px] min-[576px]:max-w-[368px] min-[992px]:max-w-none"
                data-editable="home-hero-description"
              >
                Exclusive tours, handpicked stays, and unforgettable experiences crafted with care.
              </p>
              <PillButton href="#packages">
                <span data-editable="home-hero-cta-label">Find Your Escape</span>
              </PillButton>
            </div>

            <div className="group m-0 hidden w-full rounded-[12px] bg-surface-tint p-[4px] min-[576px]:absolute min-[576px]:bottom-0 min-[576px]:right-0 min-[576px]:block min-[576px]:max-w-[300px] min-[992px]:static min-[992px]:max-w-[350px]">
              <div className="mb-[4px] aspect-video overflow-hidden rounded-[12px]">
                <video
                  data-editable="home-hero-ocean-image"
                  className="block h-full w-full object-fill transition-transform duration-[400ms] group-hover:scale-105"
                  src="/videos/hero-travel.mp4"
                  poster="/images/ocean-escape.jpg"
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-label="Ocean escape travel video"
                />
              </div>
              <a
                href="#packages"
                className="flex items-center justify-between gap-[12px] rounded-[8px] bg-background p-[16px] text-[16px] font-medium leading-[24px] text-ink-secondary no-underline transition-colors duration-300 hover:bg-surface focus-visible:bg-surface"
              >
                <span data-editable="home-hero-ocean-label">Explore Ocean Packages</span>
                <span
                  className="inline-flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-full"
                  aria-hidden="true"
                >
                  <svg
                    width="24"
                    height="24"
                    fill="none"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-[24px] w-[24px]"
                  >
                    <rect width="24" height="24" fill="#3D4721" rx="12" />
                    <path
                      stroke="#F0F2E8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth=".9"
                      d="M12.833 8 17 12m0 0-4.167 4M17 12H7"
                    />
                  </svg>
                </span>
              </a>
            </div>
          </div>

          <div
            className="relative flex w-full flex-col"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div
              className="relative aspect-[1180/1536] w-full overflow-hidden rounded-[20px] bg-surface-alt"
              role="region"
              aria-roledescription="carousel"
              aria-label="Featured travel destinations"
            >
              <div
                className="flex h-full w-full transition-transform duration-[400ms] ease-[cubic-bezier(0.25,0.1,0.25,1)]"
                style={{ transform: `translateX(-${activeSlide * 100}%)` }}
              >
                <div className="h-full w-full shrink-0 grow-0 basis-full">
                  <img
                    data-editable="home-hero-slide-1-image"
                    className="block h-full w-full rounded-lg object-cover"
                    src="/images/hero-slide-1.jpg"
                    alt="Aerial view of coastal cliffs and turquoise ocean water"
                  />
                </div>
                <div className="h-full w-full shrink-0 grow-0 basis-full">
                  <img
                    data-editable="home-hero-slide-2-image"
                    className="block h-full w-full rounded-lg object-cover"
                    src="/images/hero-slide-2.jpg"
                    alt="Wooden boat gliding across a tranquil alpine lake"
                  />
                </div>
                <div className="h-full w-full shrink-0 grow-0 basis-full">
                  <img
                    data-editable="home-hero-slide-3-image"
                    className="block h-full w-full rounded-lg object-cover"
                    src="/images/hero-slide-3.jpg"
                    alt="Sunlit mountain valley and winding river at golden hour"
                  />
                </div>
                <div className="h-full w-full shrink-0 grow-0 basis-full">
                  <img
                    data-editable="home-hero-slide-4-image"
                    className="block h-full w-full rounded-lg object-cover"
                    src="/images/hero-slide-4.jpg"
                    alt="Scenic desert highway stretching toward distant canyon mesas"
                  />
                </div>
                <div className="h-full w-full shrink-0 grow-0 basis-full">
                  <img
                    data-editable="home-hero-slide-5-image"
                    className="block h-full w-full rounded-lg object-cover"
                    src="/images/hero-slide-5.jpg"
                    alt="Open road winding through lush green coastal highlands"
                  />
                </div>
              </div>

              <div
                className="absolute bottom-[16px] left-1/2 z-[2] m-0 flex h-[14px] w-[90px] -translate-x-1/2 items-center justify-center gap-x-[4px] rounded-full bg-ink-secondary"
                role="group"
                aria-label="Slide controls"
              >
                <button
                  type="button"
                  className={
                    activeSlide === 0
                      ? 'h-[8px] w-[32px] cursor-pointer rounded-full border-0 bg-surface p-0 transition-[width] duration-300'
                      : 'h-[8px] w-[8px] cursor-pointer rounded-full border-0 bg-surface p-0 transition-[width] duration-300'
                  }
                  aria-label="Go to slide 1"
                  aria-pressed={activeSlide === 0}
                  onClick={() => setActiveSlide(0)}
                />
                <button
                  type="button"
                  className={
                    activeSlide === 1
                      ? 'h-[8px] w-[32px] cursor-pointer rounded-full border-0 bg-surface p-0 transition-[width] duration-300'
                      : 'h-[8px] w-[8px] cursor-pointer rounded-full border-0 bg-surface p-0 transition-[width] duration-300'
                  }
                  aria-label="Go to slide 2"
                  aria-pressed={activeSlide === 1}
                  onClick={() => setActiveSlide(1)}
                />
                <button
                  type="button"
                  className={
                    activeSlide === 2
                      ? 'h-[8px] w-[32px] cursor-pointer rounded-full border-0 bg-surface p-0 transition-[width] duration-300'
                      : 'h-[8px] w-[8px] cursor-pointer rounded-full border-0 bg-surface p-0 transition-[width] duration-300'
                  }
                  aria-label="Go to slide 3"
                  aria-pressed={activeSlide === 2}
                  onClick={() => setActiveSlide(2)}
                />
                <button
                  type="button"
                  className={
                    activeSlide === 3
                      ? 'h-[8px] w-[32px] cursor-pointer rounded-full border-0 bg-surface p-0 transition-[width] duration-300'
                      : 'h-[8px] w-[8px] cursor-pointer rounded-full border-0 bg-surface p-0 transition-[width] duration-300'
                  }
                  aria-label="Go to slide 4"
                  aria-pressed={activeSlide === 3}
                  onClick={() => setActiveSlide(3)}
                />
                <button
                  type="button"
                  className={
                    activeSlide === 4
                      ? 'h-[8px] w-[32px] cursor-pointer rounded-full border-0 bg-surface p-0 transition-[width] duration-300'
                      : 'h-[8px] w-[8px] cursor-pointer rounded-full border-0 bg-surface p-0 transition-[width] duration-300'
                  }
                  aria-label="Go to slide 5"
                  aria-pressed={activeSlide === 4}
                  onClick={() => setActiveSlide(4)}
                />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
