import { Link } from 'react-router-dom';
import Container from './Container';

/**
 * Reusable package card shell shared across Home, Packages, Destination Detail, and Related Packages.
 * Pass explicit leaf elements with data-editable attributes via props.
 */
export default function PackageCard({ href, image, title, location, duration, priceBlock, cta }) {
  const cardHref = href || cta?.props?.href;
  const isInternalRoute = typeof cardHref === 'string' && cardHref.startsWith('/');

  return (
    <article className="reveal-card group relative flex cursor-pointer flex-col overflow-hidden rounded-xl">
      {cardHref &&
        (isInternalRoute ? (
          <Link
            to={cardHref}
            aria-label="Open package details"
            className="absolute inset-0 z-10 rounded-xl"
          />
        ) : (
          <a
            href={cardHref}
            aria-label="Open package details"
            className="absolute inset-0 z-10 rounded-xl"
          />
        ))}
      <div className="aspect-[3/2] w-full overflow-hidden rounded-t-xl bg-surface-alt">{image}</div>
      <div className="flex flex-1 rounded-b-xl bg-surface-tint p-[12px] min-[576px]:p-[16px]">
        <div className="flex w-full flex-col justify-between rounded-md bg-background px-[24px] py-[28px]">
          <div>
            {title}
            <div className="my-[20px] flex items-center justify-between gap-[16px] border-y border-border py-[20px]">
              <div className="inline-flex items-center gap-[4px] text-[14px] font-medium leading-[1.5] text-muted min-[576px]:text-[15px] min-[992px]:text-[16px]">
                <svg
                  className="h-[20px] w-[20px] shrink-0 text-muted"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    fill="currentColor"
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="m9.617 18.626.058.033.023.014a.634.634 0 0 0 .603 0l.023-.013.06-.034c.325-.193.643-.4.953-.619a16.31 16.31 0 0 0 2.236-1.901c1.62-1.659 3.302-4.15 3.302-7.356a6.875 6.875 0 1 0-13.75 0c0 3.205 1.683 5.697 3.303 7.356.686.7 1.434 1.336 2.234 1.901.31.22.628.426.955.619ZM10 11.25a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"
                  />
                </svg>
                {location}
              </div>
              <div className="text-[14px] font-medium leading-[1.5] text-[#676767] min-[576px]:text-[15px] min-[992px]:text-[16px]">
                {duration}
              </div>
            </div>
          </div>
          <div className="flex flex-col items-start justify-between gap-y-[24px] min-[576px]:flex-row min-[576px]:items-center min-[576px]:gap-[16px]">
            {priceBlock}
            <div className="relative z-20">{cta}</div>
          </div>
        </div>
      </div>
    </article>
  );
}

export { Container };
