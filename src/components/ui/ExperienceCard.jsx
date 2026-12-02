import { Link } from 'react-router-dom';

/**
 * Reusable card shell for travel experience categories across Home carousel and Experiences grid.
 */
export default function ExperienceCard({ href, icon, children, className = '' }) {
  const isInternalRoute = typeof href === 'string' && href.startsWith('/');
  const linkClassName =
    'flex flex-col items-center justify-center gap-y-[64px] rounded-[20px] bg-[#F0F2E8] px-[32px] pb-[48px] pt-[64px] text-center text-[#343434] no-underline transition-[border-radius,background-color] duration-300 hover:rounded-[60px] hover:bg-[#FFFDF5] focus-visible:rounded-[60px] focus-visible:bg-[#FFFDF5] sm:gap-y-[80px] sm:px-[32px] sm:pb-[64px] sm:pt-[80px] lg:gap-y-[100px] lg:px-[20px]';

  const content = (
    <>
      <div
        className="flex h-[64px] w-[64px] items-center justify-center text-[#3D4721] sm:h-[100px] sm:w-[100px]"
        aria-hidden="true"
      >
        {icon}
      </div>
      {children}
    </>
  );

  return (
    <div className={className}>
      {isInternalRoute ? (
        <Link to={href} className={linkClassName}>
          {content}
        </Link>
      ) : (
        <a href={href} className={linkClassName}>
          {content}
        </a>
      )}
    </div>
  );
}
