import Container from '../../ui/Container';
import PillButton from '../../ui/PillButton';

/**
 * Reusable alternating feature row for travel style highlights.
 */
function TravelStyleRow({ image, title, description, cta, reverseOnDesktop = false }) {
  return (
    <div className="reveal-card grid w-full grid-cols-1 gap-[20px] min-[992px]:grid-cols-2">
      <div
        className={`aspect-[3/2] w-full overflow-hidden rounded-[20px] bg-surface-alt ${
          reverseOnDesktop ? 'min-[992px]:order-2' : ''
        }`.trim()}
      >
        {image}
      </div>
      <div
        className={`flex flex-col items-start justify-center gap-y-[16px] min-[576px]:gap-y-[20px] min-[992px]:gap-y-[24px] min-[992px]:pl-[20px] ${
          reverseOnDesktop ? 'min-[992px]:order-1' : ''
        }`.trim()}
      >
        <div className="flex flex-col items-start gap-y-[8px] min-[576px]:gap-y-[16px]">
          {title}
          {description}
        </div>
        {cta}
      </div>
    </div>
  );
}

/**
 * Experiences page section showcasing 3 core travel styles in alternating image/copy rows.
 */
export default function TravelStylesSection() {
  return (
    <section
      id="travel-styles"
      className="reveal-section py-[48px] min-[576px]:py-[64px] min-[992px]:py-[80px]"
      data-page-id="experiences"
      data-section-id="experiences-styles"
    >
      <Container>
        <div className="mx-auto mb-[40px] flex max-w-[700px] flex-col items-center justify-center text-center min-[576px]:mb-[48px] min-[992px]:mb-[64px]">
          <h2
            className="m-0 font-display text-[40px] font-medium leading-[1.14] tracking-[0px] text-ink min-[576px]:text-[48px] min-[992px]:text-[56px]"
            data-editable="experiences-styles-title"
          >
            Travel the Way You Love
          </h2>
          <p
            className="m-0 text-[16px] font-normal leading-[24px] text-muted"
            data-editable="experiences-styles-subtitle"
          >
            From heart-pumping adventures to serene escapes, we design experiences that fit your personality, passions, and pace. Find the style of journey that feels made for you.
          </p>
        </div>

        <div className="flex flex-col items-start gap-y-[40px] min-[576px]:gap-y-[64px] min-[992px]:gap-y-[20px]">
          <TravelStyleRow
            image={
              <img
                data-editable="experiences-style-1-image"
                className="block h-full w-full object-cover"
                src="/images/exp-adventure.jpg"
                alt="Hiker standing on a dramatic mountain ridge overlooking alpine peaks"
              loading="lazy"
              decoding="async"
              />
            }
            title={
              <h3
                className="m-0 text-[28px] font-medium leading-[1.1] text-ink min-[576px]:text-[32px] min-[992px]:text-[40px]"
                data-editable="experiences-style-1-title"
              >
                Adventure Awaits
              </h3>
            }
            description={
              <p
                className="m-0 w-full max-w-none text-[15px] leading-[1.5] text-muted min-[576px]:text-[16px] min-[992px]:max-w-[500px]"
                data-editable="experiences-style-1-description"
              >
                Push your limits with trekking, safaris, and adrenaline-fueled escapes. Whether it’s hiking through mountains, diving into deep blue oceans, or exploring hidden trails, every journey is designed for thrill-seekers who crave excitement.
              </p>
            }
            cta={
              <PillButton href="/find-trips/adventure">
                <span data-editable="experiences-style-1-cta">Explore Adventure Trips</span>
              </PillButton>
            }
          />

          <TravelStyleRow
            reverseOnDesktop
            image={
              <img
                data-editable="experiences-style-2-image"
                className="block h-full w-full object-cover"
                src="/images/exp-romantic.jpg"
                alt="Warm sunset waves along a tranquil tropical coastline"
              loading="lazy"
              decoding="async"
              />
            }
            title={
              <h3
                className="m-0 text-[28px] font-medium leading-[1.1] text-ink min-[576px]:text-[32px] min-[992px]:text-[40px]"
                data-editable="experiences-style-2-title"
              >
                Romantic Escapes
              </h3>
            }
            description={
              <p
                className="m-0 w-full max-w-none text-[15px] leading-[1.5] text-muted min-[576px]:text-[16px] min-[992px]:max-w-[500px]"
                data-editable="experiences-style-2-description"
              >
                Celebrate love in the most breathtaking destinations. From luxury beach resorts and candlelit dinners to cultural getaways filled with charm, these journeys are made for couples who want memories that last a lifetime.
              </p>
            }
            cta={
              <PillButton href="/find-trips/honeymoon">
                <span data-editable="experiences-style-2-cta">Discover Romantic Getaways</span>
              </PillButton>
            }
          />

          <TravelStyleRow
            image={
              <img
                data-editable="experiences-style-3-image"
                className="block h-full w-full object-cover"
                src="/images/exp-family.jpg"
                alt="Family enjoying an outdoor scenic walk together at sunset"
              loading="lazy"
              decoding="async"
              />
            }
            title={
              <h3
                className="m-0 text-[28px] font-medium leading-[1.1] text-ink min-[576px]:text-[32px] min-[992px]:text-[40px]"
                data-editable="experiences-style-3-title"
              >
                Family Journeys
              </h3>
            }
            description={
              <p
                className="m-0 w-full max-w-none text-[15px] leading-[1.5] text-muted min-[576px]:text-[16px] min-[992px]:max-w-[500px]"
                data-editable="experiences-style-3-description"
              >
                Travel made simple, safe, and fun for all ages. With kid-friendly activities, comfortable stays, and enriching adventures, our family trips ensure parents can relax while children create memories they’ll never forget.
              </p>
            }
            cta={
              <PillButton href="/find-trips/family">
                <span data-editable="experiences-style-3-cta">View Family Packages</span>
              </PillButton>
            }
          />
        </div>
      </Container>
    </section>
  );
}
