export type ServiceCategory = 'Hair Services' | 'Beauty Services' | 'Special Occasions';

export interface SalonService {
  id: string;
  name: string;
  category: ServiceCategory;
  description: string;
  image: string;
  imageAlt: string;
}

export type GalleryCategory =
  | 'All'
  | 'Salon Interior'
  | 'Hair Styling'
  | 'Haircuts'
  | 'Beauty Treatments'
  | 'Bridal & Occasions'
  | 'Grooming';

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  categories: Exclude<GalleryCategory, 'All'>[];
  alt: string;
}

export const BUSINESS_INFO = {
  name: 'VARAD SALON',
  tagline: 'The Luxury Hair & Beauty Studio',
  addressLine1: 'Shop No. 3-4-5, Sanmitra Colony,',
  addressLine2: 'Nirala Bazar, Chhatrapati Sambhajinagar,',
  addressLine3: 'Maharashtra 431001, India',
  fullAddress:
    'Shop No. 3-4-5, Sanmitra Colony, Nirala Bazar, Chhatrapati Sambhajinagar, Maharashtra 431001, India',
  phoneDisplay: '+91 86695 15192',
  phoneHref: 'tel:+918669515192',
  whatsappNumber: '918669515192',
  whatsappHref: 'https://wa.me/918669515192',
  hoursDisplay: '9:00 AM – 9:00 PM',
  hoursNote: 'Hours subject to verification with the salon',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Varad+Salon+Shop+No+3-4-5+Sanmitra+Colony+Nirala+Bazar+Chhatrapati+Sambhajinagar+Maharashtra+431001',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Varad%20Salon%20Sanmitra%20Colony%20Nirala%20Bazar%20Chhatrapati%20Sambhajinagar%20431001&t=&z=16&ie=UTF8&iwloc=&output=embed',
  googleReviewsUrl:
    'https://www.google.com/search?q=Varad+Salon+Nirala+Bazar+Chhatrapati+Sambhajinagar+reviews',
} as const;

export const SALON_IMAGES = {
  receptionPanorama: '/assets/aistudio/Screenshot_20261213_193246_862fc394.jpg',
  washZone: '/assets/aistudio/Screenshot_20261213_193220_1ebe2642.jpg',
  lorealTreatmentBar: '/assets/aistudio/Screenshot_20261213_193255_e6036227.jpg',
  haircutFloor: '/assets/aistudio/Screenshot_20261213_193235_6ece2881.jpg',
  stylingFloorPanorama: '/assets/aistudio/Screenshot_20261213_193228_6e8a8079.jpg',
  stylistsAtWork: '/assets/aistudio/Screenshot_20261213_193147_2222e28c.jpg',
  symmetricalStudio: '/assets/aistudio/Screenshot_20261213_193308_052a68af.jpg',
  receptionDesk: '/assets/aistudio/Screenshot_20261213_193158_fe877b27.jpg',
  storefrontExterior: '/assets/aistudio/Screenshot_20261213_193208_32424a3a.jpg',
} as const;

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'Hair Services',
  'Beauty Services',
  'Special Occasions',
];

