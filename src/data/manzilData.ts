export interface Agent {
  id: number;
  name: string;
  designation: string;
  phone: string;
  whatsapp: string;
  photoUrl: string | null;
  isSuperagent: boolean;
  agency?: string;
}

export interface Property {
  id: number;
  referenceNumber: string;
  title: string;
  slug: string;
  propertyFor: 'rent' | 'sale';
  propertyCategory: 'Residential' | 'Commercial';
  propertyType: 'Apartment' | 'Villa' | 'Townhouse' | 'Penthouse' | 'Office' | 'Land' | 'Duplex';
  community: string;
  governorate: 'Capital' | 'Muharraq' | 'Northern' | 'Central' | 'Southern';
  furnished: 'Furnished' | 'Semi-furnished' | 'Unfurnished';
  rentType?: 'inclusive' | 'exclusive';
  bedroom: number;
  bathroom: number;
  size: number;
  price: number;
  isFeatured: boolean;
  isRecent: boolean;
  verified: boolean;
  thumbnail: string;
  imagesCount: number;
  agent: Agent;
  highlights: string[];
}

export interface Project {
  id: number;
  developer: string;
  name: string;
  slug: string;
  location: string;
  governorate: string;
  priceFrom: number;
  handover: string;
  status: string;
  unitTypes: string[];
  image: string;
  description: string;
}

export interface Governorate {
  key: 'Capital' | 'Muharraq' | 'Northern' | 'Central' | 'Southern';
  name: string;
  areas: string[];
}

export interface Agency {
  id: number;
  name: string;
  specialty: string;
  areas: string;
  listingsCount: number;
  phone: string;
}

export const AGENTS: Agent[] = [
  {
    id: 7,
    name: 'Aisha Al-Dosari',
    designation: 'Senior Property Consultant',
    phone: '+97317004000',
    whatsapp: '97317004000',
    photoUrl: null,
    isSuperagent: false,
    agency: 'Manzil Advisory',
  },
  {
    id: 9,
    name: 'JENNIFER PAUL',
    designation: 'Property Agent',
    phone: '+97332159944',
    whatsapp: '97332159944',
    photoUrl: '/assets/manzil/agent-voj7abhjk4lvpbnq.webp',
    isSuperagent: false,
    agency: 'Property Locators',
  },
  {
    id: 12,
    name: 'JIM',
    designation: 'Property Agent',
    phone: '+97339000652',
    whatsapp: '97339000652',
    photoUrl: '/assets/manzil/agent-eitzhnvht1rkygwz.webp',
    isSuperagent: false,
    agency: 'Property Locators',
  },
  {
    id: 11,
    name: 'MAHESH DESILVA',
    designation: 'Property Agent',
    phone: '+97339137750',
    whatsapp: '97339137750',
    photoUrl: '/assets/manzil/agent-vxd4lgpe3vjykmug.webp',
    isSuperagent: true,
    agency: 'Property Locators',
  },
  {
    id: 13,
    name: 'NIKKI CARANTO',
    designation: 'Property Agent',
    phone: '+97339000137',
    whatsapp: '97339000137',
    photoUrl: '/assets/manzil/agent-ucknap02m9qmtq7h.webp',
    isSuperagent: false,
    agency: 'Property Locators',
  },
  {
    id: 15,
    name: 'PROPERTY LOCATORS',
    designation: 'Partner Agency',
    phone: '+97317720017',
    whatsapp: '97317720017',
    photoUrl: '/assets/manzil/agent-bfwnpdfnbylotwgx.webp',
    isSuperagent: true,
    agency: 'Property Locators',
  },
  {
    id: 10,
    name: 'SHEILA MCEWAN',
    designation: 'General Manager',
    phone: '+97336618591',
    whatsapp: '97336618591',
    photoUrl: '/assets/manzil/agent-ea28progkrwijazr.webp',
    isSuperagent: true,
    agency: 'Property Locators',
  },
  {
    id: 14,
    name: 'TRICIA AFRICANO',
    designation: 'Property Agent',
    phone: '+97339000582',
    whatsapp: '97339000582',
    photoUrl: '/assets/manzil/agent-r27rlbaj7ubcpotj.webp',
    isSuperagent: false,
    agency: 'Property Locators',
  },
];

