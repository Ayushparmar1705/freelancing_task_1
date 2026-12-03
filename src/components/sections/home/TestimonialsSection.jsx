import Container from '../../ui/Container';

function StarRating() {
  return (
    <div className="flex shrink-0 items-center gap-[2px]" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((index) => (
        <svg
          key={index}
          className="h-[16px] w-[16px]"
          viewBox="0 0 14 13"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M6.09478 0.34536C6.24446 -0.115296 6.89616 -0.115294 7.04584 0.345361L8.25417 4.06421C8.32111 4.27022 8.51308 4.4097 8.7297 4.4097H12.6399C13.1243 4.4097 13.3257 5.02951 12.9338 5.31421L9.77037 7.61258C9.59513 7.7399 9.5218 7.96559 9.58874 8.1716L10.7971 11.8904C10.9467 12.3511 10.4195 12.7342 10.0276 12.4495L6.8642 10.1511C6.68896 10.0238 6.45166 10.0238 6.27642 10.1511L3.11298 12.4495C2.72112 12.7342 2.19388 12.3511 2.34356 11.8904L3.55189 8.1716C3.61882 7.96559 3.54549 7.7399 3.37025 7.61258L0.206808 5.31421C-0.185049 5.02951 0.0163404 4.4097 0.500702 4.4097H4.41093C4.62754 4.4097 4.81952 4.27022 4.88646 4.06421L6.09478 0.34536Z"
            fill="#FFD700"
          />
        </svg>
      ))}
    </div>
  );
}

/**
 * Reusable dark-olive traveler testimonial card shell.
 */
function TestimonialCard({ quote, avatar, name, location }) {
  return (
    <article className="reveal-card flex w-full flex-col items-start gap-y-[20px] rounded-[20px] bg-accent p-[24px] min-[576px]:p-[32px]">
      <div className="flex w-full items-start justify-between gap-[12px]">
        <div className="flex items-center gap-[8px]">
          {avatar}
          <div>
            {name}
            {location}
          </div>
        </div>
        <StarRating />
      </div>
      <div className="h-[1px] w-full shrink-0 bg-[#687B28]/55" aria-hidden="true" />
      {quote}
    </article>
  );
}

/**
 * Home section displaying 3 traveler reviews on dark-olive cards.
 */
