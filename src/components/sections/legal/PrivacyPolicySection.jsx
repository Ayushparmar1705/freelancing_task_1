import Container from '../../ui/Container';

const POLICY_SECTIONS = [
  {
    key: 'collect',
    title: '1. Information We Collect',
    body: 'We may collect personal details (such as name, email, phone number, passport information), payment details, and travel preferences when you book with us. We also collect non-personal data like IP addresses, browser type, and cookies to improve site performance.',
  },
  {
    key: 'use',
    title: '2. How We Use Your Information',
    body: 'We may collect personal details (such as name, email, phone number, passport information), payment details, and travel preferences when you book with us. We also collect non-personal data like IP addresses, browser type, and cookies to improve site performance.',
  },
  {
    key: 'sharing',
    title: '3. Sharing of Information',
    body: 'We only share your information with trusted third parties such as airlines, hotels, and payment processors necessary to complete your booking. We never sell your information to third parties.',
  },
  {
    key: 'security',
    title: '4. Data Protection & Security',
    body: 'We use secure servers, encryption, and industry best practices to protect your data. However, no system is 100% secure, so we encourage using strong passwords and keeping personal details safe.',
  },
  {
    key: 'rights',
    title: '5. Your Rights',
    body: 'You have the right to access, update, or request deletion of your data. You may also opt out of marketing communications anytime by contacting us.',
  },
];

/**
 * Privacy Policy page section (/privacy-policy) matching the live website's
 * centered header block, #E6E6E6 bordered 1180px card, typography, colors, and spacing.
 */
export default function PrivacyPolicySection() {
  return (
    <section
      id="section"
      data-page-id="privacy-policy"
      data-section-id="privacy-policy-content"
      className="bg-[#FFFDF5] pb-[48px] pt-[130px] min-[576px]:pb-[64px] min-[576px]:pt-[140px] min-[992px]:pb-[80px] min-[992px]:pt-[178px]"
    >
      <Container>
        <div className="mx-auto mb-[40px] flex w-full max-w-[580px] flex-col items-center justify-center gap-y-[16px] text-center min-[576px]:mb-[48px] min-[992px]:mb-[64px]">
          <h1
            className="m-0 font-sans text-[40px] font-medium leading-[1.16em] tracking-[0px] text-[#1A1A1A] min-[576px]:text-[48px] min-[992px]:text-[56px] min-[992px]:leading-[1.14em]"
            data-editable="privacy-policy-title"
          >
            Privacy Policy
          </h1>
          <p
            className="m-0 font-sans text-[16px] font-bold leading-[1.5em] text-[#3D4721] min-[576px]:text-[17px] min-[576px]:leading-[1.44em] min-[992px]:text-[18px]"
            data-editable="privacy-policy-updated"
          >
            Last Updated: September 15, 2025
          </p>
          <p
            className="mb-0 mt-[8px] font-sans text-[14px] font-normal leading-[1.5em] text-[#4D4D4D] min-[576px]:mt-[12px] min-[576px]:text-[15px] min-[992px]:mt-0 min-[992px]:text-[16px]"
            data-editable="privacy-policy-intro"
          >
            At Trippoo, your privacy is important to us. This Privacy Policy explains how we
            collect, use, and protect your personal information when you visit our website or book
            with us.
          </p>
        </div>

        <div className="mx-auto flex w-full max-w-[1180px] flex-col items-start gap-y-[40px] rounded-[8px] border border-[#E6E6E6] p-[24px] min-[576px]:rounded-[20px] min-[576px]:p-[64px] min-[992px]:p-[80px]">
          {POLICY_SECTIONS.map(({ key, title, body }) => (
            <div key={key} className="reveal-card m-0 flex flex-col items-start gap-y-[12px]">
              <h3
                className="m-0 font-sans text-[20px] font-medium leading-[1.28em] tracking-[0px] text-[#1A1A1A] min-[576px]:text-[24px] min-[992px]:text-[28px]"
                data-editable={`privacy-policy-${key}-title`}
              >
                {title}
              </h3>
              <p
                className="m-0 font-sans text-[14px] font-normal leading-[1.5em] text-[#4D4D4D] min-[576px]:text-[15px] min-[992px]:text-[16px]"
                data-editable={`privacy-policy-${key}-body`}
              >
                {body}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
