import DESTINATIONS_DATA from './destinationsData';
import LIVE_PACKAGES_CONTENT from './livePackagesContent.json';

/**
 * Converts a package title into a URL-friendly slug.
 */
export function getPackageSlug(title) {
  return title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

const DEFAULT_REVIEWS = [
  {
    name: 'Sarah Thompson',
    country: 'UK',
    avatar: '/images/traveler-1.jpg',
    quote:
      'Our Greece trip was unforgettable. From breathtaking views to local experiences, every detail was thoughtfully arranged. We felt safe, and truly immersed in the culture.',
  },
  {
    name: 'Jennifer jolly',
    country: 'USA',
    avatar: '/images/traveler-2.jpg',
    quote:
      'Bali was an absolute dream! From the moment we landed, everything was taken care of—airport pickup, resort check-in, and even little surprises like welcome drinks.',
  },
  {
    name: 'Sarah Thompson',
    country: 'UAE',
    avatar: '/images/traveler-3.jpg',
    quote:
      'Our honeymoon in Bali was absolutely perfect. Everything from the flights to the hotel transfers was taken care of, so we could simply relax and enjoy every moment.',
  },
  {
    name: 'Anna Frank',
    country: 'Canada',
    avatar: '/images/traveler-1.jpg',
    quote:
      'The trip was so well organized that we didn’t have to stress about anything. From airport pickup to local activities, everything flowed smoothly and felt effortless.',
  },
];

const PACKAGE_OVERRIDES = {
  'kyoto-a-tranquil-escape': {
    gallery: [
      '/images/kyoto-gallery-1.jpg',
      '/images/kyoto-gallery-2.jpg',
      '/images/kyoto-gallery-3.jpg',
      '/images/kyoto-gallery-4.jpg',
      '/images/kyoto-gallery-5.jpg',
      '/images/kyoto-gallery-6.jpg',
    ],
    experiences: ['Cultural', 'Adventures'],
    overview:
      'Kyoto, a city rich in history, offers a perfect mix of ancient temples, peaceful gardens, and lively culture. This 7-day journey is crafted for families and cultural enthusiasts, providing a unique experience. From the serene Arashiyama Bamboo Grove to the lively streets of Gion, each day reveals a new aspect of this captivating city.',
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arriving in Kyoto',
        description:
          'Land at Kansai International Airport, enjoy a private transfer to your accommodation, and indulge in a traditional kaiseki dinner.',
      },
      {
        day: 'Day 2',
        title: 'Cultural Heritage Exploration',
        description:
          'Visit Kinkaku-ji (Golden Pavilion), Fushimi Inari Shrine, and stroll through the historic Higashiyama district.',
      },
      {
        day: 'Day 3',
        title: 'Nature & Adventure Day',
        description:
          'Hike the beautiful trails of Kurama and Kibune, then unwind in a soothing onsen.',
      },
      {
        day: 'Day 4',
        title: 'Excursion to Nara',
        description:
          'Explore Nara Park to see the friendly deer and visit the impressive Todai-ji Temple.',
      },
      {
        day: 'Day 5',
        title: 'Wellness & Relaxation Day',
        description:
          "Treat yourself to a refreshing spa session followed by a peaceful walk along the Philosopher's Path.",
      },
      {
        day: 'Day 6',
        title: 'Leisure Day + Shopping in Gion',
        description:
          "Spend the day discovering local boutiques, tea houses, and experiencing Kyoto's vibrant nightlife.",
      },
      {
        day: 'Day 7',
        title: 'Departure',
        description:
          'Enjoy breakfast at your hotel, transfer to the airport, and say goodbye to Kyoto.',
      },
    ],
    included: [
      '6 Nights at a 4★ Luxury Resort',
      'Daily Breakfast + 2 Romantic Dinners',
      'Private Airport Transfers',
      'Guided Mountain Tours',
      'Entrance Fees to Attractions',
    ],
    notIncluded: [
      'International Flights',
      'Travel Insurance',
      'Personal Expenses (shopping, extra meals)',
    ],
    highlights: [
      'Optional Sunrise Experience at Arashiyama',
      'Evening Views from Kiyomizu-dera',
      'Cultural Experiences in the Gion District',
      'Traditional Japanese Tea Ceremony',
      "Discovering Kyoto's Historic Temples and Gardens",
    ],
    relatedSlugs: ['kyoto-a-tranquil-escape', 'phuket-a-serene-beach-getaway'],
  },
  'phuket-a-serene-beach-getaway': {
    experiences: ['Beach & Coastal', 'Wellness'],
    overview:
      'Phuket blends turquoise Andaman waters, limestone cliffs, and warm Thai hospitality. Over 7 days, island-hop through Phang Nga Bay, unwind at beachfront spas, and explore vibrant Old Town markets at your own pace.',
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in Phuket',
        description:
          'Arrive at Phuket International Airport, enjoy a private transfer to your beach resort, and savor a romantic dinner by the sea.',
      },
      {
        day: 'Day 2',
        title: 'Beach and Culture Exploration',
        description:
          'Visit the Big Buddha, explore the charming streets of Old Phuket Town, and unwind on the beautiful Karon Beach.',
      },
      {
        day: 'Day 3',
        title: 'Island Adventure Day',
        description:
          'Take a boat trip to the stunning Phi Phi Islands and enjoy snorkeling in crystal-clear waters.',
      },
      {
        day: 'Day 4',
        title: 'Excursion to Phang Nga Bay',
        description:
          'Explore the breathtaking Phang Nga Bay, visit James Bond Island, and kayak through the limestone caves.',
      },
      {
        day: 'Day 5',
        title: 'Wellness & Relaxation Day',
        description:
          "Indulge in a couple's spa day followed by a sunset stroll along the beach.",
      },
      {
        day: 'Day 6',
        title: 'Leisure Day + Night Market',
        description:
          'Relax by the infinity pool or explore local boutiques before sampling Thai street food at the Phuket Weekend Market.',
      },
      {
        day: 'Day 7',
        title: 'Departure',
        description:
          'Enjoy a leisurely breakfast overlooking the Andaman Sea before your private transfer to Phuket International Airport.',
      },
    ],
    relatedSlugs: ['kyoto-a-tranquil-escape', 'bali-island-escape'],
  },
  'bali-island-escape': {
    experiences: ['Romantic', 'Wellness'],
    overview:
      'From Ubud’s emerald rice terraces to Uluwatu’s cliffside sunsets, this 7-day Bali escape balances spiritual temple visits, rejuvenating spa rituals, and tranquil coastal mornings.',
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in Bali',
        description:
          'Land at Ngurah Rai International Airport, transfer privately to your Ubud sanctuary, and enjoy a candlelit Balinese welcome dinner.',
      },
      {
        day: 'Day 2',
        title: 'Ubud Rice Terraces & Sacred Temples',
        description:
          'Walk the emerald Tegalalang Rice Terraces, visit Tirta Empul water temple, and browse Ubud Art Market.',
      },
      {
        day: 'Day 3',
        title: 'Waterfalls & Jungle Swing',
        description:
          'Explore Tegenungan Waterfall, savor a local coffee plantation tasting, and take in panoramic valley views.',
      },
      {
        day: 'Day 4',
        title: 'Nusa Penida Island Excursion',
        description:
          'Cross by fast boat to Nusa Penida for dramatic coastal views at Kelingking Cliff and snorkeling at Crystal Bay.',
      },
      {
        day: 'Day 5',
        title: 'Balinese Spa & Uluwatu Sunset',
        description:
          'Unwind with a traditional flower-bath spa ritual before watching the Kecak fire dance at cliffside Uluwatu Temple.',
      },
      {
        day: 'Day 6',
        title: 'Seminyak Beach Leisure',
        description:
          'Spend a sun-drenched day along Seminyak’s golden shoreline with beachfront dining at sunset.',
      },
      {
        day: 'Day 7',
        title: 'Departure',
        description:
          'Enjoy tropical breakfast at your villa followed by a private transfer to the airport.',
      },
    ],
    relatedSlugs: ['phuket-a-serene-beach-getaway', 'kyoto-a-tranquil-escape'],
  },
  'zhangjiajie-a-majestic-getaway': {
    experiences: ['Adventures', 'Cultural'],
    overview:
      'Journey into the soaring sandstone pillars of Zhangjiajie National Forest Park, walk the sky-high glass bridge, and experience misty mountain sunrises above China’s most dramatic landscape.',
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in Zhangjiajie',
        description:
          'Arrive at Zhangjiajie Hehua Airport, transfer to your mountain-view hotel in Wulingyuan, and enjoy a Hunan welcome dinner.',
      },
      {
        day: 'Day 2',
        title: 'Yuanjiajie & Bailong Elevator',
        description:
          'Ascend the world’s tallest outdoor glass elevator and walk among the towering Avatar Hallelujah Mountains.',
      },
      {
        day: 'Day 3',
        title: 'Tianzi Mountain & Golden Whip Stream',
        description:
          'Take the cable car to Tianzi Mountain peaks and hike beside the serene, forest-lined Golden Whip Stream.',
      },
      {
        day: 'Day 4',
        title: 'Grand Canyon Glass Bridge',
        description:
          'Walk across the iconic Zhangjiajie Grand Canyon Glass Bridge suspended high above the forested gorge.',
      },
      {
        day: 'Day 5',
        title: 'Tianmen Mountain & Heaven’s Gate',
        description:
          'Ride the scenic cableway to Tianmen Mountain, walk the cliffside glass skywalk, and view Heaven’s Gate arch.',
      },
      {
        day: 'Day 6',
        title: 'Baofeng Lake & Local Heritage',
        description:
          'Cruise across emerald Baofeng Lake surrounded by karst peaks and explore traditional Tujia crafts.',
      },
      {
        day: 'Day 7',
        title: 'Departure',
        description:
          'Enjoy breakfast at your hotel before your private transfer to the airport.',
      },
    ],
    relatedSlugs: ['kyoto-a-tranquil-escape', 'bali-island-escape'],
  },
};

