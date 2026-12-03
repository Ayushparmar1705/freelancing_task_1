import { Link } from 'react-router-dom';
import Container from '../../ui/Container';
import BLOGS_DATA from '../../../data/blogsData';

/**
 * Travel Stories & Guides section (/blogs) replicating the live 2-column blog grid
 * with exact typography, card padding, #DFE7D1 frame, #FFFDF5 inner surface, and gaps.
 */
export default function BlogsSection() {
  return (
    <section
      id="section-blog"
      data-page-id="blogs"
      data-section-id="blogs-grid"
      className="bg-[#FFFDF5] pb-[48px] pt-[130px] min-[576px]:pb-[64px] min-[576px]:pt-[140px] min-[992px]:pb-[80px] min-[992px]:pt-[178px]"
    >
      <Container>
        <div className="mx-auto mb-[40px] flex max-w-[600px] flex-col items-center justify-center text-center min-[576px]:mb-[48px] min-[992px]:mb-[64px]">
          <h1
            className="m-0 text-[40px] font-medium leading-[1.14em] tracking-normal text-[#1A1A1A] min-[576px]:text-[48px] min-[576px]:leading-[1.16em] min-[992px]:text-[56px] min-[992px]:leading-[1.14em]"
            data-editable="blogs-hero-title"
          >
            Travel Stories &amp; Guides
          </h1>
          <p
            className="mb-0 mt-[8px] text-[14px] font-normal leading-[1.5em] text-[#4D4D4D] min-[576px]:mt-[12px] min-[576px]:text-[15px] min-[992px]:mt-[16px] min-[992px]:text-[16px] min-[992px]:leading-[24px]"
            data-editable="blogs-hero-subtitle"
          >
            Get inspired with tips, guides, and stories from around the world.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[20px] min-[992px]:grid-cols-2">
          {BLOGS_DATA.map((post, idx) => {
            const cardNum = idx + 1;
            return (
              <Link
                key={post.slug}
                to={`/blogs/${post.slug}`}
                className="reveal-card group flex flex-col rounded-[20px] bg-[#DFE7D1] p-[8px] text-[#1A1A1A] no-underline"
              >
                <div className="mb-[8px] aspect-[3/2] w-full overflow-hidden rounded-[12px]">
                  <img
                    src={post.image}
                    alt={post.alt}
                    className="block h-full w-full object-cover transition-transform duration-[400ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-[1.06]"
                    data-editable={`blogs-card-${cardNum}-image`}
                  loading="lazy"
                  decoding="async"
                  />
                </div>
                <div className="flex-1 rounded-[12px] bg-[#FFFDF5] p-[24px] min-[576px]:p-[28px] min-[992px]:p-[32px]">
                  <h3
                    className="m-0 text-[20px] font-medium leading-[1.28em] tracking-normal text-[#1A1A1A] min-[576px]:text-[24px] min-[992px]:text-[28px]"
                    data-editable={`blogs-card-${cardNum}-title`}
                  >
                    {post.title}
                  </h3>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
