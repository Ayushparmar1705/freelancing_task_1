import { Link } from 'react-router-dom';

/**
 * Reusable portrait destination card with floating label bar and arrow badge.
 */
export default function DestinationCard({ href, image, title }) {
  const isInternalRoute = typeof href === 'string' && href.startsWith('/');
  const className =
    'reveal-card group relative block h-[375px] w-[250px] shrink-0 overflow-hidden rounded-lg bg-surface-alt no-underline sm:h-[450px] sm:w-[300px] lg:h-[600px] lg:w-[400px]';

  const content = (
    <>
      {image}
      <div className="absolute inset-x-[8px] bottom-[8px] flex items-center justify-between gap-[10px] rounded-md bg-background px-[20px] py-[16px] sm:p-[20px]">
        {title}
        <span
          className="inline-flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-full bg-accent text-surface-alt"
          aria-hidden="true"
        >
          <svg
            className="h-[8px] w-[10px]"
            viewBox="0 0 11 9"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5.81686 0.450195L9.65019 4.28353M9.65019 4.28353L5.81686 8.11686M9.65019 4.28353H0.450195"
              stroke="currentColor"
              strokeWidth="0.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
    </>
  );

  if (isInternalRoute) {
    return (
      <Link to={href} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <a href={href} className={className}>
      {content}
    </a>
  );
}
