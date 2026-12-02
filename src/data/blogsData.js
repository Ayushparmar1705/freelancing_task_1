import LIVE_BLOGS_CONTENT from './liveBlogsContent.json';

/**
 * Blog stories and travel guides data matching the live /blogs/ collection
 * using distinct local travel photography.
 */
const BLOGS_BASE = [
  {
    slug: 'a-journey-through-temples-traditions',
    title: 'A Journey Through Temples & Traditions',
    image: '/images/kyoto-gallery-3.jpg',
    alt: 'Vermilion torii gates winding through a quiet forested shrine path',
    authorAvatar: '/images/traveler-1.jpg',
  },
  {
    slug: 'safari-adventures-in-kenyas-masai-mara',
    title: 'Safari Adventures in Kenya’s Masai Mara',
    image: '/images/dest-kenya.jpg',
    alt: 'Golden savanna acacia trees at sunrise in Kenya’s Masai Mara',
    authorAvatar: '/images/traveler-1.jpg',
  },
  {
    slug: 'must-see-attractions-in-the-city-of-light',
    title: 'Must-See Attractions in the City of Light',
    image: '/images/dest-france.jpg',
    alt: 'Classic Parisian boulevard and skyline in the City of Light',
    authorAvatar: '/images/traveler-1.jpg',
  },
  {
    slug: '5-best-spots-for-relaxation-and-adventure',
    title: '5 Best Spots for Relaxation and Adventure',
    image: '/images/ocean-escape.jpg',
    alt: 'Turquoise coastal waters and sunlit cliffs for relaxation and adventure',
    authorAvatar: '/images/traveler-1.jpg',
  },
];

const BLOGS_DATA = BLOGS_BASE.map((post) => {
  const live = LIVE_BLOGS_CONTENT[post.slug] || {};
  return {
    ...post,
    author: live.author || 'Emily Johnson',
    date: live.date || '15 October 2025',
    blocks: live.blocks || [],
  };
});

const BLOGS_BY_SLUG = Object.fromEntries(BLOGS_DATA.map((post) => [post.slug, post]));

/**
 * Returns full blog post details for a given slug, falling back to the first post.
 */
export function getBlogBySlug(slug) {
  return BLOGS_BY_SLUG[slug] || BLOGS_DATA[0];
}

export default BLOGS_DATA;
