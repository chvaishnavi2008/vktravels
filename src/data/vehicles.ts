import { VehicleCategory } from '../types/travel';

export const VEHICLE_FLEET: VehicleCategory[] = [
  {
    id: 'sedan',
    name: 'Sedan',
    categoryLabel: 'Compact Comfort',
    seatingNote: 'Seating capacity confirmed upon vehicle assignment',
    description:
      'Well-maintained air-conditioned sedans ideal for airport transfers, Tirupati local darshan circuits, business travel, and small family road trips.',
    idealFor: 'Couples, solo travellers, and city-to-city transfers',
    photo: '/assets/aistudio/image_b6f6b4f4.png',
    scenicTheme: 'sedan-profile',
    tariff: {
      h4km40: '₹999',
      h6km60: '₹1,699',
      h8km80: '₹1,999',
      h10km100: '₹2,400',
      h12km120: '₹2,700',
      outstationPerKm: '₹14',
    },
  },
  {
    id: 'xuv',
    name: 'XUV',
    categoryLabel: 'Spacious SUV',
    seatingNote: 'Seating capacity confirmed upon vehicle assignment',
    description:
      'Elevated ground clearance and generous cabin room built for hill-station ascents, highway touring, and family holidays with luggage.',
    idealFor: 'Hill stations, ghat drives, and family highway trips',
    photo: '/assets/aistudio/image_7cd93270.png',
    scenicTheme: 'suv-profile',
    tariff: {
      h4km40: '₹1,499',
      h6km60: '₹1,999',
      h8km80: '₹2,900',
      h10km100: '₹3,299',
      h12km120: '₹3,499',
      outstationPerKm: '₹18',
    },
  },
  {
    id: 'innova-tavera',
    name: 'Innova / Tavera',
    categoryLabel: 'Multi-Purpose Family Tourer',
    seatingNote: 'Seating capacity confirmed upon vehicle assignment',
    description:
      'Dependable multi-purpose vehicles suited for extended pilgrimages, South India temple circuits, and comfortable group highway journeys.',
    idealFor: 'Family pilgrimages and multi-city South India tours',
    photo: '/assets/aistudio/image_43dd8c44.png',
    scenicTheme: 'innova-profile',
    tariff: {
      h4km40: '₹1,750',
      h6km60: '₹2,499',
      h8km80: '₹3,200',
      h10km100: '₹3,500',
      h12km120: '₹3,800',
      outstationPerKm: '₹20',
    },
  },
  {
    id: 'innova-crysta',
    name: 'Innova Crysta',
    categoryLabel: 'Executive Touring MPV',
    seatingNote: 'Seating capacity confirmed upon vehicle assignment',
    description:
      'Refined ride suspension, plush interior seating, and quiet cabin acoustics for long-distance luxury road travel across Andhra Pradesh, Tamil Nadu, Kerala, and Karnataka.',
    idealFor: 'Executive travel, VIP family tours, and long outstation routes',
    photo: '/src/assets/images/fleet_innova_crysta_1797001242589.jpg',
    scenicTheme: 'innova-profile',
    tariff: {
      h4km40: '₹1,950',
      h6km60: '₹2,700',
      h8km80: '₹2,900',
      h10km100: '₹3,500',
      h12km120: '₹3,900',
      outstationPerKm: '₹22',
    },
  },
  {
    id: 'tempo-traveller',
    name: 'Tempo Traveller',
    categoryLabel: 'Group Coach',
    seatingNote: 'Seating configuration confirmed based on group size',
    description:
      'High-roof group travel coach with push-back seating and dedicated luggage space, keeping extended families, corporate teams, and pilgrimage groups travelling together.',
    idealFor: 'Large families, pilgrimage groups, and corporate retreats',
    photo: '/assets/aistudio/image_bf57a245.png',
    scenicTheme: 'tempo-profile',
    tariff: {
      h4km40: '₹2,200',
      h6km60: '₹2,500',
      h8km80: '₹3,999',
      h10km100: '₹4,500',
      h12km120: '₹4,900',
      outstationPerKm: '₹25',
    },
  },
];
