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
        <div className="grid grid-cols-1 gap-x-[64px] gap-y-[40px] min-[576px]:gap-y-[64px] min-[992px]:grid-cols-2 min-[992px]:grid-rows-[minmax(75px,1fr)] min-[992px]:gap-y-[16px]">
          <div className="flex flex-col items-start justify-center min-[992px]:items-center min-[992px]:pl-[48px]">
            <h1
              className="m-0 w-full font-display text-[32px] font-medium leading-[1.1] tracking-[0px] text-ink min-[576px]:text-[48px] min-[992px]:text-[56px]"
              data-editable="destinations-hero-title"
            >
              Discover the World, Beyond the Ordinary
            </h1>
            <p
              className="mt-[8px] w-full text-[16px] font-normal leading-[24px] text-muted min-[576px]:mt-[12px] min-[992px]:mt-[16px]"
              data-editable="destinations-hero-subtitle"
            >
              Browse our curated collection of countries and cities, each with unique experiences and handpicked packages.
            </p>
          </div>

          <div className="flex items-center justify-center">
            <img
              data-editable="destinations-hero-image"
              width={1296}
              height={975}
              className="block h-auto w-full max-w-[1296px]"
              src="/images/dest-hero-collage.jpg"
              alt="3D travel collage with olive suitcase, fedora hat, vintage camera, Chrysler Building, Alps, Mayan pyramid, Tokyo Tower, Colosseum, pagoda, beach, and airplane"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
