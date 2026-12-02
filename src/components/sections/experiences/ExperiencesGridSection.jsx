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
import ExperienceCard from '../../ui/ExperienceCard';

/**
 * Hero grid section displaying all 8 curated travel experience categories inside a sage-tinted card.
 */
export default function ExperiencesGridSection() {
  return (
    <section
      id="experiences-hero"
      className="reveal-section pb-[48px] pt-[130px] sm:pb-[64px] sm:pt-[140px] lg:pb-[80px] lg:pt-[178px]"
      data-page-id="experiences"
      data-section-id="experiences-grid"
    >
      <Container>
        <div className="rounded-lg bg-surface-tint px-[16px] py-[40px] sm:px-[40px] sm:pb-[56px] sm:pt-[64px] lg:pb-[80px]">
          <div className="mb-[40px] flex flex-col items-center justify-center text-center sm:mb-[48px] lg:mb-[64px]">
            <h1
              className="m-0 font-display text-[40px] font-medium leading-[1.14] tracking-[0px] text-ink sm:text-[48px] lg:text-[56px]"
              data-editable="experiences-hero-title"
            >
              Find Trips by Experience
            </h1>
            <p
              className="mt-[8px] text-[14px] leading-[1.5] text-muted sm:mt-[12px] sm:text-[15px] lg:mt-[16px] lg:text-[16px]"
              data-editable="experiences-hero-subtitle"
            >
              Handpicked tours and escapes loved by our travelers.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[20px] sm:grid-cols-2 lg:grid-cols-4">
            <ExperienceCard
              href="/find-trips/adventure"
              className="reveal-card"
              icon={<Compass className="h-[64px] w-[64px] sm:h-[76px] sm:w-[76px]" strokeWidth={1.5} />}
            >
              <h2
                className="m-0 text-[20px] font-medium leading-[1.28] text-ink-secondary sm:text-[24px] lg:text-[28px]"
                data-editable="experiences-card-1-title"
              >
                Adventure
              </h2>
            </ExperienceCard>

            <ExperienceCard
              href="/find-trips/beach"
              className="reveal-card"
              icon={<Umbrella className="h-[64px] w-[64px] sm:h-[76px] sm:w-[76px]" strokeWidth={1.5} />}
            >
              <h2
                className="m-0 text-[20px] font-medium leading-[1.28] text-ink-secondary sm:text-[24px] lg:text-[28px]"
                data-editable="experiences-card-2-title"
              >
                Beach
              </h2>
            </ExperienceCard>

            <ExperienceCard
              href="/find-trips/honeymoon"
              className="reveal-card"
              icon={<Heart className="h-[64px] w-[64px] sm:h-[76px] sm:w-[76px]" strokeWidth={1.5} />}
            >
              <h2
                className="m-0 text-[20px] font-medium leading-[1.28] text-ink-secondary sm:text-[24px] lg:text-[28px]"
                data-editable="experiences-card-3-title"
              >
                Honeymoon
              </h2>
            </ExperienceCard>

            <ExperienceCard
              href="/find-trips/luxury"
              className="reveal-card"
              icon={<Gem className="h-[64px] w-[64px] sm:h-[76px] sm:w-[76px]" strokeWidth={1.5} />}
            >
              <h2
                className="m-0 text-[20px] font-medium leading-[1.28] text-ink-secondary sm:text-[24px] lg:text-[28px]"
                data-editable="experiences-card-4-title"
              >
                Luxury
              </h2>
            </ExperienceCard>

            <ExperienceCard
              href="/find-trips/family"
              className="reveal-card"
              icon={<Users className="h-[64px] w-[64px] sm:h-[76px] sm:w-[76px]" strokeWidth={1.5} />}
            >
              <h2
                className="m-0 text-[20px] font-medium leading-[1.28] text-ink-secondary sm:text-[24px] lg:text-[28px]"
                data-editable="experiences-card-5-title"
              >
                Family
              </h2>
            </ExperienceCard>

            <ExperienceCard
              href="/find-trips/cultural"
              className="reveal-card"
              icon={<Landmark className="h-[64px] w-[64px] sm:h-[76px] sm:w-[76px]" strokeWidth={1.5} />}
            >
              <h2
                className="m-0 text-[20px] font-medium leading-[1.28] text-ink-secondary sm:text-[24px] lg:text-[28px]"
                data-editable="experiences-card-6-title"
              >
                Cultural
              </h2>
            </ExperienceCard>

            <ExperienceCard
              href="/find-trips/mountain"
              className="reveal-card"
              icon={<Mountain className="h-[64px] w-[64px] sm:h-[76px] sm:w-[76px]" strokeWidth={1.5} />}
            >
              <h2
                className="m-0 text-[20px] font-medium leading-[1.28] text-ink-secondary sm:text-[24px] lg:text-[28px]"
                data-editable="experiences-card-7-title"
              >
                Mountain
              </h2>
            </ExperienceCard>

            <ExperienceCard
              href="/find-trips/wildlife"
              className="reveal-card"
              icon={<PawPrint className="h-[64px] w-[64px] sm:h-[76px] sm:w-[76px]" strokeWidth={1.5} />}
            >
              <h2
                className="m-0 text-[20px] font-medium leading-[1.28] text-ink-secondary sm:text-[24px] lg:text-[28px]"
                data-editable="experiences-card-8-title"
              >
                Wildlife
              </h2>
            </ExperienceCard>
          </div>
        </div>
      </Container>
    </section>
  );
}