const DESTINATION_ITINERARY_DETAILS = {
  'barcelona-seville-sunlit-heritage': {
    d2: ['Gaudí Masterpieces & Gothic Quarter', 'Explore La Sagrada Família, Park Güell, and the medieval alleys of Barcelona’s Gothic Quarter.'],
    d3: ['Seville Alcázar & Plaza de España', 'Travel south to Seville to admire the Mudéjar palaces of the Royal Alcázar and sunlit Plaza de España.'],
    d4: ['Triana & Flamenco Evening', 'Stroll across the Guadalquivir to Triana’s ceramic workshops and experience an authentic flamenco performance.'],
  },
  'interlaken-alpine-peaks-retreat': {
    d2: ['Jungfraujoch Top of Europe', 'Ride the scenic cogwheel railway to Jungfraujoch for sweeping glacier and snow-capped Alpine panoramas.'],
    d3: ['Lake Brienz & Lauterbrunnen Valley', 'Cruise turquoise Lake Brienz and walk past the dramatic cliffside waterfalls of Lauterbrunnen.'],
    d4: ['Harder Kulm & Alpine Villages', 'Take the funicular to Harder Kulm viewpoint and explore traditional wooden chalets in Grindelwald.'],
  },
  'amalfi-positano-coastal-charm': {
    d2: ['Positano Cliffside & Spiaggia Grande', 'Wander Positano’s pastel stairways, artisan sandal boutiques, and sun-drenched pebble beaches.'],
    d3: ['Amalfi Cathedral & Ravello Gardens', 'Visit the historic Duomo di Amalfi and take in sea views from Villa Cimbrone’s terraced gardens in Ravello.'],
    d4: ['Capri & Blue Grotto Boat Tour', 'Sail across the Tyrrhenian Sea to Capri, cruising past the Faraglioni sea stacks and coastal grottos.'],
  },
  'paris-provence-timeless-romance': {
    d2: ['Louvre, Seine & Eiffel Tower', 'Tour the Louvre’s masterpieces, stroll the Left Bank boulevards, and enjoy an evening Seine river cruise.'],
    d3: ['Montmartre & Provence Lavender Hills', 'Explore Montmartre’s artists’ square before heading south to Provence’s sunlit limestone villages.'],
    d4: ['Luberon Markets & Vineyard Tasting', 'Browse open-air Provençal markets and savor local rosé and olive oil at a historic estate.'],
  },
  'santorini-aegean-sunset-retreat': {
    d2: ['Fira to Oia Caldera Walk', 'Hike the whitewashed cliffside path from Fira to Oia overlooking the deep-blue Aegean caldera.'],
    d3: ['Catamaran Cruise & Red Beach', 'Sail past volcanic hot springs, swim in secluded coves, and enjoy a freshly grilled Greek lunch on board.'],
    d4: ['Akrotiri & Cliffside Wine Tasting', 'Discover ancient Minoan ruins at Akrotiri and sample crisp Assyrtiko wines at a sunset terrace.'],
  },
  'norwegian-fjords-nordic-horizon': {
    d2: ['Flåm Railway & Aurlandsfjord', 'Board the famous Flåm Railway through cascading waterfalls and cruise the tranquil Aurlandsfjord.'],
    d3: ['Nærøyfjord & Stegastein Viewpoint', 'Glide through UNESCO-listed Nærøyfjord and take in panoramic views from Stegastein platform.'],
    d4: ['Bergen Bryggen & Nordic Harbors', 'Explore Bergen’s colorful Hanseatic wooden wharf and ride the Fløibanen funicular above the harbor.'],
  },
  'rio-de-janeiro-coast-rainforest': {
    d2: ['Christ the Redeemer & Tijuca Forest', 'Ascend Corcovado through lush Tijuca Rainforest for panoramic views over Rio’s bays and beaches.'],
    d3: ['Sugarloaf Mountain & Copacabana', 'Ride the cable car up Sugarloaf at golden hour and stroll along iconic Copacabana Beach.'],
    d4: ['Santa Teresa & Botanical Gardens', 'Explore bohemian Santa Teresa’s tiled Selarón Steps and the palm-lined Rio Botanical Garden.'],
  },
  'banff-alpine-lakes-peaks': {
    d2: ['Lake Louise & Moraine Lake', 'Marvel at the glacial turquoise waters of Lake Louise and Moraine Lake framed by the Valley of the Ten Peaks.'],
    d3: ['Icefields Parkway & Peyto Lake', 'Drive the dramatic Icefields Parkway with stops at Bow Lake, Peyto Lake, and Athabasca Glacier.'],
    d4: ['Banff Gondola & Johnston Canyon', 'Hike the catwalks of Johnston Canyon and ride the Banff Gondola to Sulphur Mountain summit.'],
  },
  'oaxaca-riviera-cultural-escape': {
    d2: ['Monte Albán & Oaxaca Markets', 'Explore the Zapotec hilltop ruins of Monte Albán and taste mole and artisanal chocolate in Oaxaca’s markets.'],
    d3: ['Hierve el Agua & Mezcal Artisans', 'Visit the petrified waterfalls of Hierve el Agua and tour a traditional family-run mezcal palenque.'],
    d4: ['Riviera Maya Cenotes & Coast', 'Swim in crystal-clear limestone cenotes and unwind along palm-fringed Caribbean beaches.'],
  },
  'california-coast-golden-horizons': {
    d2: ['San Francisco & Golden Gate', 'Cycle across the Golden Gate Bridge, explore Fisherman’s Wharf, and ride historic cable cars.'],
    d3: ['Big Sur & Highway 1 Drive', 'Cruise the dramatic Pacific Coast Highway past Bixby Creek Bridge, McWay Falls, and redwood groves.'],
    d4: ['Santa Barbara & Malibu Beaches', 'Stroll Spanish-style courtyards in Santa Barbara and watch surfers at sunset along Malibu’s coastline.'],
  },
  'marrakech-atlas-desert-oasis': {
    d2: ['Marrakech Medina & Jardin Majorelle', 'Explore the vibrant souks, Bahia Palace, and cobalt-blue Jardin Majorelle before dusk at Jemaa el-Fnaa.'],
    d3: ['High Atlas Mountains & Berber Villages', 'Drive through the scenic Tizi n’Tichka pass and share mint tea in traditional hillside Berber villages.'],
    d4: ['Agafay Desert Camp & Sunset', 'Ride camels across golden desert dunes and dine beneath a canopy of stars with Berber music.'],
  },
  'masai-mara-a-wildlife-wonderland': {
    d2: ['Morning & Sunset Game Drives', 'Track lions, elephants, and giraffes across the sweeping Maasai Mara savanna with your expert safari guide.'],
    d3: ['Mara River & Wildlife Conservation', 'Explore the banks of the Mara River spotting hippos and crocodiles, followed by a bush picnic.'],
    d4: ['Hot Air Balloon & Maasai Village', 'Float above the plains at sunrise and visit a local Maasai community to learn traditional crafts.'],
  },
  'cape-town-table-mountain-coast': {
    d2: ['Table Mountain & Bo-Kaap', 'Ride the rotating cableway up Table Mountain and walk through the brightly painted streets of Bo-Kaap.'],
    d3: ['Cape Peninsula & Boulders Beach', 'Drive Chapman’s Peak to Cape Point and meet the African penguins at Boulders Beach.'],
    d4: ['Cape Winelands & Kirstenbosch', 'Stroll Kirstenbosch National Botanical Garden and enjoy curated tastings in Stellenbosch vineyards.'],
  },
  'cairo-a-cultural-adventure-awaits': {
    d2: ['Pyramids of Giza & Great Sphinx', 'Stand before the Great Pyramids of Giza and the Sphinx, followed by the Grand Egyptian Museum.'],
    d3: ['Nile Felucca Sail & Old Cairo', 'Explore Islamic Cairo’s Khan el-Khalili bazaar and glide along the Nile on a traditional wooden felucca.'],
    d4: ['Luxor Valley of the Kings', 'Discover the monumental Karnak Temple complex and the royal tombs of the Valley of the Kings.'],
  },
};

