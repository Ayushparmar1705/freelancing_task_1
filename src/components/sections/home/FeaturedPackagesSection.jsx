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
      className="reveal-section py-[48px] min-[576px]:py-[64px] min-[992px]:py-[80px]"
      data-page-id="home"
      data-section-id="home-packages"
    >
      <Container>
        <div className="mb-[40px] flex flex-col items-center justify-center gap-y-[20px] text-center min-[576px]:mb-[48px] min-[992px]:mb-[64px] min-[992px]:flex-row min-[992px]:items-end min-[992px]:justify-between min-[992px]:text-left">
          <div className="max-w-[600px]">
            <h2
              className="m-0 font-display text-[40px] font-medium leading-[1.14] tracking-[0px] text-ink min-[576px]:text-[48px] min-[576px]:leading-[1.16] min-[992px]:text-[56px] min-[992px]:leading-[1.14]"
              data-editable="home-packages-title"
            >
              Featured Packages
            </h2>
            <p
              className="mb-0 mt-[8px] text-[16px] font-normal leading-[24px] text-[#4D4D4D] min-[576px]:mt-[12px] min-[992px]:mt-[16px]"
              data-editable="home-packages-subtitle"
            >
              Handpicked tours and escapes loved by our travelers.
            </p>
          </div>
          <PillButton href="/packages">
            <span data-editable="home-packages-cta-label">Explore All</span>
          </PillButton>
        </div>

        <div className="grid grid-cols-1 gap-[20px] min-[992px]:grid-cols-2">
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
                className="m-0 text-[20px] font-medium leading-[1.28] text-ink-secondary min-[576px]:text-[24px] min-[992px]:text-[28px]"
                data-editable="home-package-1-title"
              >
                Kyoto – A Tranquil Escape
              </h3>
            }
            location={<span data-editable="home-package-1-location">Kyoto, Japan</span>}
            duration={<span data-editable="home-package-1-duration">7 Day 6 Night</span>}
            priceBlock={
              <div>
                <p className="m-0 text-[12px] leading-[1.5] text-[#676767] min-[992px]:text-[14px] min-[992px]:leading-[22px]" data-editable="home-package-1-price-prefix">
                  Start from
                </p>
                <div className="flex items-end gap-[4px]">
                  <p
                    className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary min-[576px]:text-[17px] min-[992px]:text-[18px]"
                    data-editable="home-package-1-price"
                  >
                    $799
                  </p>
                  <p className="mb-[4px] mt-0 text-[10px] leading-[1.2] text-[#808080] min-[992px]:text-[12px]" data-editable="home-package-1-price-unit">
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
                className="m-0 text-[20px] font-medium leading-[1.28] text-ink-secondary min-[576px]:text-[24px] min-[992px]:text-[28px]"
                data-editable="home-package-2-title"
              >
                Phuket – A Serene Beach Getaway
              </h3>
            }
            location={<span data-editable="home-package-2-location">Phuket, Thailand</span>}
            duration={<span data-editable="home-package-2-duration">7 Day 6 Night</span>}
            priceBlock={
              <div>
                <p className="m-0 text-[12px] leading-[1.5] text-[#676767] min-[992px]:text-[14px] min-[992px]:leading-[22px]" data-editable="home-package-2-price-prefix">
                  Start from
                </p>
                <div className="flex items-end gap-[4px]">
                  <p
                    className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary min-[576px]:text-[17px] min-[992px]:text-[18px]"
                    data-editable="home-package-2-price"
                  >
                    $1199
                  </p>
                  <p className="mb-[4px] mt-0 text-[10px] leading-[1.2] text-[#808080] min-[992px]:text-[12px]" data-editable="home-package-2-price-unit">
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
                className="m-0 text-[20px] font-medium leading-[1.28] text-ink-secondary min-[576px]:text-[24px] min-[992px]:text-[28px]"
                data-editable="home-package-3-title"
              >
                Bali – Island Escape
              </h3>
            }
            location={<span data-editable="home-package-3-location">Bali, Indonesia</span>}
            duration={<span data-editable="home-package-3-duration">7 Day 6 Night</span>}
            priceBlock={
              <div>
                <p className="m-0 text-[12px] leading-[1.5] text-[#676767] min-[992px]:text-[14px] min-[992px]:leading-[22px]" data-editable="home-package-3-price-prefix">
                  Start from
                </p>
                <div className="flex items-end gap-[4px]">
                  <p
                    className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary min-[576px]:text-[17px] min-[992px]:text-[18px]"
                    data-editable="home-package-3-price"
                  >
                    $899
                  </p>
                  <p className="mb-[4px] mt-0 text-[10px] leading-[1.2] text-[#808080] min-[992px]:text-[12px]" data-editable="home-package-3-price-unit">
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
                className="m-0 text-[20px] font-medium leading-[1.28] text-ink-secondary min-[576px]:text-[24px] min-[992px]:text-[28px]"
                data-editable="home-package-4-title"
              >
                Zhangjiajie – A Majestic Getaway
              </h3>
            }
            location={<span data-editable="home-package-4-location">Zhangjiajie, China</span>}
            duration={<span data-editable="home-package-4-duration">7 Day 6 Night</span>}
            priceBlock={
              <div>
                <p className="m-0 text-[12px] leading-[1.5] text-[#676767] min-[992px]:text-[14px] min-[992px]:leading-[22px]" data-editable="home-package-4-price-prefix">
                  Start from
                </p>
                <div className="flex items-end gap-[4px]">
                  <p
                    className="m-0 text-[16px] font-bold leading-[1.1] text-ink-secondary min-[576px]:text-[17px] min-[992px]:text-[18px]"
                    data-editable="home-package-4-price"
                  >
                    $1549
                  </p>
                  <p className="mb-[4px] mt-0 text-[10px] leading-[1.2] text-[#808080] min-[992px]:text-[12px]" data-editable="home-package-4-price-unit">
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
