import Container from '../../ui/Container';
import PackageCard from '../../ui/PackageCard';
import PillButton from '../../ui/PillButton';

/**
 * Experience detail section (/find-trips/:slug) matching the live website's
 * centered icon + heading and 2-column grid of curated PackageCards.
 */
export default function ExperiencePackagesSection({ slug, experience, packages }) {
  return (
    <section
      id="section"
      data-page-id={`find-trips-${slug}`}
      data-section-id={`find-trips-${slug}-packages`}
      className="bg-[#FFFDF5] pb-[48px] pt-[130px] min-[576px]:pb-[64px] min-[576px]:pt-[140px] min-[992px]:pb-[80px] min-[992px]:pt-[178px]"
    >
      <Container>
        <div className="mb-[40px] flex flex-col items-center justify-center gap-[16px] text-center min-[576px]:mb-[48px] min-[992px]:mb-[64px] min-[992px]:gap-[20px]">
          <img
            className="block h-[64px] w-[64px] object-contain min-[576px]:h-[80px] min-[576px]:w-[80px] min-[992px]:h-[100px] min-[992px]:w-[100px]"
            src={`/images/icons/${experience.iconKey}.webp`}
            alt=""
            width="100"
            height="100"
            loading="lazy"
            decoding="async"
          />
          <h1
            className="m-0 text-[40px] font-medium leading-[1.14em] tracking-normal text-[#1A1A1A] min-[576px]:text-[48px] min-[576px]:leading-[1.16em] min-[992px]:text-[56px] min-[992px]:leading-[1.14em]"
            data-editable={`find-trips-${slug}-title`}
          >
            {experience.name}
          </h1>
        </div>

        <div className="grid grid-cols-1 gap-[20px] min-[992px]:grid-cols-2">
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
                    data-editable={`find-trips-${slug}-package-${cardNum}-image`}
                  loading="lazy"
                  decoding="async"
                  />
                }
                title={
                  <h3
                    className="m-0 text-[20px] font-medium leading-[1.28] text-ink-secondary min-[576px]:text-[24px] min-[992px]:text-[28px]"
                    data-editable={`find-trips-${slug}-package-${cardNum}-title`}
                  >
                    {pkg.title}
                  </h3>
                }
                location={
                  <span data-editable={`find-trips-${slug}-package-${cardNum}-location`}>
                    {pkg.location}
                  </span>
                }
                duration={
                  <span data-editable={`find-trips-${slug}-package-${cardNum}-duration`}>
                    {pkg.duration}
                  </span>
                }
                priceBlock={
                  <div>
                    <p
                      className="m-0 text-[12px] leading-[1.5] text-[#676767] min-[992px]:text-[14px] min-[992px]:leading-[22px]"
                      data-editable={`find-trips-${slug}-package-${cardNum}-price-label`}
                    >
                      Start from
                    </p>
                    <div className="flex items-end gap-[4px]">
                      <p
                        className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary min-[576px]:text-[17px] min-[992px]:text-[18px]"
                        data-editable={`find-trips-${slug}-package-${cardNum}-price`}
                      >
                        {pkg.price}
                      </p>
                      <p
                        className="mb-[4px] mt-0 text-[10px] leading-[1.2] text-[#808080] min-[992px]:text-[12px]"
                        data-editable={`find-trips-${slug}-package-${cardNum}-per-person`}
                      >
                        Per Person
                      </p>
                    </div>
                  </div>
                }
                cta={
                  <PillButton href={`/packages/${pkg.slug}`}>
                    <span data-editable={`find-trips-${slug}-package-${cardNum}-cta`}>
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