function buildDefaultItinerary(location, slug) {
  const city = location.split(',')[0].trim();
  const specific = DESTINATION_ITINERARY_DETAILS[slug];
  return [
    {
      day: 'Day 1',
      title: `Arrival in ${city}`,
      description: `Arrive at the airport, enjoy a private transfer to your boutique hotel, and settle in with a curated welcome dinner.`,
    },
    {
      day: 'Day 2',
      title: specific ? specific.d2[0] : `${city} Landmarks & Heritage`,
      description: specific
        ? specific.d2[1]
        : `Discover ${city}'s most celebrated cultural sites with a local expert guide and afternoon café stops.`,
    },
    {
      day: 'Day 3',
      title: specific ? specific.d3[0] : `Scenic ${city} Exploration`,
      description: specific
        ? specific.d3[1]
        : `Spend the day exploring nearby coastal, mountain, or garden trails with panoramic photo stops.`,
    },
    {
      day: 'Day 4',
      title: specific ? specific.d4[0] : `${city} Local Culture & Tasting`,
      description: specific
        ? specific.d4[1]
        : `Sample regional specialties, visit artisan workshops, and enjoy an evening food walk.`,
    },
    {
      day: 'Day 5',
      title: 'Wellness & Relaxation Day',
      description: `Unwind with a relaxing spa session and unhurried afternoon exploration in ${city} at your own rhythm.`,
    },
    {
      day: 'Day 6',
      title: `Leisure Day & Farewell in ${city}`,
      description: `Discover charming local boutiques and scenic viewpoints before a memorable farewell dinner.`,
    },
    {
      day: 'Day 7',
      title: 'Departure',
      description: `Enjoy breakfast at your hotel followed by a smooth private transfer to the airport.`,
    },
  ];
}