export const SALON_SERVICES: SalonService[] = [
  // Hair Services
  {
    id: 'haircut',
    name: 'Haircut',
    category: 'Hair Services',
    description:
      'Precision cuts and reshaping tailored to your facial structure, hair density, and everyday styling routine.',
    image: SALON_IMAGES.haircutFloor,
    imageAlt: 'Varad Salon haircut and grooming floor with full-length mirrors and styling chairs',
  },
  {
    id: 'hair-styling',
    name: 'Hair Styling',
    category: 'Hair Services',
    description:
      'Polished blowouts, soft waves, sleek straightening, and structured finishes designed for lasting hold.',
    image: SALON_IMAGES.stylistsAtWork,
    imageAlt: 'Stylists working at Varad Salon styling stations under warm geometric lighting',
  },
  {
    id: 'hair-wash',
    name: 'Hair Wash',
    category: 'Hair Services',
    description:
      'Relaxing scalp cleanse and conditioning rinse performed at our reclined leather wash lounge.',
    image: SALON_IMAGES.washZone,
    imageAlt: 'Reclined quilted leather hair wash stations at Varad Salon',
  },
  {
    id: 'hair-spa',
    name: 'Hair Spa',
    category: 'Hair Services',
    description:
      'Restorative hydration and nourishment rituals focused on scalp comfort, softness, and natural shine.',
    image: SALON_IMAGES.lorealTreatmentBar,
    imageAlt: 'Curved hair care treatment bar and wash lounge at Varad Salon',
  },
  {
    id: 'hair-colour',
    name: 'Hair Colour',
    category: 'Hair Services',
    description:
      'Customized root touch-ups, global colour, and dimensional tones curated with salon-grade colour care.',
    image: SALON_IMAGES.stylingFloorPanorama,
    imageAlt: 'Varad Salon main floor featuring professional hair colour and care displays',
  },
  {
    id: 'hair-treatments',
    name: 'Hair Treatments',
    category: 'Hair Services',
    description:
      'Targeted smoothing, bond care, and strength-restoring rituals for dry, frizzy, or treated hair.',
    image: SALON_IMAGES.symmetricalStudio,
    imageAlt: 'Varad Salon architectural styling floor and treatment lounge',
  },

  // Beauty Services
  {
    id: 'facial',
    name: 'Facial',
    category: 'Beauty Services',
    description:
      'Multi-step facial sessions designed to cleanse, soothe, and refresh tired skin with attentive care.',
    image: SALON_IMAGES.receptionPanorama,
    imageAlt: 'Varad Salon calm reception and studio interior in Nirala Bazar',
  },
  {
    id: 'cleanup',
    name: 'Cleanup',
    category: 'Beauty Services',
    description:
      'Gentle pore-refining cleansing and exfoliation to maintain balanced, clear everyday skin.',
    image: SALON_IMAGES.receptionDesk,
    imageAlt: 'Varad Salon welcoming reception desk and waiting lounge',
  },
  {
    id: 'skincare',
    name: 'Skincare',
    category: 'Beauty Services',
    description:
      'Personalized skin maintenance sessions supporting hydration, texture clarity, and barrier comfort.',
    image: SALON_IMAGES.lorealTreatmentBar,
    imageAlt: 'Backlit care shelves and treatment station inside Varad Salon',
  },
  {
    id: 'manicure',
    name: 'Manicure',
    category: 'Beauty Services',
    description:
      'Neat nail shaping, cuticle grooming, gentle hand exfoliation, and clean polish finishing.',
    image: SALON_IMAGES.washZone,
    imageAlt: 'Quiet lounge seating inside Varad Salon',
  },
  {
    id: 'pedicure',
    name: 'Pedicure',
    category: 'Beauty Services',
    description:
      'Comforting foot soak, exfoliation, nail shaping, and restorative care for well-groomed feet.',
    image: SALON_IMAGES.symmetricalStudio,
    imageAlt: 'Spacious Varad Salon floor with plush seating',
  },

  // Special Occasions
  {
    id: 'bridal-makeup',
    name: 'Bridal Makeup',
    category: 'Special Occasions',
    description:
      'Thoughtfully planned bridal makeup and consultation tailored to your attire, lighting, and ceremony schedule.',
    image: SALON_IMAGES.receptionPanorama,
    imageAlt: 'Varad Salon luxury interior and private consultation space',
  },
  {
    id: 'party-makeup',
    name: 'Party Makeup',
    category: 'Special Occasions',
    description:
      'Refined evening, engagement, and festive makeup crafted for comfortable wear and camera poise.',
    image: SALON_IMAGES.stylingFloorPanorama,
    imageAlt: 'Bright illuminated styling floor at Varad Salon',
  },
  {
    id: 'occasion-styling',
    name: 'Occasion Styling',
    category: 'Special Occasions',
    description:
      'Complete occasion hair styling, draping support, and finishing touches for weddings and family celebrations.',
    image: SALON_IMAGES.stylistsAtWork,
    imageAlt: 'Stylists preparing hair styling at Varad Salon mirrors',
  },
];

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Salon Interior',
  'Hair Styling',
  'Haircuts',
  'Beauty Treatments',
  'Bridal & Occasions',
  'Grooming',
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'reception-panorama',
    src: SALON_IMAGES.receptionPanorama,
    title: 'Reception & Signature Lounge',
    caption: 'Illuminated Varad emblem, fluted timber wall, and welcoming lounge seating.',
    categories: ['Salon Interior', 'Bridal & Occasions'],
    alt: 'Panoramic view of Varad Salon reception desk, logo wall, and sofa lounge',
  },
  {
    id: 'styling-floor-panorama',
    src: SALON_IMAGES.stylingFloorPanorama,
    title: 'Main Styling Floor',
    caption: 'Expansive styling stations paired with curated professional hair care displays.',
    categories: ['Salon Interior', 'Hair Styling'],
    alt: 'Main styling floor at Varad Salon with tan leather chairs and product shelves',
  },
  {
    id: 'haircut-floor',
    src: SALON_IMAGES.haircutFloor,
    title: 'Precision Haircut & Grooming Bay',
    caption: 'Full-length architectural mirrors and ergonomic chairs along our grooming aisle.',
    categories: ['Haircuts', 'Grooming', 'Salon Interior'],
    alt: 'Client seated in grooming chair in front of tall mirror at Varad Salon',
  },
  {
    id: 'stylists-at-work',
    src: SALON_IMAGES.stylistsAtWork,
    title: 'In-Studio Hair Styling',
    caption: 'Dedicated styling sessions under crisp geometric illumination.',
    categories: ['Hair Styling', 'Grooming', 'Bridal & Occasions'],
    alt: 'Salon stylists attending to clients on the Varad Salon floor',
  },
  {
    id: 'wash-zone',
    src: SALON_IMAGES.washZone,
    title: 'Hair Wash & Spa Zone',
    caption: 'Three quilted leather shampoo stations designed for quiet relaxation.',
    categories: ['Beauty Treatments', 'Salon Interior'],
    alt: 'Three quilted brown leather shampoo and hair spa stations at Varad Salon',
  },
  {
    id: 'loreal-treatment-bar',
    src: SALON_IMAGES.lorealTreatmentBar,
    title: 'Professional Treatment & Care Bar',
    caption: 'Curated salon formulations for hair spa, colour care, and restorative rituals.',
    categories: ['Beauty Treatments', 'Hair Styling', 'Salon Interior'],
    alt: 'Curved backlit product and treatment bar flanked by wash stations at Varad Salon',
  },
  {
    id: 'symmetrical-studio',
    src: SALON_IMAGES.symmetricalStudio,
    title: 'Architectural Salon Floor',
    caption: 'Balanced natural movement between styling chairs, retail shelves, and the wash lounge.',
    categories: ['Salon Interior', 'Haircuts'],
    alt: 'Symmetrical wide view of Varad Salon interior floor and mirrors',
  },
  {
    id: 'reception-desk',
    src: SALON_IMAGES.receptionDesk,
    title: 'Front Desk & Guest Lounge',
    caption: 'Warm hospitality from arrival to consultation at Sanmitra Colony.',
    categories: ['Salon Interior', 'Bridal & Occasions'],
    alt: 'Varad Salon front reception desk and grey waiting lounge sofas',
  },
  {
    id: 'storefront-exterior',
    src: SALON_IMAGES.storefrontExterior,
    title: 'Nirala Bazar Storefront',
    caption: 'Varad Salon — Shop No. 3-4-5, Sanmitra Colony, Chhatrapati Sambhajinagar.',
    categories: ['Salon Interior'],
    alt: 'Exterior storefront of Varad Salon The Luxury in Nirala Bazar',
  },
];