const agentById = (id: number): Agent => AGENTS.find((a) => a.id === id) || AGENTS[0];

export const PROPERTIES: Property[] = [
  {
    id: 33,
    referenceNumber: 'SM/033',
    title: 'LUXURIOUS 3 BED + MAIDS - BALCONY - SEA VIEW',
    slug: 'luxurious-3-bed-maids-balcony-sea-view',
    propertyFor: 'rent',
    propertyCategory: 'Residential',
    propertyType: 'Apartment',
    community: 'Bahrain Bay',
    governorate: 'Capital',
    furnished: 'Furnished',
    rentType: 'exclusive',
    bedroom: 3,
    bathroom: 5,
    size: 280,
    price: 1800,
    isFeatured: true,
    isRecent: false,
    verified: true,
    thumbnail: '/assets/manzil/prop-zy3umzqxvfndg7dy.webp',
    imagesCount: 10,
    agent: agentById(10),
    highlights: ['Sea view', 'Maid room', 'Private balcony', 'Waterfront access'],
  },
  {
    id: 56,
    referenceNumber: 'TA/056',
    title: 'NEAR NAVY BASE | 3 HIGH | FURNISHED',
    slug: 'near-navy-base-3-high-furnished',
    propertyFor: 'rent',
    propertyCategory: 'Residential',
    propertyType: 'Apartment',
    community: 'Juffair',
    governorate: 'Capital',
    furnished: 'Furnished',
    rentType: 'exclusive',
    bedroom: 3,
    bathroom: 3,
    size: 185,
    price: 822,
    isFeatured: true,
    isRecent: false,
    verified: true,
    thumbnail: '/assets/manzil/prop-fpoqmkv6igv2lcin.webp',
    imagesCount: 9,
    agent: agentById(14),
    highlights: ['High floor', 'Near Navy Base', 'Fully furnished', 'Gym & pool'],
  },
  {
    id: 188,
    referenceNumber: 'SM/188',
    title: 'CONTEMPORARY FURNISHED VILLA - PRIVATE POOL',
    slug: 'contemporty-furnished-villa-private-pool',
    propertyFor: 'rent',
    propertyCategory: 'Residential',
    propertyType: 'Villa',
    community: 'Juffair',
    governorate: 'Capital',
    furnished: 'Furnished',
    rentType: 'inclusive',
    bedroom: 4,
    bathroom: 5,
    size: 300,
    price: 1500,
    isFeatured: true,
    isRecent: false,
    verified: true,
    thumbnail: '/assets/manzil/prop-plnky2oyxu4464bf.webp',
    imagesCount: 11,
    agent: agentById(10),
    highlights: ['Private pool', 'Inclusive EWA', 'Contemporary finish', 'Covered parking'],
  },
  {
    id: 115,
    referenceNumber: 'MD/115',
    title: 'SEA VIEW FANTASTIC NEW LISTING IN HARBOUR ROW',
    slug: 'sea-view-fantastic-new-listing-in-harbour-row',
    propertyFor: 'rent',
    propertyCategory: 'Residential',
    propertyType: 'Apartment',
    community: 'Bahrain Bay',
    governorate: 'Capital',
    furnished: 'Furnished',
    rentType: 'inclusive',
    bedroom: 2,
    bathroom: 3,
    size: 250,
    price: 2200,
    isFeatured: true,
    isRecent: false,
    verified: true,
    thumbnail: '/assets/manzil/prop-zzrytemy6kgtdeva.webp',
    imagesCount: 10,
    agent: agentById(11),
    highlights: ['Harbour Row', 'Panoramic sea view', 'Inclusive', 'Concierge'],
  },
  {
    id: 224,
    referenceNumber: 'SM/224',
    title: 'STUNNING 6 + 1 PRIVATE VILLA - DOUBLE GARAGE',
    slug: 'stunning-6-1-private-villa-double-garage',
    propertyFor: 'rent',
    propertyCategory: 'Residential',
    propertyType: 'Villa',
    community: 'Zinj',
    governorate: 'Capital',
    furnished: 'Furnished',
    rentType: 'exclusive',
    bedroom: 6,
    bathroom: 6,
    size: 700,
    price: 1400,
    isFeatured: true,
    isRecent: false,
    verified: true,
    thumbnail: '/assets/manzil/prop-328qilhnh0qd6d8u.webp',
    imagesCount: 14,
    agent: agentById(10),
    highlights: ['6 bedrooms + maid', 'Double garage', 'Large plot', 'Quiet residential street'],
  },
  {
    id: 244,
    referenceNumber: 'SM/244',
    title: 'EXQUISITE HOME WITH SMALL GARDEN AND PRIVATE POOL',
    slug: 'exquisite-home-with-small-garden-and-private-pool',
    propertyFor: 'rent',
    propertyCategory: 'Residential',
    propertyType: 'Villa',
    community: 'Zinj',
    governorate: 'Capital',
    furnished: 'Semi-furnished',
    rentType: 'exclusive',
    bedroom: 4,
    bathroom: 5,
    size: 400,
    price: 1000,
    isFeatured: true,
    isRecent: false,
    verified: true,
    thumbnail: '/assets/manzil/prop-nbfsqafyx9worguc.webp',
    imagesCount: 11,
    agent: agentById(10),
    highlights: ['Private garden', 'Private pool', 'Semi-furnished', 'Family compound'],
  },
  {
    id: 270,
    referenceNumber: 'PL/270',
    title: 'CONTEMPORARY FURNISHED | SPACIOUS | OPEN KITCHEN',
    slug: 'contemporary-furnishedspaciousopen-kitchen',
    propertyFor: 'rent',
    propertyCategory: 'Residential',
    propertyType: 'Apartment',
    community: 'Seef',
    governorate: 'Capital',
    furnished: 'Furnished',
    rentType: 'inclusive',
    bedroom: 1,
    bathroom: 2,
    size: 68,
    price: 370,
    isFeatured: false,
    isRecent: true,
    verified: true,
    thumbnail: '/assets/manzil/prop-p7omqnhmewvivqc5.webp',
    imagesCount: 10,
    agent: agentById(15),
    highlights: ['Walk to malls & offices', 'Open kitchen', 'Inclusive EWA', 'Seef District'],
  },
  {
    id: 74,
    referenceNumber: 'SM/074',
    title: 'FOUR BED VILLAS - BALCONY - GARDEN - FACILITIES',
    slug: 'four-bed-villas-balcony-garden-facilities',
    propertyFor: 'rent',
    propertyCategory: 'Residential',
    propertyType: 'Villa',
    community: 'Jasra',
    governorate: 'Northern',
    furnished: 'Semi-furnished',
    rentType: 'exclusive',
    bedroom: 4,
    bathroom: 5,
    size: 400,
    price: 1250,
    isFeatured: true,
    isRecent: true,
    verified: true,
    thumbnail: '/assets/manzil/prop-ltnaplzdkixpejls.webp',
    imagesCount: 9,
    agent: agentById(10),
    highlights: ['Near schools & causeway', 'Private garden', 'Balcony', 'Compound facilities'],
  },
  {
    id: 85,
    referenceNumber: 'MD/085',
    title: 'WE HAVE A FANTASTIC NEW LISTING IN FLOATING CITY',
    slug: 'we-have-a-fantastic-new-listing-in-floating-city',
    propertyFor: 'rent',
    propertyCategory: 'Residential',
    propertyType: 'Villa',
    community: 'Al Marsa Floating City',
    governorate: 'Muharraq',
    furnished: 'Furnished',
    rentType: 'exclusive',
    bedroom: 3,
    bathroom: 3,
    size: 400,
    price: 1100,
    isFeatured: true,
    isRecent: true,
    verified: true,
    thumbnail: '/assets/manzil/prop-pyxsuiwcyqqxv6c0.webp',
    imagesCount: 7,
    agent: agentById(11),
    highlights: ['Waterfront canal', 'Private jetty', 'Amwaj Islands', 'Furnished'],
  },
  {
    id: 10,
    referenceNumber: 'MZ/010',
    title: 'MODERN VILLA WITH PRIVATE POOL & GARDEN',
    slug: 'modern-villa-with-private-pool-garden',
    propertyFor: 'rent',
    propertyCategory: 'Residential',
    propertyType: 'Villa',
    community: 'Saar',
    governorate: 'Northern',
    furnished: 'Semi-furnished',
    rentType: 'exclusive',
    bedroom: 4,
    bathroom: 5,
    size: 400,
    price: 1300,
    isFeatured: false,
    isRecent: true,
    verified: true,
    thumbnail: '/assets/manzil/prop-txmw900rtod86t5w.webp',
    imagesCount: 11,
    agent: agentById(7),
    highlights: ['Near St Christopher School', 'Private pool', 'Lush garden', 'Saar'],
  },
  {
    id: 93,
    referenceNumber: 'JM/093',
    title: 'SEA VIEW | HUGE BALCONY | INCLUSIVE',
    slug: 'sea-view-huge-balcony-inclusive',
    propertyFor: 'rent',
    propertyCategory: 'Residential',
    propertyType: 'Apartment',
    community: 'Reef Island',
    governorate: 'Capital',
    furnished: 'Furnished',
    rentType: 'inclusive',
    bedroom: 1,
    bathroom: 2,
    size: 93,
    price: 650,
    isFeatured: true,
    isRecent: true,
    verified: true,
    thumbnail: '/assets/manzil/prop-8ibxjhc8fhmdvlcs.webp',
    imagesCount: 4,
    agent: agentById(12),
    highlights: ['Reef Island', 'Huge balcony', 'Sea view', 'Inclusive EWA'],
  },
  {
    id: 399,
    referenceNumber: 'JP/399',
    title: 'BRAND NEW | SPACIOUS | WALK-IN CLOSET | GARDEN',
    slug: 'brand-new-spacious-walk-in-closet-garden',
    propertyFor: 'rent',
    propertyCategory: 'Residential',
    propertyType: 'Villa',
    community: 'Saar',
    governorate: 'Northern',
    furnished: 'Semi-furnished',
    rentType: 'exclusive',
    bedroom: 5,
    bathroom: 7,
    size: 450,
    price: 1200,
    isFeatured: false,
    isRecent: true,
    verified: true,
    thumbnail: '/assets/manzil/prop-aeylqdzaz0hytn2a.webp',
    imagesCount: 10,
    agent: agentById(9),
    highlights: ['Brand new', 'Walk-in closet', 'Near schools in Saar', 'Private garden'],
  },
  {
    id: 47,
    referenceNumber: 'TA/008',
    title: 'DUPLEX | 3BEDROOMS | 3BATHROOMS+1GUEST TOILET',
    slug: 'duplex-3bedrooms-3bathrooms1guest-toilet',
    propertyFor: 'rent',
    propertyCategory: 'Residential',
    propertyType: 'Duplex',
    community: 'Juffair',
    governorate: 'Capital',
    furnished: 'Furnished',
    rentType: 'exclusive',
    bedroom: 3,
    bathroom: 4,
    size: 136,
    price: 700,
    isFeatured: true,
    isRecent: true,
    verified: true,
    thumbnail: '/assets/manzil/prop-gnhrxbedxkmmf4lm.webp',
    imagesCount: 8,
    agent: agentById(14),
    highlights: ['Duplex layout', 'Guest toilet', 'Furnished', 'Juffair'],
  },
  // Official Manzil Sale Listings
  {
    id: 319,
    referenceNumber: 'NC/319',
    title: 'MODERN | FURNISHED | FREEHOLD PROPERTY',
    slug: 'modern-furnished-freehold-property',
    propertyFor: 'sale',
    propertyCategory: 'Residential',
    propertyType: 'Apartment',
    community: 'Dilmunia Island',
    governorate: 'Muharraq',
    furnished: 'Furnished',
    bedroom: 1,
    bathroom: 2,
    size: 83,
    price: 50000,
    isFeatured: true,
    isRecent: false,
    verified: true,
    thumbnail: '/assets/manzil/prop-hsbdjf0xf1eo20ez.webp',
    imagesCount: 9,
    agent: agentById(13),
    highlights: ['Freehold', 'Modern interior', 'Dilmunia Island', 'Resort amenities'],
  },
  {
    id: 205,
    referenceNumber: 'NC/205',
    title: 'HIGH ROI UP TO 10% | PAYMENT PLAN | NAVY TENANT',
    slug: 'high-roi-up-to-10-payment-plan-navy-tenant-1',
    propertyFor: 'sale',
    propertyCategory: 'Residential',
    propertyType: 'Apartment',
    community: 'Juffair',
    governorate: 'Capital',
    furnished: 'Furnished',
    bedroom: 3,
    bathroom: 4,
    size: 150,
    price: 89000,
    isFeatured: true,
    isRecent: false,
    verified: true,
    thumbnail: '/assets/manzil/prop-byx3t4sfvjvpbxnb.webp',
    imagesCount: 11,
    agent: agentById(13),
    highlights: ['Up to 10% ROI', 'Payment plan', 'Leased investment', 'Juffair'],
  },
  {
    id: 332,
    referenceNumber: 'SM/332',
    title: 'CITY VIEW | FURNISHED | 2-BED WITH MAIDS ROOM',
    slug: 'city-view-furnished-2-bed-with-maids-room',
    propertyFor: 'sale',
    propertyCategory: 'Residential',
    propertyType: 'Apartment',
    community: 'Juffair',
    governorate: 'Capital',
    furnished: 'Furnished',
    bedroom: 2,
    bathroom: 3,
    size: 175,
    price: 100000,
    isFeatured: true,
    isRecent: false,
    verified: true,
    thumbnail: '/assets/manzil/prop-lzrevfrmgag8gztv.webp',
    imagesCount: 10,
    agent: agentById(10),
    highlights: ['City view', 'Maids room', 'Freehold', 'Furnished'],
  },
  {
    id: 281,
    referenceNumber: 'SM/281',
    title: 'DIRECT BEACH ACCESS - 2+1 VILLA - PRIVATE POOL',
    slug: 'direct-beach-access-21-villa-private-pool',
    propertyFor: 'sale',
    propertyCategory: 'Residential',
    propertyType: 'Villa',
    community: 'Amwaj Islands',
    governorate: 'Muharraq',
    furnished: 'Furnished',
    bedroom: 2,
    bathroom: 3,
    size: 205,
    price: 205000,
    isFeatured: true,
    isRecent: false,
    verified: true,
    thumbnail: '/assets/manzil/prop-tqyy1antuysncprv.webp',
    imagesCount: 5,
    agent: agentById(10),
    highlights: ['Direct beach access', 'Private pool', 'Amwaj Islands', 'Freehold'],
  },
  {
    id: 173,
    referenceNumber: 'SM/173',
    title: 'STUNNING THREE BEDROOM APARTMENT FOR SALE',
    slug: 'stunning-three-bedroom-apartment-for-sale',
    propertyFor: 'sale',
    propertyCategory: 'Residential',
    propertyType: 'Apartment',
    community: 'Bahrain Financial Harbour',
    governorate: 'Capital',
    furnished: 'Semi-furnished',
    bedroom: 3,
    bathroom: 4,
    size: 196,
    price: 240000,
    isFeatured: true,
    isRecent: false,
    verified: true,
    thumbnail: '/assets/manzil/prop-nx285cbm1v7w5tti.webp',
    imagesCount: 8,
    agent: agentById(10),
    highlights: ['Harbour view', 'Walk to work', 'Financial Harbour', 'Freehold'],
  },
  {
    id: 160,
    referenceNumber: 'MD/160',
    title: 'BACKYARD PARADISE / FANTASTIC NEW LISTING / RENOVATED',
    slug: 'backyard-paradisefantastic-new-listingrenovated',
    propertyFor: 'sale',
    propertyCategory: 'Residential',
    propertyType: 'Villa',
    community: 'Amwaj Islands',
    governorate: 'Muharraq',
    furnished: 'Semi-furnished',
    bedroom: 4,
    bathroom: 5,
    size: 400,
    price: 320000,
    isFeatured: true,
    isRecent: false,
    verified: true,
    thumbnail: '/assets/manzil/prop-eboillr2iiz4pq1h.webp',
    imagesCount: 10,
    agent: agentById(11),
    highlights: ['Newly renovated', 'Spacious backyard', 'Amwaj Islands', '4 bedrooms'],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 23,
    developer: 'Eagle Hills Diyar',
    name: 'Marassi Shores Residences',
    slug: 'marassi-shores-residences',
    location: 'Marassi, Diyar Al Muharraq',
    governorate: 'Muharraq',
    priceFrom: 185000,
    handover: 'Q4 2027',
    status: 'Off-plan',
    unitTypes: [
      '1 Bedroom Apartment',
      '2 Bedroom Apartment',
      '3 Bedroom Apartment',
      '4 Bedroom Penthouse',
    ],
    image: '/assets/manzil/prop-zy3umzqxvfndg7dy.webp',
    description:
      'Waterfront residences on the pristine coastline of Marassi Al Bahrain, offering direct boulevard and beachfront access within Diyar Al Muharraq.',
  },
];