const REGIONAL_GALLERIES = {
  tropical: [
    '/images/ocean-escape.jpg',
    '/images/pkg-bali.jpg',
    '/images/dest-thailand.jpg',
    '/images/dest-indonesia.jpg',
    '/images/exp-romantic.jpg',
    '/images/hero-slide-2.jpg',
    '/images/traveler-photo-1.jpg',
  ],
  europe: [
    '/images/pkg-santorini.jpg',
    '/images/dest-italy.jpg',
    '/images/dest-france.jpg',
    '/images/dest-spain.jpg',
    '/images/dest-greece.jpg',
    '/images/hero-slide-3.jpg',
    '/images/exp-family.jpg',
  ],
  alpine: [
    '/images/pkg-banff.jpg',
    '/images/dest-switzerland.jpg',
    '/images/dest-norway.jpg',
    '/images/dest-canada.jpg',
    '/images/exp-adventure.jpg',
    '/images/hero-slide-1.jpg',
    '/images/hero-slide-5.jpg',
  ],
  safariDesert: [
    '/images/dest-kenya.jpg',
    '/images/dest-morocco.jpg',
    '/images/dest-south-africa.jpg',
    '/images/dest-egypt.jpg',
    '/images/traveler-photo-2.jpg',
    '/images/traveler-photo-3.jpg',
    '/images/dest-banner.jpg',
  ],
};

