const DESTINATIONS_DATA = {
  japan: {
    name: 'Japan',
    packages: [
      {
        title: 'Kyoto – A Tranquil Escape',
        location: 'Kyoto, Japan',
        duration: '7 Day 6 Night',
        price: '$799',
        image: '/images/pkg-kyoto.jpg',
        alt: 'Historic wooden pagoda and autumn maples in Kyoto',
      },
    ],
  },
  thailand: {
    name: 'Thailand',
    packages: [
      {
        title: 'Phuket – A Serene Beach Getaway',
        location: 'Phuket, Thailand',
        duration: '7 Day 6 Night',
        price: '$1199',
        image: '/images/pkg-phuket-beach.jpg',
        alt: 'Tropical beach in Phuket with turquoise Andaman water and longtail boat',
      },
    ],
  },
  indonesia: {
    name: 'Indonesia',
    packages: [
      {
        title: 'Bali – Island Escape',
        location: 'Bali, Indonesia',
        duration: '7 Day 6 Night',
        price: '$899',
        image: '/images/pkg-bali.jpg',
        alt: 'Emerald terraced hills and tropical palms in Bali',
      },
    ],
  },
  china: {
    name: 'China',
    packages: [
      {
        title: 'Zhangjiajie – A Majestic Getaway',
        location: 'Zhangjiajie, China',
        duration: '7 Day 6 Night',
        price: '$1549',
        image: '/images/pkg-zhangjiajie.jpg',
        alt: 'Zhangjiajie misty sandstone peaks and lush valley',
      },
    ],
  },
  spain: {
    name: 'Spain',
    packages: [
      {
        title: 'Barcelona – A Cultural Haven',
        location: 'Barcelona, Spain',
        duration: '7 Day 6 Night',
        price: '$869',
        image: '/images/pkg-barcelona-coast.jpg',
        alt: 'Sunlit Barcelona Mediterranean coastline with golden beach and palm trees',
      },
    ],
  },
  switzerland: {
    name: 'Switzerland',
    packages: [
      {
        title: 'Interlaken – A Mountain Paradise',
        location: 'Interlaken, Switzerland',
        duration: '7 Day 6 Night',
        price: '$999',
        image: '/images/pkg-interlaken.jpg',
        alt: 'Turquoise alpine lake and snow-capped mountain peaks in Interlaken, Switzerland',
      },
    ],
  },
  italy: {
    name: 'Italy',
    packages: [
      {
        title: 'Venice – A Luxurious Honeymoon Escape',
        location: 'Venice, Italy',
        duration: '7 Day 6 Night',
        price: '$1149',
        image: '/images/pkg-venice.jpg',
        alt: 'Grand Canal in Venice with historic palazzos and gondola at golden hour',
      },
    ],
  },
  france: {
    name: 'France',
    packages: [
      {
        title: 'Paris – A Luxurious Cultural Retreat',
        location: 'Paris, France',
        duration: '7 Day 6 Night',
        price: '$1549',
        image: '/images/pkg-paris.jpg',
        alt: 'Haussmann-style Parisian boulevard and Eiffel Tower at golden hour',
      },
    ],
  },
  greece: {
    name: 'Greece',
    packages: [
      {
        title: 'Santorini – Aegean Sunset Retreat',
        location: 'Santorini, Greece',
        duration: '6 Day 5 Night',
        price: '$1199',
        image: '/images/dest-greece.jpg',
        alt: 'Coastal cliffside architecture overlooking blue waters in Greece',
      },
    ],
  },
  norway: {
    name: 'Norway',
    packages: [
      {
        title: 'Norwegian Fjords – Nordic Horizon',
        location: 'Bergen, Norway',
        duration: '7 Day 6 Night',
        price: '$1599',
        image: '/images/dest-norway.jpg',
        alt: 'Dramatic fjord cliffs and calm water in Norway',
      },
    ],
  },
  brazil: {
    name: 'Brazil',
    packages: [
      {
        title: 'Rio de Janeiro – A Cultural Paradise',
        location: 'Rio de Janeiro, Brazil',
        duration: '7 Day 6 Night',
        price: '$789',
        image: '/images/dest-brazil.jpg',
        alt: 'Dramatic coastal mountains and bay in Brazil',
      },
    ],
  },
  canada: {
    name: 'Canada',
    packages: [
      {
        title: 'Banff – A Mountain Wonderland',
        location: 'Banff, Canada',
        duration: '7 Day 6 Night',
        price: '$1459',
        image: '/images/pkg-banff.jpg',
        alt: 'Turquoise Moraine Lake reflecting snow-dusted peaks and pine forests in Banff, Canada',
      },
    ],
  },
  mexico: {
    name: 'Mexico',
    packages: [
      {
        title: 'Cancún – An Adventurous Family Getaway',
        location: 'Cancún, Mexico',
        duration: '7 Day 6 Night',
        price: '$1399',
        image: '/images/pkg-cancun.jpg',
        alt: 'Turquoise Caribbean Sea and white sandy beach in Cancún, Mexico',
      },
    ],
  },
  usa: {
    name: 'USA',
    packages: [
      {
        title: 'Maui – A Tropical Wildlife Escape',
        location: 'Maui, Hawaii, USA',
        duration: '7 Day 6 Night',
        price: '$1999',
        image: '/images/pkg-maui-tropical.jpg',
        alt: 'Lush tropical coastline and palm trees in Maui, Hawaii',
      },
    ],
  },
  morocco: {
    name: 'Morocco',
    packages: [
      {
        title: 'Marrakech – A Cultural Oasis',
        location: 'Marrakech, Morocco',
        duration: '7 Day 6 Night',
        price: '$1099',
        image: '/images/dest-morocco.jpg',
        alt: 'Warm terracotta arches and sunlit courtyard in Morocco',
      },
    ],
  },
  kenya: {
    name: 'Kenya',
    packages: [
      {
        title: 'Maasai Mara – Safari Expedition',
        location: 'Maasai Mara, Kenya',
        duration: '7 Day 6 Night',
        price: '$1799',
        image: '/images/dest-kenya.jpg',
        alt: 'Golden savanna acacia trees at sunrise in Kenya',
      },
    ],
  },
  'south-africa': {
    name: 'South Africa',
    packages: [
      {
        title: 'Cape Town – A Luxurious Wildlife Escape',
        location: 'Cape Town, South Africa',
        duration: '7 Day 6 Night',
        price: '$859',
        image: '/images/dest-south-africa.jpg',
        alt: 'Coastal mountain peaks overlooking the ocean in South Africa',
      },
    ],
  },
  egypt: {
    name: 'Egypt',
    packages: [
      {
        title: 'Cairo & Nile – Timeless Wonders',
        location: 'Cairo, Egypt',
        duration: '7 Day 6 Night',
        price: '$1149',
        image: '/images/dest-egypt.jpg',
        alt: 'Ancient stone pyramids rising above desert sands in Egypt',
      },
    ],
  },
};

export default DESTINATIONS_DATA;
