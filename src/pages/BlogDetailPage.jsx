import { useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import SiteLayout from '../layouts/SiteLayout';
import BlogDetailSection from '../components/sections/blogs/BlogDetailSection';
import { getBlogBySlug } from '../data/blogsData';

/**
 * Dynamic blog article page (/blogs/:slug).
 */
export default function BlogDetailPage() {
  const { slug } = useParams();
  const pageRef = useRef(null);
  const post = getBlogBySlug(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  return (
    <SiteLayout
      pageId={`blog-${post.slug}`}
      ref={pageRef}
      mainClassName="w-full overflow-x-clip"
    >
      <BlogDetailSection post={post} />
    </SiteLayout>
  );
}
