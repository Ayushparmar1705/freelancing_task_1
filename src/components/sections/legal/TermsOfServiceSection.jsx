import Container from '../../ui/Container';

const TERMS_SECTIONS = [
  {
    key: 'booking',
    title: '1. Booking & Payments',
    items: [
      'All bookings are confirmed once a deposit or full payment is received.',
      'Final payment is required before the departure date (exact timeline will be shared during booking).',
      'Prices may vary depending on availability, season, and currency fluctuations.',
    ],
  },
  {
    key: 'cancellations',
    title: '2. Cancellations & Refunds',
    items: [
      'Cancellations made [X days] before departure may be eligible for a partial refund.',
      'Certain services (such as flights or hotels) may have non-refundable policies.',
      'No refunds will be issued for unused portions of a trip (late arrivals, early departures, missed activities).',
    ],
  },
  {
    key: 'changes',
    title: '3. Changes & Modifications',
    items: [
      'We reserve the right to modify itineraries due to weather, safety, or operational reasons.',
      'If a major change occurs, you will be informed as soon as possible and offered an alternative option.',
    ],
  },
  {
    key: 'documents',
    title: '4. Travel Documents & Responsibility',
    items: [
      'Travelers are responsible for ensuring they have valid passports, visas, health certificates, and any required documents.',
      '[Your Agency Name] is not responsible for denied entry, missed flights, or additional expenses due to incomplete documentation.',
    ],
  },
  {
    key: 'health',
    title: '5. Health & Safety',
    items: [
      'Some trips may involve physical activities such as hiking, swimming, or wildlife encounters. Travelers should ensure they are medically fit for participation.',
      'We recommend obtaining comprehensive travel insurance before departure.',
    ],
  },
  {
    key: 'liability',
    title: '6. Liability',
    items: [
      '[Your Agency Name] acts as an agent between travelers and third-party service providers (airlines, hotels, tour operators). We are not responsible for delays, losses, accidents, or damages caused by third parties.',
      'Our liability is limited to the cost of services booked through us.',
    ],
  },
  {
    key: 'insurance',
    title: '7. Travel Insurance',
    items: [
      'Travel insurance is strongly recommended to cover cancellations, medical expenses, accidents, and lost luggage.',
      'It is the traveler’s responsibility to purchase suitable coverage.',
    ],
  },
  {
    key: 'website',
    title: '8. Use of Website',
    items: [
      'All content on our website (text, images, design) is the property of [Your Agency Name].',
      'Users may not copy, distribute, or reproduce content without permission.',
    ],
  },
  {
    key: 'law',
    title: '9. Governing Law',
    items: [
      'These Terms & Conditions are governed by the laws of [Your Country], and any disputes will be subject to the jurisdiction of [Your City/Country] courts.',
    ],
  },
  {
    key: 'contact',
    title: '10. Contact Us',
    items: [
      'If you have any questions about these Terms & Conditions, please contact us.',
    ],
  },
];

/**
 * Terms & Conditions page section (/terms-and-conditions/) matching the live website's
 * centered header block, #E6E6E6 bordered 1180px card, bulleted lists, typography, and spacing.
 */
export default function TermsOfServiceSection() {
  return (
    <section
      id="section"
      data-page-id="terms-and-conditions"
      data-section-id="terms-content"
      className="bg-[#FFFDF5] pb-[48px] pt-[130px] min-[576px]:pb-[64px] min-[576px]:pt-[140px] min-[992px]:pb-[80px] min-[992px]:pt-[178px]"
    >
      <Container>
        <div className="mx-auto mb-[40px] flex w-full max-w-[580px] flex-col items-center justify-center gap-y-[16px] text-center min-[576px]:mb-[48px] min-[992px]:mb-[64px]">
          <h1
            className="m-0 font-sans text-[40px] font-medium leading-[1.16em] tracking-[0px] text-[#1A1A1A] min-[576px]:text-[48px] min-[992px]:text-[56px] min-[992px]:leading-[1.14em]"
            data-editable="terms-title"
          >
            Terms &amp; Conditions
          </h1>
          <p
            className="m-0 font-sans text-[16px] font-bold leading-[1.5em] text-[#3D4721] min-[576px]:text-[17px] min-[576px]:leading-[1.44em] min-[992px]:text-[18px]"
            data-editable="terms-updated"
          >
            Last Updated: September 15, 2025
          </p>
          <p
            className="mb-0 mt-[8px] font-sans text-[14px] font-normal leading-[1.5em] text-[#4D4D4D] min-[576px]:mt-[12px] min-[576px]:text-[15px] min-[992px]:mt-0 min-[992px]:text-[16px]"
            data-editable="terms-intro"
          >
            Welcome to Trippoo. By booking a trip or using our website, you agree to the following
            Terms &amp; Conditions. Please read them carefully before making a reservation.
          </p>
        </div>

        <div className="mx-auto flex w-full max-w-[1180px] flex-col items-start gap-y-[40px] rounded-[8px] border border-[#E6E6E6] p-[24px] min-[576px]:rounded-[20px] min-[576px]:p-[64px] min-[992px]:p-[80px]">
          {TERMS_SECTIONS.map(({ key, title, items }) => (
            <div key={key} className="reveal-card m-0 flex flex-col items-start gap-y-[12px]">
              <h3
                className="m-0 font-sans text-[20px] font-medium leading-[1.28em] tracking-[0px] text-[#1A1A1A] min-[576px]:text-[24px] min-[992px]:text-[28px]"
                data-editable={`terms-${key}-title`}
              >
                {title}
              </h3>
              <ul className="mb-0 ml-0 mr-0 mt-[12px] flex list-none flex-col items-start gap-y-[6px] p-0 pl-[2px]">
                {items.map((item, idx) => (
                  <li
                    key={`${key}-${idx}`}
                    className="m-0 flex items-start gap-[10px] font-sans text-[14px] font-normal leading-[1.5em] text-[#4D4D4D] min-[576px]:text-[15px] min-[992px]:text-[16px]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[8px] h-[5px] w-[5px] shrink-0 rounded-full bg-[#4D4D4D] min-[992px]:mt-[9px]"
                    />
                    <span data-editable={`terms-${key}-item-${idx + 1}`}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
