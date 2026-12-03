/**
 * Experience categories and their curated package slugs matching /find-trips/:slug.
 */
const EXPERIENCES_DATA = {
  adventure: {
    name: 'Adventure',
    iconKey: 'adventure',
    packageSlugs: [
      'marrakech-a-cultural-oasis',
      'cairo-a-cultural-adventure-awaits',
      'cancun-an-adventurous-family-getaway',
      'interlaken-a-mountain-paradise',
    ],
  },
  beach: {
    name: 'Beach',
    iconKey: 'beach',
    packageSlugs: [
      'rio-de-janeiro-a-cultural-paradise',
      'barcelona-a-cultural-haven',
      'bali-island-escape',
      'phuket-a-serene-beach-getaway',
    ],
  },
  honeymoon: {
    name: 'Honeymoon',
    iconKey: 'honeymoon',
    packageSlugs: ['bali-island-escape', 'phuket-a-serene-beach-getaway'],
  },
  luxury: {
    name: 'Luxury',
    iconKey: 'luxury',
    packageSlugs: [
      'maui-a-tropical-wildlife-escape',
      'paris-a-luxurious-cultural-retreat',
    ],
  },
  family: {
    name: 'Family',
    iconKey: 'family',
    packageSlugs: [
      'masai-mara-a-wildlife-wonderland',
      'cancun-an-adventurous-family-getaway',
      'kyoto-a-tranquil-escape',
    ],
  },
  cultural: {
    name: 'Cultural',
    iconKey: 'cultural',
    packageSlugs: [
      'marrakech-a-cultural-oasis',
      'cairo-a-cultural-adventure-awaits',
      'rio-de-janeiro-a-cultural-paradise',
      'barcelona-a-cultural-haven',
    ],
  },
  mountain: {
    name: 'Mountain',
    iconKey: 'mountain',
    packageSlugs: [
      'banff-a-mountain-wonderland',
      'interlaken-a-mountain-paradise',
      'zhangjiajie-a-majestic-getaway',
    ],
  },
  wildlife: {
    name: 'Wildlife',
    iconKey: 'wildlife',
    packageSlugs: [
      'masai-mara-a-wildlife-wonderland',
      'cape-town-a-luxurious-wildlife-escape',
      'banff-a-mountain-wonderland',
      'zhangjiajie-a-majestic-getaway',
    ],
  },
};

export function getExperienceBySlug(slug) {
  return EXPERIENCES_DATA[slug] || EXPERIENCES_DATA.adventure;
}

export default EXPERIENCES_DATA;
