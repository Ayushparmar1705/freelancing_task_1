import Container from '../../ui/Container';

/**
 * Split hero banner section for the Destinations page.
 */
export default function DestinationsHeroSection() {
  return (
    <section
      id="destinations-hero"
      className="reveal-section pb-[48px] pt-[130px] min-[576px]:pb-[64px] min-[576px]:pt-[140px] min-[992px]:pb-[80px] min-[992px]:pt-[178px]"
      data-page-id="destinations"
      data-section-id="destinations-hero"
    >
      <Container>
        <div className="grid grid-cols-1 gap-x-[64px] gap-y-[40px] min-[576px]:gap-y-[64px] min-[992px]:grid-cols-2 min-[992px]:gap-y-[16px]">
          <div className="flex flex-col items-start justify-center min-[992px]:pl-[48px]">
            <h1
              className="m-0 font-display text-[32px] font-medium leading-[1.1] tracking-[0px] text-ink min-[576px]:text-[48px] min-[992px]:text-[56px]"
              data-editable="destinations-hero-title"
            >
              Discover the World, Beyond the Ordinary
            </h1>
            <p
              className="mt-[8px] text-[16px] leading-[24px] text-muted min-[576px]:mt-[12px] min-[992px]:mt-[16px]"
              data-editable="destinations-hero-subtitle"
            >
              Browse our curated collection of countries and cities, each with unique experiences and handpicked packages.
            </p>
          </div>

          <div className="flex items-center justify-center min-[992px]:block">
            <img
              data-editable="destinations-hero-image"
              className="block h-auto w-full max-w-full object-fill"
              src="/images/dest-hero-collage.jpg"
              alt="3D travel collage with vintage suitcase, globe, tropical beach, mountains, hot air balloon, and airplane"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
