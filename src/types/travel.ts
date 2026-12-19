export type TravelScope = 'domestic' | 'international';

export type TravelCategory =
  | 'Family Holidays'
  | 'Honeymoon'
  | 'Adventure'
  | 'Beach Holidays'
  | 'Hill Stations'
  | 'Temple Tours'
  | 'Cultural Experiences'
  | 'Cruise Holidays'
  | 'Weekend Getaways';

export type ScenicTheme =
  | 'eastern-ghats'
  | 'temple-gopuram'
  | 'coastal-palm'
  | 'himalayan-peaks'
  | 'desert-palace'
  | 'tea-gardens'
  | 'tropical-lagoon'
  | 'alpine-lake'
  | 'island-cliff'
  | 'heritage-ruins'
  | 'waterfall-mist'
  | 'city-skyline'
  | 'sedan-profile'
  | 'suv-profile'
  | 'innova-profile'
  | 'tempo-profile';

export interface AttractionItem {
  name: string;
  location: string;
  description: string;
  theme: ScenicTheme;
  image?: string;
}

export interface LocalFoodItem {
  name: string;
  description: string;
  type: 'Vegetarian' | 'Coastal & Seafood' | 'Regional Specialty' | 'Street Food & Sweets';
}

export interface DayItineraryItem {
  day: number;
  title: string;
  placesCovered: string;
  activities: string[];
  travelInfo: string;
  meals: string;
  overnight: string;
  theme: ScenicTheme;
  image?: string;
  secondaryImage?: string;
  secondaryImageAlt?: string;
}

export interface Destination {
  slug: string;
  name: string;
  stateOrRegion: string;
  country: string;
  scope: TravelScope;
  tagline: string;
  overview: string;
  bestTime: string;
  suggestedDuration?: string;
  indicativeBudgetInr?: string;
  isOverviewOnly?: boolean;
  categories: TravelCategory[];
  heroImage?: string;
  scenicTheme: ScenicTheme;
  paletteSeed: number;
  attractions: AttractionItem[];
  thingsToDo: {
    title: string;
    category: string;
    detail: string;
  }[];
  travelHighlights?: {
    title: string;
    detail: string;
  }[];
  localFood: LocalFoodItem[];
  nearbySlugs: string[];
  dayItinerary?: {
    isPackageOutline: boolean;
    note: string;
    days: DayItineraryItem[];
  };
  featured?: boolean;
}

export interface HolidayPackage {
  slug: string;
  title: string;
  destinationName: string;
  destinationSlug: string;
  scope: TravelScope;
  regionLabel: string;
  durationLabel: string;
  nights: number;
  daysCount: number;
  categories: TravelCategory[];
  shortDescription: string;
  overview: string;
  verifiedPriceInr?: string;
  priceNote: string;
  heroImage?: string;
  cardImage?: string;
  scenicTheme: ScenicTheme;
  paletteSeed: number;
  highlights: string[];
  packageTiers?: string[];
  mealsAndStayNote: string;
  accommodationSummary?: string;
  accommodationDetails?: string[];
  collectionGroup?:
    | 'kerala-family-gateway'
    | 'south-india-getaways'
    | 'maldives-escapes'
    | 'malaysia-escapes'
    | 'bali-escapes';
  showHighlightsOnCard?: boolean;
  seasonalNote?: string;
  verificationNotes?: string[];
  houseboatExperience?: {
    title: string;
    subtitle: string;
    imageSrc?: string;
    features: string[];
    meals: {
      label: string;
      description: string;
    }[];
    acTimingLabel: string;
    acTiming: string;
  };
  gallery?: {
    imageSrc: string;
    title: string;
    caption?: string;
  }[];
  optionalActivities?: {
    title: string;
    subtitle?: string;
    imageSrc?: string;
    note: string;
    items: {
      name: string;
      price?: string;
    }[];
  };
  ferryInfo?: {
    title: string;
    description: string;
    optionsNote: string;
    confirmationNote: string;
    imageSrc?: string;
  };
  inclusions: string[];
  exclusions: string[];
  visaInfo?: string;
  importantInfo: string[];
  paymentPolicy: string;
  paymentPolicyPoints?: string[];
  cancellationPolicy: string;
  cancellationPolicyPoints?: string[];
  additionalTerms?: string[];
  seoTitle?: string;
  seoDescription?: string;
  whatsappMessage?: string;
  days: DayItineraryItem[];
  featured?: boolean;
}

export interface VehicleCategory {
  id: string;
  name: string;
  categoryLabel: string;
  seatingNote: string;
  description: string;
  idealFor: string;
  photo?: string;
  scenicTheme: ScenicTheme;
  tariff: {
    h4km40: string;
    h6km60: string;
    h8km80: string;
    h10km100: string;
    h12km120: string;
    outstationPerKm: string;
  };
}

export interface ExperienceItem {
  slug: string;
  title: string;
  categoryFilter?: TravelCategory;
  subtitle: string;
  description: string;
  photo?: string;
  scenicTheme: ScenicTheme;
  paletteSeed: number;
  recommendedSlugs: string[];
}
