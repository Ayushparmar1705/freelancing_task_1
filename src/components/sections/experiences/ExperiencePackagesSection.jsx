import {
  Compass,
  Gem,
  Heart,
  Landmark,
  Mountain,
  PawPrint,
  Umbrella,
  Users,
} from 'lucide-react';
import Container from '../../ui/Container';
import PackageCard from '../../ui/PackageCard';
import PillButton from '../../ui/PillButton';

const EXPERIENCE_ICONS = {
  adventure: Compass,
  beach: Umbrella,
  honeymoon: Heart,
  luxury: Gem,
  family: Users,
  cultural: Landmark,
  mountain: Mountain,
  wildlife: PawPrint,
};

/**
 * Experience detail section (/find-trips/:slug) matching the live website's
 * centered icon + heading and 2-column grid of curated PackageCards.
 */
export default function ExperiencePackagesSection({ slug, experience, packages }) {
  const Icon = EXPERIENCE_ICONS[experience.iconKey] || Compass;

  return (
    <section
      id="section"
      data-page-id={`find-trips-${slug}`}
      data-section-id={`find-trips-${slug}-packages`}
      className="bg-[#FFFDF5] pb-[48px] pt-[130px] md:pb-[64px] md:pt-[140px] lg:pb-[80px] lg:pt-[178px]"
    >
      <Container>
        <div className="mb-[40px] flex flex-col items-center justify-center gap-[16px] text-center md:mb-[48px] lg:mb-[64px] lg:gap-[20px]">
          <Icon
            className="h-[64px] w-[64px] text-[#3D4721] md:h-[80px] md:w-[80px] lg:h-[100px] lg:w-[100px]"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <h1
            className="m-0 text-[40px] font-medium leading-[1.14em] tracking-normal text-[#1A1A1A] md:text-[48px] md:leading-[1.16em] lg:text-[56px] lg:leading-[1.14em]"
            data-editable={`find-trips-${slug}-title`}
          >
            {experience.name}
          </h1>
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
                    data-editable={`find-trips-${slug}-package-${cardNum}-image`}
                  loading="lazy"
                  decoding="async"
                  />
                }
                title={
                  <h3
                    className="m-0 text-[20px] font-medium leading-[1.28] text-ink-secondary sm:text-[24px] lg:text-[28px]"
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
                      className="m-0 text-[12px] leading-[1.5] text-[#676767] lg:text-[14px] lg:leading-[22px]"
                      data-editable={`find-trips-${slug}-package-${cardNum}-price-label`}
                    >
                      Start from
                    </p>
                    <div className="flex items-end gap-[4px]">
                      <p
                        className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary sm:text-[17px] lg:text-[18px]"
                        data-editable={`find-trips-${slug}-package-${cardNum}-price`}
                      >
                        {pkg.price}
                      </p>
                      <p
                        className="mb-[4px] mt-0 text-[10px] leading-[1.2] text-[#808080] lg:text-[12px]"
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
