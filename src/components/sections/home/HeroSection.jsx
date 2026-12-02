import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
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
      className="pb-[48px] pt-[112px] sm:pb-[64px] lg:pb-[80px]"
      data-page-id="home"
      data-section-id="home-hero"
    >
      <Container>
        <div className="flex flex-col gap-y-[40px] lg:grid lg:grid-cols-2 lg:items-stretch lg:gap-[16px]">
          <div className="relative flex flex-col items-start justify-between gap-y-[24px] pt-[32px] sm:pt-[40px] lg:max-w-[516px] lg:gap-y-[16px] lg:pt-[146px]">
            <div>
              <h1
                className="m-0 font-display text-[44px] font-medium leading-[1] tracking-normal text-ink sm:text-[56px] sm:leading-[1.2em] lg:text-[72px] lg:leading-[72px] lg:tracking-[-2px]"
                data-editable="home-hero-title"
              >
                Discover Your Next Adventure
              </h1>
              <p
                className="mx-0 mb-[16px] mt-[8px] max-w-full text-[14px] font-normal leading-[1.5em] text-muted sm:my-[16px_0_24px] sm:max-w-[368px] sm:text-[15px] lg:mb-[24px] lg:mt-[16px] lg:max-w-none lg:text-[16px] lg:leading-[24px]"
                data-editable="home-hero-description"
              >
                Exclusive tours, handpicked stays, and unforgettable experiences crafted with care.
              </p>
              <PillButton href="#packages">
                <span data-editable="home-hero-cta-label">Find Your Escape</span>
              </PillButton>
            </div>

            <div className="group m-0 w-full max-w-full rounded-md bg-surface-tint p-[4px] sm:absolute sm:bottom-0 sm:right-0 sm:max-w-[300px] lg:static lg:max-w-[350px]">
              <div className="mb-[4px] aspect-video overflow-hidden rounded-md">
                <video
                  data-editable="home-hero-ocean-image"
                  className="block h-full w-full object-cover transition-transform duration-[400ms] group-hover:scale-105"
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
                className="flex items-center justify-between gap-[12px] rounded-sm bg-background p-[16px] text-[16px] font-medium leading-[1.4] text-ink-secondary no-underline transition-colors duration-300 hover:bg-surface focus-visible:bg-surface"
              >
                <span data-editable="home-hero-ocean-label">Explore Ocean Packages</span>
                <span
                  className="inline-flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-full bg-accent text-surface-alt"
                  aria-hidden="true"
                >
                  <ArrowRight className="h-[13px] w-[13px]" strokeWidth={1.75} />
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
              className="relative h-[360px] w-full overflow-hidden rounded-lg bg-surface-alt sm:h-[520px] lg:h-[860px]"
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
