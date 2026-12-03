import Container from '../../ui/Container';
import PackageCard from '../../ui/PackageCard';
import PillButton from '../../ui/PillButton';
import { getPackageSlug } from '../../../data/packagesData';

/**
 * Destination detail section displaying the country heading and its curated package cards.
 */
export default function DestinationPackagesSection({ slug, destination }) {
  return (
    <section
      id="destination-packages"
      className="reveal-section pb-[48px] pt-[130px] min-[576px]:pb-[64px] min-[576px]:pt-[140px] min-[992px]:pb-[80px] min-[992px]:pt-[178px]"
      data-page-id={`destination-${slug}`}
      data-section-id="destination-detail-packages"
    >
      <Container>
        <div className="mb-[40px] flex flex-col items-center justify-center text-center min-[576px]:mb-[48px] min-[992px]:mb-[64px]">
          <h1
            className="m-0 font-display text-[40px] font-medium leading-[1.14] tracking-[0px] text-ink min-[576px]:text-[48px] min-[992px]:text-[56px]"
            data-editable={`destination-${slug}-title`}
          >
            {destination.name}
          </h1>
        </div>

        <div className="grid grid-cols-1 gap-[20px] min-[992px]:grid-cols-2">
          {destination.packages.map((pkg, index) => {
            const cardNum = index + 1;
            return (
              <PackageCard
                key={pkg.title}
                image={
                  <img
                    data-editable={`destination-${slug}-package-${cardNum}-image`}
                    className="block h-full w-full object-cover transition-transform duration-[400ms] group-hover:scale-[1.04]"
                    src={pkg.image}
                    alt={pkg.alt}
                  loading="lazy"
                  decoding="async"
                  />
                }
                title={
                  <h3
                    className="m-0 text-[20px] font-medium leading-[1.28] text-ink-secondary min-[576px]:text-[24px] min-[992px]:text-[28px]"
                    data-editable={`destination-${slug}-package-${cardNum}-title`}
                  >
                    {pkg.title}
                  </h3>
                }
                location={
                  <span data-editable={`destination-${slug}-package-${cardNum}-location`}>
                    {pkg.location}
                  </span>
                }
                duration={
                  <span data-editable={`destination-${slug}-package-${cardNum}-duration`}>
                    {pkg.duration}
                  </span>
                }
                priceBlock={
                  <div>
                    <p
                      className="m-0 text-[12px] leading-[1.5] text-[#676767] min-[992px]:text-[14px] min-[992px]:leading-[22px]"
                      data-editable={`destination-${slug}-package-${cardNum}-price-prefix`}
                    >
                      Start from
                    </p>
                    <div className="flex items-end gap-[4px]">
                      <p
                        className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary min-[576px]:text-[17px] min-[992px]:text-[18px]"
                        data-editable={`destination-${slug}-package-${cardNum}-price`}
                      >
                        {pkg.price}
                      </p>
                      <p
                        className="mb-[4px] mt-0 text-[10px] leading-[1.2] text-[#808080] min-[992px]:text-[12px]"
                        data-editable={`destination-${slug}-package-${cardNum}-price-unit`}
                      >
                        Per Person
                      </p>
                    </div>
                  </div>
                }
                cta={
                  <PillButton href={`/packages/${getPackageSlug(pkg.title)}`}>
                    <span data-editable={`destination-${slug}-package-${cardNum}-cta`}>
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
