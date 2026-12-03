import SiteLayout from '../layouts/SiteLayout';
import Container from '../components/ui/Container';

const termsSections = [
  {
    title: '1. Booking & Payments',
    items: [
      'All bookings are confirmed once a deposit or full payment is received.',
      'Final payment is required before the departure date (exact timeline will be shared during booking).',
      'Prices may vary depending on availability, season, and currency fluctuations.',
    ],
  },
  {
    title: '2. Cancellations & Refunds',
    items: [
      'Cancellations made [X days] before departure may be eligible for a partial refund.',
      'Certain services (such as flights or hotels) may have non-refundable policies.',
      'No refunds will be issued for unused portions of a trip (late arrivals, early departures, missed activities).',
    ],
  },
  {
    title: '3. Changes & Modifications',
    items: [
      'We reserve the right to modify itineraries due to weather, safety, or operational reasons.',
      'If a major change occurs, you will be informed as soon as possible and offered an alternative option.',
    ],
  },
  {
    title: '4. Travel Documents & Responsibility',
    items: [
      'Travelers are responsible for ensuring they have valid passports, visas, health certificates, and any required documents.',
      '[Your Agency Name] is not responsible for denied entry, missed flights, or additional expenses due to incomplete documentation.',
    ],
  },
  {
    title: '5. Health & Safety',
    items: [
      'Some trips may involve physical activities such as hiking, swimming, or wildlife encounters. Travelers should ensure they are medically fit for participation.',
      'We recommend obtaining comprehensive travel insurance before departure.',
    ],
  },
  {
    title: '6. Liability',
    items: [
      '[Your Agency Name] acts as an agent between travelers and third-party service providers (airlines, hotels, tour operators). We are not responsible for delays, losses, accidents, or damages caused by third parties.',
      'Our liability is limited to the cost of services booked through us.',
    ],
  },
  {
    title: '7. Travel Insurance',
    items: [
      'Travel insurance is strongly recommended to cover cancellations, medical expenses, accidents, and lost luggage.',
      'It is the traveler’s responsibility to purchase suitable coverage.',
    ],
  },
  {
    title: '8. Use of Website',
    items: [
      'All content on our website (text, images, design) is the property of [Your Agency Name].',
      'Users may not copy, distribute, or reproduce content without permission.',
    ],
  },
  {
    title: '9. Governing Law',
    items: [
      'These Terms & Conditions are governed by the laws of [Your Country], and any disputes will be subject to the jurisdiction of [Your City/Country] courts.',
    ],
  },
  {
    title: '10. Contact Us',
    items: [
      'If you have any questions about these Terms & Conditions, please contact us.',
    ],
  },
];

export default function TermsPage() {
  return (
    <SiteLayout pageId="terms">
      <section className="bg-[#FFFDF5] pb-[80px] pt-[130px] min-[576px]:pt-[140px] min-[992px]:pt-[178px]" data-section-id="terms-and-conditions">
        <Container>
          <header className="mx-auto flex max-w-[720px] flex-col items-center text-center">
            <h1 className="m-0 font-sans text-[40px] font-semibold leading-[1.1] tracking-[-0.5px] text-[#1A1A1A] min-[576px]:text-[48px] min-[992px]:text-[56px]">
              Terms &amp; Conditions
            </h1>
            <p className="mb-0 mt-[16px] text-[16px] font-semibold leading-[24px] text-[#3D4721] min-[576px]:text-[18px]">
              Last Updated: September 15, 2025
            </p>
            <p className="mb-0 mt-[16px] max-w-[640px] text-[15px] font-normal leading-[24px] text-[#4D4D4D] min-[576px]:text-[16px]">
              Welcome to Trippoo. By booking a trip or using our website, you agree to the following
              Terms &amp; Conditions. Please read them carefully before making a reservation.
            </p>
          </header>

          <article className="mx-auto mt-[56px] w-full rounded-[20px] border border-[#E7E2D8] bg-[#FFFDF5] px-[24px] py-[40px] min-[576px]:px-[40px] min-[576px]:py-[56px] min-[992px]:mt-[64px] min-[992px]:px-[80px] min-[992px]:py-[80px]">
            <div className="flex flex-col gap-y-[36px] min-[992px]:gap-y-[40px]">
              {termsSections.map((section) => (
                <section key={section.title}>
                  <h2 className="m-0 font-sans text-[22px] font-semibold leading-[1.25] text-[#1A1A1A] min-[576px]:text-[24px] min-[992px]:text-[28px]">
                    {section.title}
                  </h2>
                  <ul className="mb-0 mt-[24px] list-disc space-y-[4px] pl-[20px] text-[15px] font-normal leading-[24px] text-[#4D4D4D] min-[576px]:text-[16px]">
                    {section.items.map((item) => (
                      <li key={item} className="pl-0">
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </article>
        </Container>
      </section>
    </SiteLayout>
  );
}
