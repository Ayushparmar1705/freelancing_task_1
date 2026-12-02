import Container from '../../ui/Container';
import PackageCard from '../../ui/PackageCard';
import PillButton from '../../ui/PillButton';

/**
 * "Explore more like this" 2-column related packages section using reusable PackageCard.
 */
export default function RelatedPackagesSection({ currentSlug, packages }) {
  return (
    <section
      id="section-1"
      data-section-id={`package-related-${currentSlug}`}
      className="reveal-section bg-[#FFFDF5] py-16 md:py-20 lg:py-24"
    >
      <Container>
        <div className="mb-10 flex flex-col gap-3 md:mb-12">
          <h2
            className="m-0 text-[28px] font-medium leading-[1.15] tracking-[-0.02em] text-heading md:text-[36px] lg:text-[44px]"
            data-editable={`package-${currentSlug}-related-heading`}
          >
            Explore more like this
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {packages.map((pkg, idx) => {
            const cardNum = idx + 1;
            return (
              <PackageCard
                key={pkg.slug}
                image={
                  <img
                    src={pkg.image}
                    alt={pkg.alt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    data-editable={`package-${currentSlug}-related-${cardNum}-image`}
                  loading="lazy"
                  decoding="async"
                  />
                }
                title={
                  <h3
                    className="m-0 text-[20px] font-medium leading-[1.28] text-ink-secondary sm:text-[24px] lg:text-[28px]"
                    data-editable={`package-${currentSlug}-related-${cardNum}-title`}
                  >
                    {pkg.title}
                  </h3>
                }
                location={
                  <span data-editable={`package-${currentSlug}-related-${cardNum}-location`}>
                    {pkg.location}
                  </span>
                }
                duration={
                  <span data-editable={`package-${currentSlug}-related-${cardNum}-duration`}>
                    {pkg.duration}
                  </span>
                }
                priceBlock={
                  <div>
                    <p
                      className="m-0 text-[12px] leading-[1.5] text-[#676767] lg:text-[14px] lg:leading-[22px]"
                      data-editable={`package-${currentSlug}-related-${cardNum}-price-label`}
                    >
                      Start from
                    </p>
                    <div className="flex items-end gap-[4px]">
                      <p
                        className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary sm:text-[17px] lg:text-[18px]"
                        data-editable={`package-${currentSlug}-related-${cardNum}-price`}
                      >
                        {pkg.price}
                      </p>
                      <p
                        className="mb-[4px] mt-0 text-[10px] leading-[1.2] text-[#808080] lg:text-[12px]"
                        data-editable={`package-${currentSlug}-related-${cardNum}-per-person`}
                      >
                        Per Person
                      </p>
                    </div>
                  </div>
                }
                cta={
                  <PillButton href={`/packages/${pkg.slug}`}>
                    <span data-editable={`package-${currentSlug}-related-${cardNum}-cta`}>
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