export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="reveal-section py-[48px] min-[576px]:py-[64px] min-[992px]:py-[80px]"
      data-page-id="home"
      data-section-id="home-testimonials"
    >
      <Container>
        <div className="mb-[40px] flex flex-col items-center justify-center text-center min-[576px]:mb-[48px] min-[992px]:mb-[64px]">
          <div>
            <h2
              className="m-0 font-display text-[40px] font-medium leading-[1.14] tracking-[0px] text-ink min-[576px]:text-[48px] min-[992px]:text-[56px]"
              data-editable="home-testimonials-title"
            >
              What Our Travelers Say
            </h2>
            <p
              className="mb-0 mt-[8px] text-[16px] font-normal leading-[24px] text-muted min-[576px]:mt-[12px] min-[992px]:mt-[16px]"
              data-editable="home-testimonials-subtitle"
            >
              Handpicked tours and escapes loved by our travelers.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-[20px] min-[992px]:grid-cols-3">
          <div className="flex flex-col items-start gap-y-[20px]">
            <TestimonialCard
              quote={
                <p
                  className="m-0 text-[15px] leading-[1.5] text-[#e6e6e6] min-[576px]:text-[16px]"
                  data-editable="home-testimonial-1-quote"
                >
                  &ldquo;Our honeymoon in Bali was absolutely perfect. Everything from the flights to the hotel transfers was taken care of, so we could simply relax and enjoy every moment.&rdquo;
                </p>
              }
              avatar={
                <img
                  data-editable="home-testimonial-1-avatar"
                  className="block h-[40px] w-[40px] shrink-0 rounded-full object-cover"
                  src="/images/traveler-1.jpg"
                  alt="Portrait of Sarah Thompson"
                loading="lazy"
                decoding="async"
                />
              }
              name={
                <h3
                  className="m-0 text-[16px] font-medium leading-[1.3] text-surface-alt min-[576px]:text-[17px] min-[992px]:text-[18px]"
                  data-editable="home-testimonial-1-name"
                >
                  Sarah Thompson
                </h3>
              }
              location={
                <p
                  className="m-0 text-[12px] leading-[1.1] text-[#b3b3b3]"
                  data-editable="home-testimonial-1-location"
                >
                  UAE
                </p>
              }
            />
            <div className="reveal-card aspect-[4/5] w-full overflow-hidden rounded-lg bg-surface-alt min-[992px]:max-h-[550px] min-[992px]:max-w-[440px]">
              <img
                data-editable="home-testimonial-1-photo"
                className="block h-full w-full object-cover"
                src="/images/traveler-photo-1.jpg"
                alt="Sunlit tropical shoreline at golden hour"
              loading="lazy"
              decoding="async"
              />
            </div>
          </div>

          <div className="flex flex-col items-start gap-y-[20px] min-[992px]:flex-col-reverse">
            <TestimonialCard
              quote={
                <p
                  className="m-0 text-[15px] leading-[1.5] text-[#e6e6e6] min-[576px]:text-[16px]"
                  data-editable="home-testimonial-2-quote"
                >
                  &ldquo;Our Greece trip was unforgettable. From breathtaking views to local experiences, every detail was thoughtfully arranged. We felt safe, cared for, and truly immersed in the culture.&rdquo;
                </p>
              }
              avatar={
                <img
                  data-editable="home-testimonial-2-avatar"
                  className="block h-[40px] w-[40px] shrink-0 rounded-full object-cover"
                  src="/images/traveler-2.jpg"
                  alt="Portrait of Jennifer Jolly"
                loading="lazy"
                decoding="async"
                />
              }
              name={
                <h3
                  className="m-0 text-[16px] font-medium leading-[1.3] text-surface-alt min-[576px]:text-[17px] min-[992px]:text-[18px]"
                  data-editable="home-testimonial-2-name"
                >
                  Jennifer Jolly
                </h3>
              }
              location={
                <p
                  className="m-0 text-[12px] leading-[1.1] text-[#b3b3b3]"
                  data-editable="home-testimonial-2-location"
                >
                  UAE
                </p>
              }
            />
            <div className="reveal-card aspect-[4/5] w-full overflow-hidden rounded-lg bg-surface-alt min-[992px]:max-h-[550px] min-[992px]:max-w-[440px]">
              <img
                data-editable="home-testimonial-2-photo"
                className="block h-full w-full object-cover"
                src="/images/traveler-photo-2.jpg"
                alt="Traveler exploring scenic coastal streets"
              loading="lazy"
              decoding="async"
              />
            </div>
          </div>

          <div className="flex flex-col items-start gap-y-[20px]">
            <TestimonialCard
              quote={
                <p
                  className="m-0 text-[15px] leading-[1.5] text-[#e6e6e6] min-[576px]:text-[16px]"
                  data-editable="home-testimonial-3-quote"
                >
                  &ldquo;The trip was so well organized that we didn&rsquo;t have to stress about anything. From airport pickup to local activities, everything flowed smoothly and felt effortless.&rdquo;
                </p>
              }
              avatar={
                <img
                  data-editable="home-testimonial-3-avatar"
                  className="block h-[40px] w-[40px] shrink-0 rounded-full object-cover"
                  src="/images/traveler-3.jpg"
                  alt="Portrait of Anna Frank"
                loading="lazy"
                decoding="async"
                />
              }
              name={
                <h3
                  className="m-0 text-[16px] font-medium leading-[1.3] text-surface-alt min-[576px]:text-[17px] min-[992px]:text-[18px]"
                  data-editable="home-testimonial-3-name"
                >
                  Anna Frank
                </h3>
              }
              location={
                <p
                  className="m-0 text-[12px] leading-[1.1] text-[#b3b3b3]"
                  data-editable="home-testimonial-3-location"
                >
                  UAE
                </p>
              }
            />
            <div className="reveal-card aspect-[4/5] w-full overflow-hidden rounded-lg bg-surface-alt min-[992px]:max-h-[550px] min-[992px]:max-w-[440px]">
              <img
                data-editable="home-testimonial-3-photo"
                className="block h-full w-full object-cover"
                src="/images/traveler-photo-3.jpg"
                alt="Scenic open road journey through mountain landscapes"
              loading="lazy"
              decoding="async"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
