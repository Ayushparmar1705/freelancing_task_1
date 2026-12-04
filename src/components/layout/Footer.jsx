import { Link } from 'react-router-dom';
import { resetScrollToTop } from '../../hooks/useSmoothScroll';
import Container from '../ui/Container';
import PillButton from '../ui/PillButton';
import BrandLogo from '../ui/BrandLogo';

/**
 * Shared site footer rendered inside a rounded highlight card.
 */
export default function Footer({ pageId }) {
  const isDarkDivider =
    pageId === 'packages' ||
    pageId === 'contact' ||
    pageId === 'privacy-policy' ||
    pageId === 'terms-and-conditions' ||
    pageId === 'terms' ||
    pageId?.startsWith('package-');
  const topDividerClass = isDarkDivider
    ? 'h-[1px] w-full shrink-0 bg-[#687B28]'
    : 'h-0 w-full shrink-0 border-t border-[#687B28]';

  return (
    <footer id="footer" className="py-[48px] min-[576px]:py-[64px] min-[992px]:py-[80px]" data-section-id="shared-footer">
      <Container>
        <div className="flex flex-col gap-y-[40px] rounded-[20px] bg-surface-highlight px-[20px] py-[40px] min-[576px]:gap-y-[48px] min-[576px]:p-[64px] min-[992px]:gap-y-[64px]">
          <div className="flex flex-col items-start justify-between gap-y-[16px] min-[576px]:gap-y-[20px] min-[992px]:flex-row min-[992px]:items-end">
            <div>
              <h2
                className="m-0 font-display text-[40px] font-medium leading-[1.14] tracking-[0px] text-ink min-[576px]:text-[48px] min-[992px]:text-[56px]"
                data-editable="shared-footer-cta-title"
              >
                Don’t just dream it, live it!
              </h2>
              <p
                className="mb-0 mt-[8px] text-[16px] font-normal leading-[24px] text-[#4D4D4D] min-[576px]:mt-[12px] min-[992px]:mt-[16px]"
                data-editable="shared-footer-cta-subtitle"
              >
                Book today and make your travel plans a reality.
              </p>
            </div>
            <div className="shrink-0">
              <PillButton href="/packages">
                <span data-editable="shared-footer-cta-button">Plan Your Trip</span>
              </PillButton>
            </div>
          </div>

          <div
            className={topDividerClass}
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 gap-x-[30px] gap-y-[16px] min-[576px]:grid-cols-2 min-[576px]:gap-x-[40px] min-[992px]:grid-cols-[7fr_5fr] min-[992px]:gap-x-[64px]">
            <div className="flex flex-col items-start gap-y-[32px]">
              <a
                href="#hero"
                className="block shrink-0 text-accent no-underline"
                aria-label="Solara Travels Home"
              >
                <BrandLogo editableId="shared-footer-brand-name" />
              </a>

              <div className="flex flex-col items-start gap-y-[24px]">
                <div className="flex flex-col items-start gap-y-[4px]">
                  <p
                    className="m-0 text-[16px] font-bold leading-[1.5] text-[#4D4D4D]"
                    data-editable="shared-footer-address-label"
                  >
                    Address:
                  </p>
                  <p
                    className="m-0 text-[16px] leading-[1.5] text-[#4D4D4D]"
                    data-editable="shared-footer-address-value"
                  >
                    Level 1, 12 Sample St, Sydney NSW 2000
                  </p>
                </div>

                <div className="flex flex-col items-start gap-y-[4px]">
                  <p
                    className="m-0 text-[16px] font-bold leading-[1.5] text-[#4D4D4D]"
                    data-editable="shared-footer-contact-label"
                  >
                    Contact:
                  </p>
                  <div className="flex flex-col items-start gap-y-[2px]">
                    <a
                      href="tel:1800 123 4567"
                      className="m-0 cursor-pointer text-[16px] leading-[1.5] text-[#4D4D4D] no-underline transition-colors duration-200 hover:text-[#1A1A1A]"
                      data-editable="shared-footer-phone"
                    >
                      1800 123 4567
                    </a>
                    <a
                      href="mailto:email@example.com?subject=hello%20there"
                      className="m-0 cursor-pointer text-[16px] leading-[1.5] text-[#4D4D4D] no-underline transition-colors duration-200 hover:text-[#1A1A1A]"
                      data-editable="shared-footer-email"
                    >
                      email@example.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-[12px]" aria-label="Social media links">
                <a
                  href="/blogs/"
                  aria-label="Facebook"
                  className="inline-flex h-[24px] w-[24px] items-center justify-center text-ink transition-opacity duration-200 hover:opacity-75"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path
                      d="M22 12.3033C22 6.7467 17.5229 2.24219 12 2.24219C6.47715 2.24219 2 6.7467 2 12.3033C2 17.325 5.65684 21.4874 10.4375 22.2422V15.2116H7.89844V12.3033H10.4375V10.0867C10.4375 7.56515 11.9305 6.17231 14.2146 6.17231C15.3088 6.17231 16.4531 6.36882 16.4531 6.36882V8.8448H15.1922C13.95 8.8448 13.5625 9.62041 13.5625 10.4161V12.3033H16.3359L15.8926 15.2116H13.5625V22.2422C18.3432 21.4874 22 17.3252 22 12.3033Z"
                      fill="currentColor"
                    />
                  </svg>
                </a>
                <a
                  href="/blogs/"
                  aria-label="Instagram"
                  className="inline-flex h-[24px] w-[24px] items-center justify-center text-ink transition-opacity duration-200 hover:opacity-75"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M16 3.24219H8C5.23858 3.24219 3 5.48077 3 8.24219V16.2422C3 19.0036 5.23858 21.2422 8 21.2422H16C18.7614 21.2422 21 19.0036 21 16.2422V8.24219C21 5.48077 18.7614 3.24219 16 3.24219ZM19.25 16.2422C19.2445 18.0348 17.7926 19.4867 16 19.4922H8C6.20735 19.4867 4.75549 18.0348 4.75 16.2422V8.24219C4.75549 6.44954 6.20735 4.99768 8 4.99219H16C17.7926 4.99768 19.2445 6.44954 19.25 8.24219V16.2422ZM16.75 8.49219C17.3023 8.49219 17.75 8.04447 17.75 7.49219C17.75 6.93991 17.3023 6.49219 16.75 6.49219C16.1977 6.49219 15.75 6.93991 15.75 7.49219C15.75 8.04447 16.1977 8.49219 16.75 8.49219ZM12 7.74219C9.51472 7.74219 7.5 9.75691 7.5 12.2422C7.5 14.7275 9.51472 16.7422 12 16.7422C14.4853 16.7422 16.5 14.7275 16.5 12.2422C16.5027 11.0479 16.0294 9.90176 15.1849 9.05727C14.3404 8.21278 13.1943 7.73953 12 7.74219ZM9.25 12.2422C9.25 13.761 10.4812 14.9922 12 14.9922C13.5188 14.9922 14.75 13.761 14.75 12.2422C14.75 10.7234 13.5188 9.49219 12 9.49219C10.4812 9.49219 9.25 10.7234 9.25 12.2422Z"
                      fill="currentColor"
                    />
                  </svg>
                </a>
                <a
                  href="/blogs/"
                  aria-label="X"
                  className="inline-flex h-[24px] w-[24px] items-center justify-center text-ink transition-opacity duration-200 hover:opacity-75"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path
                      d="M17.1761 4.24219H19.9362L13.9061 11.0196L21 20.2422H15.4456L11.0951 14.6488L6.11723 20.2422H3.35544L9.80517 12.993L3 4.24219H8.69545L12.6279 9.35481L17.1761 4.24219ZM16.2073 18.6176H17.7368L7.86441 5.78147H6.2232L16.2073 18.6176Z"
                      fill="currentColor"
                    />
                  </svg>
                </a>
                <a
                  href="/blogs/"
                  aria-label="LinkedIn"
                  className="inline-flex h-[24px] w-[24px] items-center justify-center text-ink transition-opacity duration-200 hover:opacity-75"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M4.5 3.24219C3.67157 3.24219 3 3.91376 3 4.74219V19.7422C3 20.5706 3.67157 21.2422 4.5 21.2422H19.5C20.3284 21.2422 21 20.5706 21 19.7422V4.74219C21 3.91376 20.3284 3.24219 19.5 3.24219H4.5ZM8.52076 7.24491C8.52639 8.20116 7.81061 8.79038 6.96123 8.78616C6.16107 8.78194 5.46357 8.14491 5.46779 7.24632C5.47201 6.40116 6.13998 5.72194 7.00764 5.74163C7.88795 5.76132 8.52639 6.40679 8.52076 7.24491ZM12.2797 10.0039H9.75971H9.7583V18.5638H12.4217V18.3641C12.4217 17.9842 12.4214 17.6042 12.4211 17.2241C12.4203 16.2103 12.4194 15.1954 12.4246 14.1819C12.426 13.9358 12.4372 13.6799 12.5005 13.445C12.7381 12.5675 13.5271 12.0008 14.4074 12.1401C14.9727 12.2286 15.3467 12.5563 15.5042 13.0893C15.6013 13.4225 15.6449 13.7811 15.6491 14.1285C15.6605 15.1761 15.6589 16.2237 15.6573 17.2714C15.6567 17.6412 15.6561 18.0112 15.6561 18.381V18.5624H18.328V18.3571C18.328 17.9051 18.3278 17.4532 18.3275 17.0013C18.327 15.8718 18.3264 14.7423 18.3294 13.6124C18.3308 13.1019 18.276 12.5985 18.1508 12.1049C17.9638 11.3708 17.5771 10.7633 16.9485 10.3246C16.5027 10.0124 16.0133 9.81129 15.4663 9.78879C15.404 9.7862 15.3412 9.78281 15.2781 9.7794C14.9984 9.76428 14.7141 9.74892 14.4467 9.80285C13.6817 9.95613 13.0096 10.3063 12.5019 10.9236C12.4429 10.9944 12.3852 11.0663 12.2991 11.1736L12.2797 11.1979V10.0039ZM5.68164 18.5666H8.33242V10.0095H5.68164V18.5666Z"
                      fill="currentColor"
                    />
                  </svg>
                </a>
                <a
                  href="/blogs/"
                  aria-label="YouTube"
                  className="inline-flex h-[24px] w-[24px] items-center justify-center text-ink transition-opacity duration-200 hover:opacity-75"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path
                      d="M21.5933 7.20301C21.4794 6.78041 21.2568 6.39501 20.9477 6.08518C20.6386 5.77534 20.2537 5.55187 19.8313 5.43701C18.2653 5.00701 12.0003 5.00001 12.0003 5.00001C12.0003 5.00001 5.73633 4.99301 4.16933 5.40401C3.74725 5.52415 3.36315 5.75078 3.0539 6.06214C2.74464 6.3735 2.52062 6.75913 2.40333 7.18201C1.99033 8.74801 1.98633 11.996 1.98633 11.996C1.98633 11.996 1.98233 15.26 2.39233 16.81C2.62233 17.667 3.29733 18.344 4.15533 18.575C5.73733 19.005 11.9853 19.012 11.9853 19.012C11.9853 19.012 18.2503 19.019 19.8163 18.609C20.2388 18.4943 20.6241 18.2714 20.934 17.9622C21.2439 17.653 21.4677 17.2682 21.5833 16.846C21.9973 15.281 22.0003 12.034 22.0003 12.034C22.0003 12.034 22.0203 8.76901 21.5933 7.20301ZM9.99633 15.005L10.0013 9.00501L15.2083 12.01L9.99633 15.005Z"
                      fill="currentColor"
                    />
                  </svg>
                </a>
              </div>
            </div>

            <nav
              className="flex flex-col items-start gap-y-[16px] min-[576px]:gap-y-[20px]"
              aria-label="Footer navigation"
            >
              <Link
                to="/"
                onClick={resetScrollToTop}
                className="text-[16px] font-medium leading-[1.5] text-[#4D4D4D] no-underline transition-colors duration-200 hover:text-[#1A1A1A]"
              >
                <span data-editable="shared-footer-nav-home">Home</span>
              </Link>
              <Link
                to="/experiences/"
                onClick={resetScrollToTop}
                className="text-[16px] font-medium leading-[1.5] text-[#4D4D4D] no-underline transition-colors duration-200 hover:text-[#1A1A1A]"
              >
                <span data-editable="shared-footer-nav-experiences">Experiences</span>
              </Link>
              <Link
                to="/destinations/"
                onClick={resetScrollToTop}
                className="text-[16px] font-medium leading-[1.5] text-[#4D4D4D] no-underline transition-colors duration-200 hover:text-[#1A1A1A]"
              >
                <span data-editable="shared-footer-nav-destinations">Destinations</span>
              </Link>
              <Link
                to="/packages/"
                onClick={resetScrollToTop}
                className="text-[16px] font-medium leading-[1.5] text-[#4D4D4D] no-underline transition-colors duration-200 hover:text-[#1A1A1A]"
              >
                <span data-editable="shared-footer-nav-packages">Packages</span>
              </Link>
              <Link
                to="/blogs/"
                onClick={resetScrollToTop}
                className="text-[16px] font-medium leading-[1.5] text-[#4D4D4D] no-underline transition-colors duration-200 hover:text-[#1A1A1A]"
              >
                <span data-editable="shared-footer-nav-blogs">Blogs</span>
              </Link>
              <Link
                to="/contact/"
                onClick={resetScrollToTop}
                className="text-[16px] font-medium leading-[1.5] text-[#4D4D4D] no-underline transition-colors duration-200 hover:text-[#1A1A1A]"
              >
                <span data-editable="shared-footer-nav-testimonials">Contact</span>
              </Link>
            </nav>
          </div>

          <div className="flex flex-col items-center justify-center gap-y-[20px] border-t border-[#687B28] pt-[32px] min-[992px]:flex-row min-[992px]:items-center min-[992px]:justify-between">
            <p className="m-0 text-center text-[14px] leading-[1.5] text-[#4D4D4D] min-[992px]:text-left" data-editable="shared-footer-copyright">
              © 2026 travel agency. All rights reserved.
            </p>
            <div className="flex items-center gap-[24px]">
              <Link
                to="/privacy-policy/"
                className="text-[14px] font-medium leading-[1.5] text-[#4D4D4D] underline"
              >
                <span data-editable="shared-footer-privacy-label">Privacy Policy</span>
              </Link>
              <Link
                to="/terms-and-conditions/"
                className="text-[14px] font-medium leading-[1.5] text-[#4D4D4D] underline"
              >
                <span data-editable="shared-footer-terms-label">Terms of Service</span>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