const PACKAGE_REGION_MAP = {
  'phuket-a-serene-beach-getaway': 'tropical',
  'bali-island-escape': 'tropical',
  'rio-de-janeiro-a-cultural-paradise': 'tropical',
  'cancun-an-adventurous-family-getaway': 'tropical',
  'maui-a-tropical-wildlife-escape': 'tropical',
  'barcelona-a-cultural-haven': 'europe',
  'venice-a-luxurious-honeymoon-escape': 'europe',
  'paris-a-luxurious-cultural-retreat': 'europe',
  'santorini-aegean-sunset-retreat': 'europe',
  'zhangjiajie-a-majestic-getaway': 'alpine',
  'interlaken-a-mountain-paradise': 'alpine',
  'norwegian-fjords-nordic-horizon': 'alpine',
  'banff-a-mountain-wonderland': 'alpine',
  'marrakech-a-cultural-oasis': 'safariDesert',
  'masai-mara-a-wildlife-wonderland': 'safariDesert',
  'cape-town-a-luxurious-wildlife-escape': 'safariDesert',
  'cairo-a-cultural-adventure-awaits': 'safariDesert',
};

function buildRegionalGallery(slug, baseImage) {
  const poolKey = PACKAGE_REGION_MAP[slug] || 'tropical';
  const pool = REGIONAL_GALLERIES[poolKey].filter((img) => img !== baseImage);
  return [baseImage, ...pool].slice(0, 6);
}

