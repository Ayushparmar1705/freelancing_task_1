/**
 * Dynamic blog article section (/blogs/:slug) replicating the live article layout
 * with centered 880px container, author/date bar, rounded featured image, and article blocks.
 */
export default function BlogDetailSection({ post }) {
  return (
    <section
      id="section"
      data-page-id={`blog-${post.slug}`}
      data-section-id={`blog-detail-${post.slug}`}
      className="bg-[#FFFDF5] pb-[48px] pt-[130px] md:pb-[64px] md:pt-[140px] lg:pb-[80px] lg:pt-[178px]"
    >
      <div className="mx-auto w-full max-w-[880px] px-[16px] sm:px-[40px]">
        <div className="mb-[40px] flex flex-col items-start gap-[16px] md:mb-[48px] md:gap-[20px] lg:mb-[56px] lg:gap-[24px]">
          <h1
            className="m-0 text-[40px] font-medium leading-[1.14em] tracking-normal text-[#1A1A1A] md:text-[48px] md:leading-[1.16em] lg:text-[56px] lg:leading-[1.14em]"
            data-editable={`blog-${post.slug}-title`}
          >
            {post.title}
          </h1>

          <div className="flex w-full items-center justify-between gap-[16px] rounded-[16px] bg-[#F0F2E8] p-[16px] md:p-[20px] lg:rounded-[20px] lg:p-[24px]">
            <div className="flex items-center gap-[8px] sm:gap-[12px]">
              <img
                src={post.authorAvatar}
                alt={post.author}
                className="h-[40px] w-[40px] shrink-0 rounded-full object-cover"
                data-editable={`blog-${post.slug}-author-avatar`}
              loading="lazy"
              decoding="async"
              />
              <p
                className="m-0 text-[16px] font-bold leading-[1.5em] text-[#343434] md:text-[17px] lg:text-[18px] lg:leading-[1.44em]"
                data-editable={`blog-${post.slug}-author-name`}
              >
                {post.author}
              </p>
            </div>
            <p
              className="m-0 text-[12px] font-normal leading-[1.5em] text-[#4D4D4D] sm:text-[14px]"
              data-editable={`blog-${post.slug}-date`}
            >
              {post.date}
            </p>
          </div>

          <div className="w-full overflow-hidden rounded-[20px]">
            <img
              src={post.image}
              alt={post.alt}
              className="block aspect-[16/10] w-full object-cover"
              data-editable={`blog-${post.slug}-hero-image`}
            loading="lazy"
            decoding="async"
            />
          </div>
        </div>

        <article className="font-sans text-[#4D4D4D]">
          {post.blocks.map((block, idx) => {
            const key = `${post.slug}-block-${idx + 1}`;
            if (block.tag === 'h2') {
              return (
                <h2
                  key={key}
                  className="mb-[16px] mt-0 text-[32px] font-medium leading-[1.2em] text-[#343434] md:text-[40px]"
                  data-editable={key}
                >
                  {block.text}
                </h2>
              );
            }
            if (block.tag === 'h3') {
              return (
                <h3
                  key={key}
                  className="mb-[16px] mt-0 text-[24px] font-medium leading-[1.2em] text-[#343434] md:text-[28px] lg:text-[32px]"
                  data-editable={key}
                >
                  {block.text}
                </h3>
              );
            }
            if (block.tag === 'h4') {
              return (
                <h4
                  key={key}
                  className="mb-[16px] mt-0 text-[20px] font-medium leading-[1.2em] text-[#343434] md:text-[24px]"
                  data-editable={key}
                >
                  {block.text}
                </h4>
              );
            }
            return (
              <p
                key={key}
                className="mb-[20px] mt-0 text-[16px] font-normal leading-[1.6em] text-[#4D4D4D] last:mb-0"
                data-editable={key}
              >
                {block.text}
              </p>
            );
          })}
        </article>
      </div>
    </section>
  );
}