export const GOVERNORATES: Governorate[] = [
  {
    key: 'Capital',
    name: 'Capital Governorate',
    areas: [
      'Adliya',
      'Al Salmaniya',
      'Bahrain Bay',
      'Bahrain Financial Harbour',
      'Diplomatic Area',
      'Exhibition Road',
      'Hoora',
      'Juffair',
      'Mahooz',
      'Manama',
      'Reef Island',
      'Sanabis',
      'Seef',
      'Segaya',
      'Um Al Hasam',
      'Zinj',
    ],
  },
  {
    key: 'Muharraq',
    name: 'Muharraq Governorate',
    areas: [
      'Al Marsa Floating City',
      'Amwaj Islands',
      'Arad',
      'Busaiteen',
      'Dilmunia Island',
      'Diyar Al Muharraq',
      'Galali',
      'Hidd',
      'Marassi, Diyar Al Muharraq',
      'Muharraq',
      'Samaheej',
      'Tala Island, Amwaj',
    ],
  },
  {
    key: 'Northern',
    name: 'Northern Governorate',
    areas: [
      'Barbar',
      'Bu Quwah',
      'Budaiya',
      'Hamad Town',
      'Hamala',
      'Janabiya',
      'Jannusan',
      'Jasra',
      'Saar',
      'Sehla',
    ],
  },
  {
    key: 'Central',
    name: 'Central Governorate',
    areas: ['Isa Town', 'Salmabad', 'Sanad', 'Saraya', 'Sitra', 'Tubli'],
  },
  {
    key: 'Southern',
    name: 'Southern Governorate',
    areas: ['Durrat Al Bahrain', 'Riffa', 'Riffa Views', 'Zallaq'],
  },
];

