import { useSearchParams } from 'react-router-dom';
import Container from '../../ui/Container';
import PackageCard from '../../ui/PackageCard';
import PillButton from '../../ui/PillButton';
import { getPackageBySlug } from '../../../data/packagesData';

const ALL_PACKAGES_SLUGS = [
  // Page 1
  'kyoto-a-tranquil-escape',
  'phuket-a-serene-beach-getaway',
  'bali-island-escape',
  'zhangjiajie-a-majestic-getaway',
  'paris-a-luxurious-cultural-retreat',
  'venice-a-luxurious-honeymoon-escape',
  'interlaken-a-mountain-paradise',
  'barcelona-a-cultural-haven',
  // Page 2
  'maui-a-tropical-wildlife-escape',
  'cancun-an-adventurous-family-getaway',
  'banff-a-mountain-wonderland',
  'cairo-nile-timeless-wonders',
  'cape-town-a-luxurious-wildlife-escape',
  'maasai-mara-safari-expedition',
  'marrakech-a-cultural-oasis',
  'rio-de-janeiro-a-cultural-paradise',
];

const PACKAGES_PER_PAGE = 8;

/**
 * All Travel Packages index section displaying the centered page heading,
 * subtitle, 2-column grid of 8 packages per page, and live-styled numeric pagination.
 */
export default function AllPackagesSection() {
  const [searchParams, setSearchParams] = useSearchParams();
  const allPackages = ALL_PACKAGES_SLUGS.map((slug) => getPackageBySlug(slug)).filter(Boolean);
  const totalPages = Math.ceil(allPackages.length / PACKAGES_PER_PAGE);
  const rawPage = Number.parseInt(searchParams.get('page') || '1', 10);
  const currentPage =
    Number.isNaN(rawPage) || rawPage < 1 ? 1 : Math.min(rawPage, Math.max(1, totalPages));
  const startIndex = (currentPage - 1) * PACKAGES_PER_PAGE;
  const visiblePackages = allPackages.slice(startIndex, startIndex + PACKAGES_PER_PAGE);

  const handlePageChange = (page) => {
    const nextParams = new URLSearchParams(searchParams);
    if (page <= 1) {
      nextParams.delete('page');
    } else {
      nextParams.set('page', String(page));
    }
    setSearchParams(nextParams);
    if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="section"
      data-page-id="packages"
      data-section-id="packages-all"
      className="bg-[#FFFDF5] pb-[48px] pt-[130px] min-[576px]:pb-[64px] min-[576px]:pt-[140px] min-[992px]:pb-[80px] min-[992px]:pt-[178px]"
    >
      <Container>
        <div className="mb-[40px] flex flex-col items-center justify-center text-center min-[576px]:mb-[48px] min-[992px]:mb-[64px]">
          <h1
            className="m-0 text-[40px] font-medium leading-[1.14em] tracking-normal text-[#1A1A1A] min-[576px]:text-[48px] min-[576px]:leading-[1.16em] min-[992px]:text-[56px] min-[992px]:leading-[1.14em]"
            data-editable="packages-hero-title"
          >
            All Travel Packages
          </h1>
          <p
            className="mb-0 mt-[8px] text-[16px] font-normal leading-[24px] text-[#4D4D4D] min-[576px]:mt-[12px] min-[992px]:mt-[16px]"
            data-editable="packages-hero-subtitle"
          >
            Browse our complete collection of trips across destinations and experiences
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[20px] min-[992px]:grid-cols-2">
          {visiblePackages.map((pkg, idx) => {
            const cardNum = startIndex + idx + 1;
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

        {totalPages > 1 && (
          <nav
            className="mt-[40px] flex items-center justify-center gap-[8px] min-[576px]:mt-[48px] min-[992px]:mt-[64px]"
            aria-label="Packages pagination"
          >
            {Array.from({ length: totalPages }, (_, index) => {
              const page = index + 1;
              const isActive = page === currentPage;
              return (
                <button
                  key={page}
                  type="button"
                  onClick={() => handlePageChange(page)}
                  aria-label={`Page ${page}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex h-[32px] w-[32px] cursor-pointer items-center justify-center rounded-[8px] border-0 px-[10px] py-[4px] font-sans text-[16px] font-normal min-[576px]:h-[40px] min-[576px]:w-[40px] min-[576px]:px-[14px] min-[576px]:py-[6px] ${
                    isActive
                      ? 'bg-[#687B28] text-white'
                      : 'bg-[#DFE7D1] text-[#1A1A1A] active:bg-[#F0F2E8]'
                  }`}
                >
                  {page}
                </button>
              );
            })}
          </nav>
        )}
      </Container>
    </section>
  );
}