export interface TimeSlotOption {
  label: string;
  value24h: string;
}

export const TIME_SLOTS: TimeSlotOption[] = [
  { label: '09:00 AM', value24h: '09:00' },
  { label: '09:30 AM', value24h: '09:30' },
  { label: '10:00 AM', value24h: '10:00' },
  { label: '10:30 AM', value24h: '10:30' },
  { label: '11:00 AM', value24h: '11:00' },
  { label: '11:30 AM', value24h: '11:30' },
  { label: '12:00 PM', value24h: '12:00' },
  { label: '12:30 PM', value24h: '12:30' },
  { label: '01:00 PM', value24h: '13:00' },
  { label: '01:30 PM', value24h: '13:30' },
  { label: '02:00 PM', value24h: '14:00' },
  { label: '02:30 PM', value24h: '14:30' },
  { label: '03:00 PM', value24h: '15:00' },
  { label: '03:30 PM', value24h: '15:30' },
  { label: '04:00 PM', value24h: '16:00' },
  { label: '04:30 PM', value24h: '16:30' },
  { label: '05:00 PM', value24h: '17:00' },
  { label: '05:30 PM', value24h: '17:30' },
  { label: '06:00 PM', value24h: '18:00' },
  { label: '06:30 PM', value24h: '18:30' },
  { label: '07:00 PM', value24h: '19:00' },
  { label: '07:30 PM', value24h: '19:30' },
  { label: '08:00 PM', value24h: '20:00' },
  { label: '08:30 PM', value24h: '20:30' },
];
