import Container from '../../ui/Container';
import ExperienceCard from '../../ui/ExperienceCard';

const EXPERIENCE_ICONS = [
  { slug: 'adventure', title: 'Adventure' },
  { slug: 'beach', title: 'Beach' },
  { slug: 'honeymoon', title: 'Honeymoon' },
  { slug: 'luxury', title: 'Luxury' },
  { slug: 'family', title: 'Family' },
  { slug: 'cultural', title: 'Cultural' },
  { slug: 'mountain', title: 'Mountain' },
  { slug: 'wildlife', title: 'Wildlife' },
];

/**
 * Hero grid section displaying all 8 curated travel experience categories inside a sage-tinted card.
 */
export default function ExperiencesGridSection() {
  return (
    <section
      id="experiences-hero"
      className="reveal-section pb-[48px] pt-[130px] min-[576px]:pb-[64px] min-[576px]:pt-[140px] min-[992px]:pb-[80px] min-[992px]:pt-[178px]"
      data-page-id="experiences"
      data-section-id="experiences-grid"
    >
      <Container>
        <div className="rounded-lg bg-surface-tint px-[16px] py-[40px] min-[576px]:px-[40px] min-[576px]:pb-[56px] min-[576px]:pt-[64px] min-[992px]:pb-[80px]">
          <div className="mb-[40px] flex flex-col items-center justify-center text-center min-[576px]:mb-[48px] min-[992px]:mb-[64px]">
            <h1
              className="m-0 font-display text-[40px] font-medium leading-[1.14] tracking-[0px] text-ink min-[576px]:text-[48px] min-[992px]:text-[56px]"
              data-editable="experiences-hero-title"
            >
              Find Trips by Experience
            </h1>
            <p
              className="mt-[8px] text-[14px] leading-[1.5] text-muted min-[576px]:mt-[12px] min-[576px]:text-[15px] min-[992px]:mt-[16px] min-[992px]:text-[16px]"
              data-editable="experiences-hero-subtitle"
            >
              Handpicked tours and escapes loved by our travelers.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[20px] min-[576px]:grid-cols-2 min-[992px]:grid-cols-4">
            {EXPERIENCE_ICONS.map((item, index) => (
              <ExperienceCard
                key={item.slug}
                href={`/find-trips/${item.slug}`}
                className="reveal-card"
                icon={
                  <img
                    className="block h-full w-full object-contain"
                    src={`/images/icons/${item.slug}.webp`}
                    alt=""
                    width="100"
                    height="100"
                    loading="lazy"
                    decoding="async"
                  />
                }
              >
                <h3
                  className="m-0 text-[20px] font-medium leading-[1.28] text-ink-secondary min-[576px]:text-[24px] min-[992px]:text-[28px]"
                  data-editable={`experiences-card-${index + 1}-title`}
                >
                  {item.title}
                </h3>
              </ExperienceCard>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
