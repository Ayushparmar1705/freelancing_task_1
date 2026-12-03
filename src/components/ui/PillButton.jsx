import { Link } from 'react-router-dom';

/**
 * Pill-shaped primary action link with dual-arrow hover transition.
 * Pass explicit <span data-editable="...">label</span> as children.
 */
function PillArrowSvg({ className }) {
  return (
    <svg
      className={className}
      width="14"
      height="12"
      viewBox="0 0 14 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        d="m8 1 5 5m0 0-5 5m5-5H1"
      />
    </svg>
  );
}

export default function PillButton({ href, children, className = '', onClick }) {
  const classes = `pill-btn inline-flex shrink-0 items-center gap-[12px] rounded-full border-0 bg-accent py-[8px] pl-[24px] pr-[8px] text-[16px] font-normal leading-[1.2em] text-on-accent no-underline transition-colors duration-300 hover:bg-accent-hover hover:text-on-accent focus-visible:bg-accent-hover focus-visible:text-on-accent min-[576px]:text-[17px] min-[992px]:text-[18px] min-[992px]:leading-[1.44em] ${className}`.trim();

  const inner = (
    <>
      {children}
      <span
        className="relative inline-flex h-[32px] w-[32px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-surface-alt text-accent"
        aria-hidden="true"
      >
        <PillArrowSvg className="pill-btn-arrow--enter absolute inset-0 m-auto h-[12px] w-[14px]" />
        <PillArrowSvg className="pill-btn-arrow--idle absolute inset-0 m-auto h-[12px] w-[14px]" />
      </span>
    </>
  );

  if (typeof href === 'string' && href.startsWith('/')) {
    return (
      <Link to={href} onClick={onClick} className={classes}>
        {inner}
      </Link>
    );
  }

  return (
    <a href={href} onClick={onClick} className={classes}>
      {inner}
    </a>
  );
}
