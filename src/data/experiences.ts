import { ExperienceItem, ScenicTheme } from '../types/travel';
import galleryHampiStoneChariotImg from '../assets/images/gallery_hampi_stone_chariot.webp';
import galleryUdaipurLakePalacesImg from '../assets/images/gallery_udaipur_lake_palaces.webp';

export const TRAVEL_EXPERIENCES: ExperienceItem[] = [
  {
    slug: 'hill-stations',
    title: 'Hill Stations',
    categoryFilter: 'Hill Stations',
    subtitle: 'Misty valleys, tea slopes & alpine air',
    description:
      'Escape the plains into cool forested ridges from Araku Valley, Ooty, and Munnar to Shimla, Manali, and Nuwara Eliya.',
    photo: '/assets/aistudio/image_1150768d.png',
    scenicTheme: 'eastern-ghats',
    paletteSeed: 1,
    recommendedSlugs: ['araku-valley', 'ooty', 'munnar', 'kodaikanal', 'manali'],
  },
  {
    slug: 'beaches',
    title: 'Beaches',
    categoryFilter: 'Beach Holidays',
    subtitle: 'Coral lagoons, crescent bays & golden shores',
    description:
      'Sunlit coastal getaways spanning Andaman’s white sands, Goa’s coves, Varkala cliffs, Bali, and the Maldives.',
    photo: '/assets/aistudio/image_b35a842f.png',
    scenicTheme: 'tropical-lagoon',
    paletteSeed: 5,
    recommendedSlugs: ['andaman', 'baga', 'palolem', 'varkala', 'maldives'],
  },
  {
    slug: 'historical-places',
    title: 'Historical Places',
    categoryFilter: 'Cultural Experiences',
    subtitle: 'Citadels, stone ruins & royal palaces',
    description:
      'Walk through centuries of living stone architecture across Hampi, Jaipur, Udaipur, Agra, Delhi, and Sri Lanka.',
    photo: '/assets/aistudio/image_8c876223.png',
    scenicTheme: 'heritage-ruins',
    paletteSeed: 22,
    recommendedSlugs: ['hampi', 'jaipur', 'udaipur', 'agra', 'mysore'],
  },
  {
    slug: 'temple-spiritual',
    title: 'Temple & Spiritual Tourism',
    categoryFilter: 'Temple Tours',
    subtitle: 'Sacred hill shrines & timeless ghats',
    description:
      'Thoughtfully paced pilgrimage journeys rooted in Tirupati and extending to Rameswaram, Madurai, Varanasi, Kedarnath, and Pashupatinath.',
    photo: '/assets/aistudio/image_45c75e3a.png',
    scenicTheme: 'temple-gopuram',
    paletteSeed: 2,
    recommendedSlugs: ['tirupati', 'rameswaram', 'madurai', 'varanasi', 'nepal'],
  },
  {
    slug: 'adventure-tourism',
    title: 'Adventure Tourism',
    categoryFilter: 'Adventure',
    subtitle: 'High passes, canyons & island waters',
    description:
      'Road expeditions and active trails across Ladakh, Spiti, Gandikota canyon, Rishikesh rapids, and Dubai red dunes.',
    photo: '/assets/aistudio/image_19de0005.png',
    scenicTheme: 'himalayan-peaks',
    paletteSeed: 25,
    recommendedSlugs: ['leh', 'spiti', 'gandikota', 'rishikesh', 'dubai'],
  },
  {
    slug: 'wildlife-national-parks',
    title: 'Wildlife & National Parks',
    categoryFilter: 'Adventure',
    subtitle: 'Forested reserves & grassland safaris',
    description:
      'Explore biodiversity corridors from Periyar and Wayanad in the Western Ghats to Assam, Madhya Pradesh, and Chitwan.',
    photo: '/assets/aistudio/image_ae8fbc99.png',
    scenicTheme: 'waterfall-mist',
    paletteSeed: 28,
    recommendedSlugs: ['kerala', 'wayanad', 'assam', 'madhya-pradesh', 'nepal'],
  },
  {
    slug: 'waterfalls',
    title: 'Waterfalls',
    categoryFilter: 'Weekend Getaways',
    subtitle: 'Rainforest cascades & misty gorges',
    description:
      'Witness roaring monsoon and post-monsoon falls at Dudhsagar, Cherrapunji’s Nohkalikai, Katiki in Araku, and Talakona near Tirupati.',
    scenicTheme: 'waterfall-mist',
    paletteSeed: 31,
    recommendedSlugs: ['dudhsagar-falls', 'cherrapunji', 'araku-valley', 'tirupati', 'wayanad'],
  },
  {
    slug: 'heritage-and-culture',
    title: 'Heritage & Culture',
    categoryFilter: 'Cultural Experiences',
    subtitle: 'Living crafts, festivals & culinary lanes',
    description:
      'Immerse in classical traditions across Fort Kochi, Madurai, Jaipur, Varanasi, Kathmandu Valley, and Kandy.',
    scenicTheme: 'desert-palace',
    paletteSeed: 33,
    recommendedSlugs: ['kochi', 'madurai', 'jaipur', 'sri-lanka', 'nepal'],
  },
  {
    slug: 'honeymoon-destinations',
    title: 'Honeymoon Destinations',
    categoryFilter: 'Honeymoon',
    subtitle: 'Private villas, houseboats & quiet bays',
    description:
      'Intimate, unhurried itineraries in Kerala backwaters, Bali, Maldives, Udaipur, Andaman, and Kashmir.',
    scenicTheme: 'island-cliff',
    paletteSeed: 7,
    recommendedSlugs: ['kerala', 'bali', 'maldives', 'udaipur', 'andaman'],
  },
  {
    slug: 'family-holidays',
    title: 'Family Holidays',
    categoryFilter: 'Family Holidays',
    subtitle: 'Multi-generational comfort & seamless pacing',
    description:
      'Balanced sightseeing, comfortable private vehicles, and kid-friendly parks across Singapore, Malaysia, Ooty, Kerala, and Tirupati.',
    scenicTheme: 'city-skyline',
    paletteSeed: 6,
    recommendedSlugs: ['singapore', 'malaysia', 'kerala', 'ooty', 'tirupati'],
  },
  {
    slug: 'weekend-getaways',
    title: 'Weekend Getaways',
    categoryFilter: 'Weekend Getaways',
    subtitle: 'Refreshing 2–3 day road & rail breaks',
    description:
      'Short escapes from Tirupati, Chennai, Bengaluru, and Visakhapatnam to Coorg, Pondicherry, Gandikota, Araku, and Chikmagalur.',
    scenicTheme: 'eastern-ghats',
    paletteSeed: 35,
    recommendedSlugs: ['araku-valley', 'gandikota', 'coorg', 'chikmagalur', 'tirupati'],
  },
  {
    slug: 'cruise-holidays',
    title: 'Cruise Holidays',
    categoryFilter: 'Cruise Holidays',
    subtitle: 'Backwater houseboats, river dinners & ferries',
    description:
      'Glide across Alleppey canals, Singapore River, Dubai Marina dhows, and Andaman inter-island catamarans.',
    scenicTheme: 'coastal-palm',
    paletteSeed: 3,
    recommendedSlugs: ['alleppey', 'kerala', 'andaman', 'singapore', 'dubai'],
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  location: string;
  category: 'Indian Destinations' | 'International Destinations' | 'Beaches' | 'Mountains' | 'Heritage' | 'Culture' | 'Nature & Wildlife';
  slug: string;
  photo?: string;
  scenicTheme: ScenicTheme;
  paletteSeed: number;
  caption: string;
}

export const TRAVEL_GALLERY: GalleryItem[] = [
  {
    id: 'gal-hero',
    title: 'Sacred Dawn over South Indian Hills',
    location: 'Andhra Pradesh',
    category: 'Indian Destinations',
    slug: 'tirupati',
    photo: '/assets/aistudio/image_67cb7efd.png',
    scenicTheme: 'temple-gopuram',
    paletteSeed: 2,
    caption: 'Editorial travel scene depicting morning mist across forested temple hills.',
  },
  {
    id: 'gal-araku',
    title: 'Eastern Ghats Coffee Terraces',
    location: 'Araku Valley, Andhra Pradesh',
    category: 'Mountains',
    slug: 'araku-valley',
    photo: '/src/assets/images/dest_araku_valley_1797001241262.jpg',
    scenicTheme: 'eastern-ghats',
    paletteSeed: 1,
    caption: 'Golden sunbeams breaking across terraced Eastern Ghats plantations.',
  },
  {
    id: 'gal-kerala',
    title: 'Twilight on Vembanad Backwaters',
    location: 'Alleppey, Kerala',
    category: 'Nature & Wildlife',
    slug: 'kerala',
    photo: '/src/assets/images/dest_kerala_backwaters_1797001242919.jpg',
    scenicTheme: 'coastal-palm',
    paletteSeed: 3,
    caption: 'Traditional wooden kettuvallam drifting beside palm-fringed canals.',
  },
  {
    id: 'gal-singapore',
    title: 'Marina Bay & Supertree Lights',
    location: 'Singapore',
    category: 'International Destinations',
    slug: 'singapore',
    photo: '/src/assets/images/dest_singapore_skyline_1797001240527.jpg',
    scenicTheme: 'city-skyline',
    paletteSeed: 6,
    caption: 'Illuminated waterfront skyline and Gardens by the Bay at twilight.',
  },
  {
    id: 'gal-bali',
    title: 'Uluwatu Cliff & Indian Ocean Swells',
    location: 'Bali, Indonesia',
    category: 'Beaches',
    slug: 'bali',
    photo: '/src/assets/images/dest_bali_coast_1797001241830.jpg',
    scenicTheme: 'island-cliff',
    paletteSeed: 7,
    caption: 'Dramatic coastal headland overlooking turquoise Balinese surf.',
  },
  {
    id: 'gal-hampi',
    title: 'Vijayanagara Stone Chariot Horizon',
    location: 'Hampi, Karnataka',
    category: 'Heritage',
    slug: 'hampi',
    photo: galleryHampiStoneChariotImg,
    scenicTheme: 'heritage-ruins',
    paletteSeed: 24,
    caption: 'Artistic editorial illustration of boulder-strewn temple monuments.',
  },
  {
    id: 'gal-udaipur',
    title: 'Aravalli Lake & Sandstone Palaces',
    location: 'Udaipur, Rajasthan',
    category: 'Culture',
    slug: 'udaipur',
    photo: galleryUdaipurLakePalacesImg,
    scenicTheme: 'desert-palace',
    paletteSeed: 26,
    caption: 'Artistic editorial plate celebrating Rajputana lakefront architecture.',
  },
  {
    id: 'gal-ladakh',
    title: 'High Trans-Himalayan Passes',
    location: 'Pangong Lake, Ladakh',
    category: 'Mountains',
    slug: 'pangong-lake',
    scenicTheme: 'alpine-lake',
    paletteSeed: 29,
    caption: 'Artistic editorial plate capturing cobalt alpine waters and snow peaks.',
  },
  {
    id: 'gal-andaman',
    title: 'Coral Reef Shallows & White Sands',
    location: 'Andaman Islands',
    category: 'Beaches',
    slug: 'andaman',
    scenicTheme: 'tropical-lagoon',
    paletteSeed: 5,
    caption: 'Artistic editorial plate depicting turquoise Bay of Bengal lagoons.',
  },
];
