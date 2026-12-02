import Container from '../../ui/Container';
import PackageCard from '../../ui/PackageCard';
import PillButton from '../../ui/PillButton';

/**
 * Home section displaying 4 featured travel packages.
 */
export default function FeaturedPackagesSection() {
  return (
    <section
      id="packages"
      className="reveal-section py-[48px] sm:py-[64px] lg:py-[80px]"
      data-page-id="home"
      data-section-id="home-packages"
    >
      <Container>
        <div className="mb-[40px] flex flex-col items-center justify-center gap-y-[20px] text-center sm:mb-[48px] lg:mb-[64px] lg:flex-row lg:items-end lg:justify-between lg:text-left">
          <div className="max-w-[600px]">
            <h2
              className="m-0 font-display text-[40px] font-medium leading-[1.14] tracking-[0px] text-ink sm:text-[48px] sm:leading-[1.16] lg:text-[56px] lg:leading-[1.14]"
              data-editable="home-packages-title"
            >
              Featured Packages
            </h2>
            <p
              className="mb-0 mt-[8px] text-[14px] font-normal leading-[1.5em] text-[#4D4D4D] sm:mt-[12px] sm:text-[15px] lg:mt-[16px] lg:text-[16px]"
              data-editable="home-packages-subtitle"
            >
              Handpicked tours and escapes loved by our travelers.
            </p>
          </div>
          <PillButton href="/packages">
            <span data-editable="home-packages-cta-label">Explore All</span>
          </PillButton>
        </div>

        <div className="grid grid-cols-1 gap-[20px] lg:grid-cols-2">
          <PackageCard
            image={
              <img
                data-editable="home-package-1-image"
                className="block h-full w-full object-cover transition-transform duration-[400ms] group-hover:scale-[1.04]"
                src="/images/pkg-kyoto.jpg"
                alt="Historic wooden pagoda and autumn maples in Kyoto"
              loading="lazy"
              decoding="async"
              />
            }
            title={
              <h3
                className="m-0 text-[20px] font-medium leading-[1.28] text-ink-secondary sm:text-[24px] lg:text-[28px]"
                data-editable="home-package-1-title"
              >
                Kyoto – A Tranquil Escape
              </h3>
            }
            location={<span data-editable="home-package-1-location">Kyoto, Japan</span>}
            duration={<span data-editable="home-package-1-duration">7 Day 6 Night</span>}
            priceBlock={
              <div>
                <p className="m-0 text-[12px] leading-[1.5] text-[#676767] lg:text-[14px] lg:leading-[22px]" data-editable="home-package-1-price-prefix">
                  Start from
                </p>
                <div className="flex items-end gap-[4px]">
                  <p
                    className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary sm:text-[17px] lg:text-[18px]"
                    data-editable="home-package-1-price"
                  >
                    $799
                  </p>
                  <p className="mb-[4px] mt-0 text-[10px] leading-[1.2] text-[#808080] lg:text-[12px]" data-editable="home-package-1-price-unit">
                    Per Person
                  </p>
                </div>
              </div>
            }
            cta={
              <PillButton href="/packages/kyoto-a-tranquil-escape">
                <span data-editable="home-package-1-cta">View Details</span>
              </PillButton>
            }
          />

          <PackageCard
            image={
              <img
                data-editable="home-package-2-image"
                className="block h-full w-full object-cover transition-transform duration-[400ms] group-hover:scale-[1.04]"
                src="/images/pkg-phuket-beach.jpg"
                alt="Tropical beach in Phuket with turquoise Andaman water and longtail boat"
              loading="lazy"
              decoding="async"
              />
            }
            title={
              <h3
                className="m-0 text-[20px] font-medium leading-[1.28] text-ink-secondary sm:text-[24px] lg:text-[28px]"
                data-editable="home-package-2-title"
              >
                Phuket – A Serene Beach Getaway
              </h3>
            }
            location={<span data-editable="home-package-2-location">Phuket, Thailand</span>}
            duration={<span data-editable="home-package-2-duration">7 Day 6 Night</span>}
            priceBlock={
              <div>
                <p className="m-0 text-[12px] leading-[1.5] text-[#676767] lg:text-[14px] lg:leading-[22px]" data-editable="home-package-2-price-prefix">
                  Start from
                </p>
                <div className="flex items-end gap-[4px]">
                  <p
                    className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary sm:text-[17px] lg:text-[18px]"
                    data-editable="home-package-2-price"
                  >
                    $1199
                  </p>
                  <p className="mb-[4px] mt-0 text-[10px] leading-[1.2] text-[#808080] lg:text-[12px]" data-editable="home-package-2-price-unit">
                    Per Person
                  </p>
                </div>
              </div>
            }
            cta={
              <PillButton href="/packages/phuket-a-serene-beach-getaway">
                <span data-editable="home-package-2-cta">View Details</span>
              </PillButton>
            }
          />

          <PackageCard
            image={
              <img
                data-editable="home-package-3-image"
                className="block h-full w-full object-cover transition-transform duration-[400ms] group-hover:scale-[1.04]"
                src="/images/pkg-bali.jpg"
                alt="Emerald terraced hills and tropical palms in Bali"
              loading="lazy"
              decoding="async"
              />
            }
            title={
              <h3
                className="m-0 text-[20px] font-medium leading-[1.28] text-ink-secondary sm:text-[24px] lg:text-[28px]"
                data-editable="home-package-3-title"
              >
                Bali – Island Escape
              </h3>
            }
            location={<span data-editable="home-package-3-location">Bali, Indonesia</span>}
            duration={<span data-editable="home-package-3-duration">7 Day 6 Night</span>}
            priceBlock={
              <div>
                <p className="m-0 text-[12px] leading-[1.5] text-[#676767] lg:text-[14px] lg:leading-[22px]" data-editable="home-package-3-price-prefix">
                  Start from
                </p>
                <div className="flex items-end gap-[4px]">
                  <p
                    className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary sm:text-[17px] lg:text-[18px]"
                    data-editable="home-package-3-price"
                  >
                    $899
                  </p>
                  <p className="mb-[4px] mt-0 text-[10px] leading-[1.2] text-[#808080] lg:text-[12px]" data-editable="home-package-3-price-unit">
                    Per Person
                  </p>
                </div>
              </div>
            }
            cta={
              <PillButton href="/packages/bali-island-escape">
                <span data-editable="home-package-3-cta">View Details</span>
              </PillButton>
            }
          />

          <PackageCard
            image={
              <img
                data-editable="home-package-4-image"
                className="block h-full w-full object-cover transition-transform duration-[400ms] group-hover:scale-[1.04]"
                src="/images/pkg-banff.jpg"
                alt="Zhangjiajie misty sandstone peaks and lush valley"
              loading="lazy"
              decoding="async"
              />
            }
            title={
              <h3
                className="m-0 text-[20px] font-medium leading-[1.28] text-ink-secondary sm:text-[24px] lg:text-[28px]"
                data-editable="home-package-4-title"
              >
                Zhangjiajie – A Majestic Getaway
              </h3>
            }
            location={<span data-editable="home-package-4-location">Zhangjiajie, China</span>}
            duration={<span data-editable="home-package-4-duration">7 Day 6 Night</span>}
            priceBlock={
              <div>
                <p className="m-0 text-[12px] leading-[1.5] text-[#676767] lg:text-[14px] lg:leading-[22px]" data-editable="home-package-4-price-prefix">
                  Start from
                </p>
                <div className="flex items-end gap-[4px]">
                  <p
                    className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary sm:text-[17px] lg:text-[18px]"
                    data-editable="home-package-4-price"
                  >
                    $1549
                  </p>
                  <p className="mb-[4px] mt-0 text-[10px] leading-[1.2] text-[#808080] lg:text-[12px]" data-editable="home-package-4-price-unit">
                    Per Person
                  </p>
                </div>
              </div>
            }
            cta={
              <PillButton href="/packages/zhangjiajie-a-majestic-getaway">
                <span data-editable="home-package-4-cta">View Details</span>
              </PillButton>
            }
          />
        </div>
      </Container>
    </section>
  );
}
