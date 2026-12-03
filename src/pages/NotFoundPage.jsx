import SiteLayout from '../layouts/SiteLayout';
import PillButton from '../components/ui/PillButton';

function NotFoundIllustration() {
  return (
    <svg
      className="h-auto w-full max-w-[640px]"
      viewBox="0 0 640 260"
      role="img"
      aria-label="404"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g fill="currentColor" fillRule="evenodd">
        <path d="M0 168 108 0h45v166h31v39h-31v44h-42v-44H0v-37Zm40-2h71V56L40 166Z" />
        <path d="M640 168 532 0h-45v166h-31v39h31v44h42v-44h111v-37Zm-40-2h-71V56l71 110Z" />
      </g>
      <g fill="currentColor">
        <path d="M282 4c-42 9-67 42-74 76-8 38 14 67 59 81-13-24-20-50-20-80 0-30 12-58 35-77Z" />
        <path d="M358 4c42 9 67 42 74 76 8 38-14 67-59 81 13-24 20-50 20-80 0-30-12-58-35-77Z" />
        <ellipse cx="320" cy="80" rx="40" ry="80" />
        <path d="m291 163 8 25h42l8-25-29 5-29-5Z" />
        <path d="M289 187c-10 0-17 8-17 18 0 6 3 11 8 14l5 22c1 7 7 12 14 12h42c7 0 13-5 14-12l5-22c5-3 8-8 8-14 0-10-7-18-17-18h-62Z" />
      </g>
    </svg>
  );
}

export default function NotFoundPage() {
  return (
    <SiteLayout pageId="not-found">
      <section className="flex flex-col items-center px-[20px] pb-[160px] pt-[132px] text-center min-[768px]:pt-[218px]">
        <NotFoundIllustration />
        <h1 className="mb-0 mt-[24px] text-[36px] font-medium leading-[1.1] tracking-normal text-ink min-[576px]:text-[48px] min-[768px]:mt-[24px] min-[768px]:text-[60px]">
          Oops! Page Not Found
        </h1>
        <p className="mb-0 mt-[16px] max-w-[760px] text-[16px] font-normal leading-[1.5] text-muted min-[576px]:text-[20px]">
          Looks like you’ve wandered off the map. The page you’re looking for doesn’t exist or may
          have been moved.
        </p>
        <PillButton href="/packages/" className="mt-[32px]">
          Back To Home
        </PillButton>
      </section>
    </SiteLayout>
  );
}