const ALL_PACKAGES = Object.entries(DESTINATIONS_DATA).map(([destSlug, dest]) => {
  const base = dest.packages[0];
  const slug = getPackageSlug(base.title);
  const liveContent = LIVE_PACKAGES_CONTENT[slug] || {};
  const override = PACKAGE_OVERRIDES[slug] || {};
  const city = base.location.split(',')[0].trim();

  return {
    slug,
    destinationSlug: destSlug,
    title: base.title,
    location: base.location,
    duration: base.duration,
    price: base.price,
    image: base.image,
    alt: base.alt,
    gallery: override.gallery || buildRegionalGallery(slug, base.image),
    experiences:
      liveContent.experiences || override.experiences || ['Cultural', 'Adventures'],
    overview:
      liveContent.overview ||
      override.overview ||
      `${city} offers an inspiring blend of timeless heritage, scenic landscapes, and local flavor. This ${base.duration.toLowerCase()} journey is thoughtfully paced with boutique stays, guided discoveries, and effortless transfers.`,
    itinerary:
      (liveContent.itinerary && liveContent.itinerary.length > 0
        ? liveContent.itinerary
        : null) ||
      override.itinerary ||
      buildDefaultItinerary(base.location, slug),
    included:
      (liveContent.included && liveContent.included.length > 0
        ? liveContent.included
        : null) ||
      override.included || [
        '6 Nights at a 4★ Luxury Resort',
        'Daily Breakfast + 2 Curated Dinners',
        'Private Airport Transfers',
        'Guided Local Tours',
        'Entrance Fees to Attractions',
      ],
    notIncluded:
      (liveContent.notIncluded && liveContent.notIncluded.length > 0
        ? liveContent.notIncluded
        : null) ||
      override.notIncluded || [
        'International Flights',
        'Travel Insurance',
        'Personal Expenses (shopping, extra meals)',
      ],
    highlights:
      (liveContent.highlights && liveContent.highlights.length > 0
        ? liveContent.highlights
        : null) ||
      override.highlights || [
        `Sunrise & Golden Hour Views in ${city}`,
        'Handpicked Boutique Accommodation',
        'Authentic Local Culinary Experiences',
        'Private Guided Cultural & Nature Excursions',
        'Flexible Leisure Time for Personal Discovery',
      ],
    reviews: override.reviews || DEFAULT_REVIEWS,
    relatedSlugs: override.relatedSlugs || [
      'kyoto-a-tranquil-escape',
      'phuket-a-serene-beach-getaway',
    ],
  };
});

const PACKAGES_BY_SLUG = Object.fromEntries(
  ALL_PACKAGES.map((pkg) => [pkg.slug, pkg])
);

/**
 * Returns full package details for a given slug, falling back to Kyoto if unknown.
 */
export function getPackageBySlug(slug) {
  return PACKAGES_BY_SLUG[slug] || PACKAGES_BY_SLUG['kyoto-a-tranquil-escape'];
}

/**
 * Returns related packages for the "Explore more like this" section.
 */
export function getRelatedPackages(slug) {
  const pkg = getPackageBySlug(slug);
  return pkg.relatedSlugs
    .map((relSlug) => PACKAGES_BY_SLUG[relSlug])
    .filter(Boolean);
}

export { ALL_PACKAGES };