export const ALL_LOCATIONS: string[] = Array.from(
  new Set(GOVERNORATES.flatMap((g) => g.areas))
).sort();

export const PROPERTY_TYPES: Array<{
  type: 'Apartment' | 'Villa' | 'Townhouse' | 'Penthouse' | 'Office' | 'Land';
  label: string;
  arLabel: string;
  category: 'Residential' | 'Commercial';
}> = [
  { type: 'Apartment', label: 'Apartment', arLabel: 'شقة', category: 'Residential' },
  { type: 'Villa', label: 'Villa', arLabel: 'فيلا', category: 'Residential' },
  { type: 'Townhouse', label: 'Townhouse', arLabel: 'تاون هاوس', category: 'Residential' },
  { type: 'Penthouse', label: 'Penthouse', arLabel: 'بنتهاوس', category: 'Residential' },
  { type: 'Office', label: 'Office', arLabel: 'مكتب', category: 'Commercial' },
  { type: 'Land', label: 'Land', arLabel: 'أرض', category: 'Commercial' },
];

export const AGENCIES: Agency[] = [
  {
    id: 1,
    name: 'Property Locators',
    specialty: 'Luxury Villas, Waterfront Apartments & Investments',
    areas: 'Bahrain Bay · Seef · Juffair · Amwaj Islands · Saar',
    listingsCount: 194,
    phone: '+97317720017',
  },
  {
    id: 2,
    name: 'Manzil Advisory',
    specialty: 'Residential Compounds & Corporate Leasing',
    areas: 'Saar · Jasra · Janabiya · Reef Island',
    listingsCount: 86,
    phone: '+97317004000',
  },
  {
    id: 3,
    name: 'Eagle Hills Diyar Partners',
    specialty: 'Off-Plan & Waterfront Developments',
    areas: 'Marassi · Diyar Al Muharraq · Dilmunia Island',
    listingsCount: 62,
    phone: '+97317720017',
  },
  {
    id: 4,
    name: 'Harbour Realty Bahrain',
    specialty: 'Financial District & Commercial Spaces',
    areas: 'Bahrain Financial Harbour · Diplomatic Area · Seef',
    listingsCount: 44,
    phone: '+97339137750',
  },
  {
    id: 5,
    name: 'Island Homes Realty',
    specialty: 'Freehold Island Villas & Marina Residences',
    areas: 'Amwaj Islands · Al Marsa Floating City · Durrat Al Bahrain',
    listingsCount: 36,
    phone: '+97336618591',
  },
];

