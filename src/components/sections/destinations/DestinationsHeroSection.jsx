import Container from '../../ui/Container';

/**
 * Split hero banner section for the Destinations page.
 */
export default function DestinationsHeroSection() {
  return (
    <section
      id="destinations-hero"
      className="reveal-section pb-[48px] pt-[130px] sm:pb-[64px] sm:pt-[140px] lg:pb-[80px] lg:pt-[178px]"
      data-page-id="destinations"
      data-section-id="destinations-hero"
    >
      <Container>
        <div className="grid grid-cols-1 gap-x-[64px] gap-y-[40px] sm:gap-y-[64px] lg:grid-cols-2 lg:gap-y-[16px]">
          <div className="flex flex-col items-start justify-center lg:pl-[48px]">
            <h1
              className="m-0 font-display text-[32px] font-medium leading-[1.1] tracking-[0px] text-ink sm:text-[48px] lg:text-[56px]"
              data-editable="destinations-hero-title"
            >
              Discover the World, Beyond the Ordinary
            </h1>
            <p
              className="mt-[8px] text-[14px] leading-[24px] text-muted sm:mt-[12px] sm:text-[15px] lg:mt-[16px] lg:text-[16px]"
              data-editable="destinations-hero-subtitle"
            >
              Browse our curated collection of countries and cities, each with unique experiences and handpicked packages.
            </p>
          </div>

          <div className="flex items-center justify-center">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-surface-alt">
              <img
                data-editable="destinations-hero-image"
                className="block h-full w-full object-cover"
                src="/images/dest-banner.jpg"
                alt="Scenic coastal cliffside and turquoise waters welcoming travelers"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
