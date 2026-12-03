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
      className="bg-[#FFFDF5] pb-[48px] pt-[130px] min-[576px]:pb-[64px] min-[576px]:pt-[140px] min-[992px]:pb-[80px] min-[992px]:pt-[178px]"
    >
      <div className="mx-auto w-full max-w-[880px] px-[16px] min-[576px]:px-[40px]">
        <div className="mb-[40px] flex flex-col items-start gap-[16px] min-[576px]:mb-[48px] min-[576px]:gap-[20px] min-[992px]:mb-[56px] min-[992px]:gap-[24px]">
          <h1
            className="m-0 text-[40px] font-medium leading-[1.14em] tracking-normal text-[#1A1A1A] min-[576px]:text-[48px] min-[576px]:leading-[1.16em] min-[992px]:text-[56px] min-[992px]:leading-[1.14em]"
            data-editable={`blog-${post.slug}-title`}
          >
            {post.title}
          </h1>

          <div className="flex w-full items-center justify-between gap-[16px] rounded-[16px] bg-[#F0F2E8] p-[16px] min-[576px]:p-[20px] min-[992px]:rounded-[20px] min-[992px]:p-[24px]">
            <div className="flex items-center gap-[8px] min-[576px]:gap-[12px]">
              <img
                src={post.authorAvatar}
                alt={post.author}
                className="h-[40px] w-[40px] shrink-0 rounded-full object-cover"
                data-editable={`blog-${post.slug}-author-avatar`}
              loading="lazy"
              decoding="async"
              />
              <p
                className="m-0 text-[16px] font-bold leading-[1.5em] text-[#343434] min-[576px]:text-[17px] min-[992px]:text-[18px] min-[992px]:leading-[1.44em]"
                data-editable={`blog-${post.slug}-author-name`}
              >
                {post.author}
              </p>
            </div>
            <p
              className="m-0 text-[12px] font-normal leading-[1.5em] text-[#4D4D4D] min-[576px]:text-[14px]"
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
                  className="mb-[16px] mt-0 text-[32px] font-medium leading-[1.2em] text-[#343434] min-[576px]:text-[40px]"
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
                  className="mb-[16px] mt-0 text-[24px] font-medium leading-[1.2em] text-[#343434] min-[576px]:text-[28px] min-[992px]:text-[32px]"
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
                  className="mb-[16px] mt-0 text-[20px] font-medium leading-[1.2em] text-[#343434] min-[576px]:text-[24px]"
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