export const AI_SUGGESTED_PROMPTS = [
  '3 bed villa near schools in Saar',
  'Apartment in Seef, walk to work',
];

export const BASE_LIVE_LISTINGS_COUNT = 422;

export function parseManzilAiQuery(
  query: string,
  allProperties: Property[]
): { matched: Property[]; summary: string } {
  const q = query.toLowerCase().trim();
  if (!q) return { matched: allProperties, summary: '' };

  const bedMatch = q.match(/(\d+)\s*(?:bed|bedroom|br|bhk)/);
  const bedsMin = bedMatch ? parseInt(bedMatch[1], 10) : null;

  const priceMatch = q.match(/(?:under|below|max|budget)?\s*(\d[\d,]*)\s*(?:bhd|bd)?/);
  const explicitBudget =
    q.includes('bhd') || q.includes('budget') || q.includes('under')
      ? priceMatch
        ? parseInt(priceMatch[1].replace(/,/g, ''), 10)
        : null
      : null;

  const wantsBuy = /\b(buy|sale|freehold|invest|roi|purchase)\b/.test(q);
  const wantsRent = /\b(rent|lease|month|inclusive)\b/.test(q);
  const wantsVilla = /\b(villa|house|home|garden|pool|compound)\b/.test(q);
  const wantsApt = /\b(apartment|flat|studio|walk to work|seef|harbour|balcony)\b/.test(q);
  const wantsSchools = /\b(school|schools|family|kids)\b/.test(q);
  const wantsWalkToWork = /\b(walk|work|office|financial|commute)\b/.test(q);

  const matchedAreas = ALL_LOCATIONS.filter((loc) =>
    q.includes(loc.toLowerCase().split(',')[0])
  );

  const scored = allProperties
    .map((p) => {
      let score = 0;
      const hay = `${p.title} ${p.community} ${p.governorate} ${p.propertyType} ${p.furnished} ${p.highlights.join(' ')}`.toLowerCase();

      if (matchedAreas.length > 0) {
        if (matchedAreas.some((a) => p.community.toLowerCase().includes(a.toLowerCase().split(',')[0]))) {
          score += 35;
        } else {
          score -= 10;
        }
      }

      if (wantsBuy && p.propertyFor === 'sale') score += 20;
      if (wantsRent && p.propertyFor === 'rent') score += 20;

      if (wantsVilla && p.propertyType === 'Villa') score += 22;
      if (wantsApt && (p.propertyType === 'Apartment' || p.propertyType === 'Duplex')) score += 22;

      if (bedsMin !== null) {
        if (p.bedroom === bedsMin) score += 25;
        else if (p.bedroom >= bedsMin) score += 12;
        else score -= 12;
      }

      if (explicitBudget !== null && p.price <= explicitBudget) score += 15;

      if (wantsSchools && (p.community === 'Saar' || p.community === 'Jasra' || p.bedroom >= 3)) {
        score += 18;
      }
      if (
        wantsWalkToWork &&
        (p.community === 'Seef' ||
          p.community === 'Bahrain Financial Harbour' ||
          p.community === 'Bahrain Bay')
      ) {
        score += 20;
      }

      const tokens = q.split(/\s+/).filter((t) => t.length > 2);
      for (const t of tokens) {
        if (hay.includes(t)) score += 6;
      }

      return { p, score };
    })
    .filter((item) => item.score > 10)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.p);

  const finalResults = scored.length > 0 ? scored : allProperties.slice(0, 6);
  const parts: string[] = [];
  if (bedsMin) parts.push(`${bedsMin}+ beds`);
  if (wantsVilla) parts.push('Villas');
  else if (wantsApt) parts.push('Apartments');
  if (matchedAreas.length) parts.push(matchedAreas.join(', '));
  if (wantsSchools) parts.push('Near schools');
  if (wantsWalkToWork) parts.push('Close to business hubs');

  return {
    matched: finalResults,
    summary:
      parts.length > 0
        ? `Manzil AI matched ${finalResults.length} homes (${parts.join(' · ')})`
        : `Manzil AI found ${finalResults.length} lifestyle matches`,
  };
}
