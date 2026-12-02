import Container from '../../ui/Container';
import PackageCard from '../../ui/PackageCard';
import PillButton from '../../ui/PillButton';
import { getPackageBySlug } from '../../../data/packagesData';

const ALL_PACKAGES_SLUGS = [
  'kyoto-a-tranquil-escape',
  'phuket-a-serene-beach-getaway',
  'bali-island-escape',
  'zhangjiajie-a-majestic-getaway',
  'paris-a-luxurious-cultural-retreat',
  'venice-a-luxurious-honeymoon-escape',
  'interlaken-a-mountain-paradise',
  'barcelona-a-cultural-haven',
];

/**
 * All Travel Packages index section displaying the centered page heading,
 * subtitle, and 2-column grid of 8 curated package cards with local images.
 */
export default function AllPackagesSection() {
  const packages = ALL_PACKAGES_SLUGS.map((slug) => getPackageBySlug(slug));

  return (
    <section
      id="section"
      data-page-id="packages"
      data-section-id="packages-all"
      className="bg-[#FFFDF5] pb-[48px] pt-[130px] md:pb-[64px] md:pt-[140px] lg:pb-[80px] lg:pt-[178px]"
    >
      <Container>
        <div className="mb-[40px] flex flex-col items-center justify-center text-center md:mb-[48px] lg:mb-[64px]">
          <h1
            className="m-0 text-[40px] font-medium leading-[1.14em] tracking-normal text-[#1A1A1A] md:text-[48px] md:leading-[1.16em] lg:text-[56px] lg:leading-[1.14em]"
            data-editable="packages-hero-title"
          >
            All Travel Packages
          </h1>
          <p
            className="mb-0 mt-[8px] text-[14px] font-normal leading-[1.5em] text-[#4D4D4D] md:mt-[12px] md:text-[15px] lg:mt-[16px] lg:text-[16px] lg:leading-[24px]"
            data-editable="packages-hero-subtitle"
          >
            Browse our complete collection of trips across destinations and experiences
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[20px] lg:grid-cols-2">
          {packages.map((pkg, idx) => {
            const cardNum = idx + 1;
            return (
              <PackageCard
                key={pkg.slug}
                image={
                  <img
                    src={pkg.image}
                    alt={pkg.alt}
                    className="block h-full w-full object-cover transition-transform duration-[400ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-[1.1]"
                    data-editable={`packages-card-${cardNum}-image`}
                  loading="lazy"
                  decoding="async"
                  />
                }
                title={
                  <h3
                    className="m-0 text-[20px] font-medium leading-[1.28] text-ink-secondary sm:text-[24px] lg:text-[28px]"
                    data-editable={`packages-card-${cardNum}-title`}
                  >
                    {pkg.title}
                  </h3>
                }
                location={
                  <span data-editable={`packages-card-${cardNum}-location`}>
                    {pkg.location}
                  </span>
                }
                duration={
                  <span data-editable={`packages-card-${cardNum}-duration`}>
                    {pkg.duration}
                  </span>
                }
                priceBlock={
                  <div>
                    <p
                      className="m-0 text-[12px] leading-[1.5] text-[#676767] lg:text-[14px] lg:leading-[22px]"
                      data-editable={`packages-card-${cardNum}-price-label`}
                    >
                      Start from
                    </p>
                    <div className="flex items-end gap-[4px]">
                      <p
                        className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary sm:text-[17px] lg:text-[18px]"
                        data-editable={`packages-card-${cardNum}-price`}
                      >
                        {pkg.price}
                      </p>
                      <p
                        className="mb-[4px] mt-0 text-[10px] leading-[1.2] text-[#808080] lg:text-[12px]"
                        data-editable={`packages-card-${cardNum}-per-person`}
                      >
                        Per Person
                      </p>
                    </div>
                  </div>
                }
                cta={
                  <PillButton href={`/packages/${pkg.slug}`}>
                    <span data-editable={`packages-card-${cardNum}-cta`}>
                      View Details
                    </span>
                  </PillButton>
                }
              />
            );
          })}
        </div>
      </Container>
    </section>
  );
}
