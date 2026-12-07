export const IMAGES = {
  logo: '/images/logo.png',
  casinoHall: '/images/casino-hall.jpg',
  casinoTable: '/images/casino-table.jpg',
  casinoFlyer: '/images/casino-flyer.jpg',
  islandFlyer: '/images/island-flyer.jpg',
  islandScuba: '/images/island-scuba.png',
  jetCarBridge: '/images/jetcar-bridge.jpg',
  jetCarWater: '/images/jetcar-water.jpg',
  parasailing: '/images/parasailing.png',
  jetski: '/images/jetski.png',
};

export const CONTACT = {
  phone: '+919250611284',
  phoneDisplay: '+91 92506 11284',
  whatsapp: 'https://wa.me/919250611284',
  whatsappMessage:
    "https://wa.me/919250611284?text=Hi%20Royal%20Goa%20Adventures%2C%20I%27d%20like%20to%20book%20a%20package.",
};

export interface CasinoPackage {
  slug: string;
  name: string;
  price: number;
  otc: number | null;
  tag?: string;
  desc: string;
  highlight?: boolean;
}

export const PACKAGES: CasinoPackage[] = [
  {
    slug: 'signature-2000',
    name: 'Signature',
    price: 2000,
    otc: 2000,
    tag: 'Most booked',
    desc: 'Our headline deal. Unlimited food, unlimited drinks and live entertainment, with double the on-table credit you get walking in yourself.',
    highlight: true,
  },
  {
    slug: 'diamond-10000',
    name: 'Diamond',
    price: 10000,
    otc: 13000,
    desc: 'The high-roller table. Premium floor access and unlimited drinks through the night.',
  },
  {
    slug: 'diamond-7000',
    name: 'Diamond 7K',
    price: 7000,
    otc: 10000,
    desc: 'Diamond benefits at a lighter buy-in, with unlimited drinks included.',
  },
  {
    slug: 'emerald-couple',
    name: 'Emerald Couple',
    price: 6000,
    otc: 3000,
    desc: 'Built for two. One entry, one table, one very good night in Goa.',
  },
  {
    slug: 'emerald-stag',
    name: 'Emerald Stag',
    price: 3000,
    otc: 2000,
    desc: 'The group entry. Ideal for friends arriving together.',
  },
  {
    slug: 'ruby-stag',
    name: 'Ruby Stag',
    price: 2000,
    otc: 1000,
    desc: 'The lightest casino entry, with food and drinks as per house terms.',
  },
  {
    slug: 'youth-1000',
    name: 'Youth',
    price: 1000,
    otc: null,
    desc: 'Food and non-alcoholic beverages included. Valid ID required at entry.',
  },
];

export interface Volume {
  id: string;
  title: string;
  roman: string;
  price: number;
  otc: number | null;
  note: string;
  deck: string;
  binding: string;
  inclusions: string[];
  color: string;
  foil: string;
  photo: string;
}

export const VOLUMES: Volume[] = [
  {
    id: 'signature-2000',
    title: 'Signature',
    roman: 'I',
    price: 2000,
    otc: 2000,
    note: 'Precise value, translated into a night at the tables.',
    deck: 'The headline ₹2,000 entry, with double the on-table credit you get walking up to the casino counter yourself.',
    binding: 'Ultramarine cloth · copper foil',
    inclusions: ['Unlimited food', 'Unlimited drinks', 'Live entertainment', '₹2,000 on-table credit'],
    color: '#182a43',
    foil: '#c87046',
    photo: IMAGES.casinoHall,
  },
  {
    id: 'diamond-10000',
    title: 'Diamond',
    roman: 'II',
    price: 10000,
    otc: 13000,
    note: 'The high table, held with deliberation.',
    deck: 'The highest tier we book. Premium floor access, unlimited drinks through the night and ₹13,000 of on-table credit.',
    binding: 'Cobalt cloth · silver foil',
    inclusions: ['₹13,000 on-table credit', 'Unlimited drinks', 'Premium floor access'],
    color: '#1537a1',
    foil: '#dbe8f1',
    photo: IMAGES.casinoTable,
  },
  {
    id: 'diamond-7000',
    title: 'Diamond 7K',
    roman: 'III',
    price: 7000,
    otc: 10000,
    note: 'Diamond benefits, a lighter buy-in.',
    deck: 'All the Diamond treatment at ₹7,000, with ₹10,000 of on-table credit and unlimited drinks included.',
    binding: 'Burnt-orange cloth · antique-gold foil',
    inclusions: ['₹10,000 on-table credit', 'Unlimited drinks', 'Diamond benefits'],
    color: '#c24d24',
    foil: '#efc16d',
    photo: IMAGES.casinoFlyer,
  },
  {
    id: 'emerald-couple',
    title: 'Emerald Couple',
    roman: 'IV',
    price: 6000,
    otc: 3000,
    note: 'One table, two people, one long night.',
    deck: 'Built for two. A single couple entry at ₹6,000 with ₹3,000 of on-table credit to share between you.',
    binding: 'Emerald cloth · sage foil',
    inclusions: ['₹3,000 on-table credit', 'Entry for two', 'Food & drinks as per house terms'],
    color: '#1f5c47',
    foil: '#d9e6c8',
    photo: IMAGES.casinoHall,
  },
  {
    id: 'emerald-stag',
    title: 'Emerald Stag',
    roman: 'V',
    price: 3000,
    otc: 2000,
    note: 'The group entry, arriving together.',
    deck: 'The stag tier. ₹3,000 per entry with ₹2,000 of on-table credit, ideal for friends who arrive as a group.',
    binding: 'Forest cloth · straw foil',
    inclusions: ['₹2,000 on-table credit', 'Group entry', 'Food & drinks as per house terms'],
    color: '#2f6b4f',
    foil: '#e8d9a8',
    photo: IMAGES.casinoTable,
  },
  {
    id: 'ruby-stag',
    title: 'Ruby Stag',
    roman: 'VI',
    price: 2000,
    otc: 1000,
    note: 'The lightest way onto the floor.',
    deck: 'A ₹2,000 stag entry with ₹1,000 of on-table credit, food and drinks as per house terms.',
    binding: 'Ruby cloth · rose foil',
    inclusions: ['₹1,000 on-table credit', 'Food & drinks as per house terms', 'Live entertainment'],
    color: '#c83222',
    foil: '#efb0aa',
    photo: IMAGES.casinoFlyer,
  },
  {
    id: 'youth-1000',
    title: 'Youth',
    roman: 'VII',
    price: 1000,
    otc: null,
    note: 'Food, soft drinks and the floor, at ₹1,000.',
    deck: 'The ₹1,000 youth package with food and non-alcoholic beverages included. Valid photo ID required at entry.',
    binding: 'Sky cloth · bone foil',
    inclusions: ['Food included', 'Non-alcoholic beverages', 'Valid photo ID required'],
    color: '#78a7bd',
    foil: '#e4e7e5',
    photo: IMAGES.casinoHall,
  },
];

export const ISLAND_INCLUSIONS = [
  'Scuba diving, 25–30 minutes, with training and instructor guidance',
  'Complimentary GoPro underwater video',
  'Parasailing with a complimentary water dip',
  'Jet ski, banana ride, bumper ride and speed boat',
  'Complimentary snorkelling and sea swimming with life jacket',
  'Breakfast and lunch, veg and non-veg',
  'Soft drinks and mineral water through the day',
  'Free pickup and drop: Baga, Calangute, Candolim, Arpora',
  'Boat sightseeing, changing rooms and washroom facilities',
];

export const JET_SESSIONS = [
  { value: '15', label: '15 min', duration: '15 minutes', price: 6000, slug: 'jetcar-15' },
  { value: '30', label: '30 min', duration: '30 minutes', price: 10000, slug: 'jetcar-30' },
  { value: '60', label: '60 min', duration: '60 minutes', price: 15000, slug: 'jetcar-60' },
];

export const FAQS = [
  {
    q: 'What exactly is on-table credit (OTC)?',
    a: 'On-table credit is chips loaded for play at the tables. Book through us and the same ₹2,000 package carries ₹2,000 of OTC instead of the ₹1,000 you get at the casino counter.',
  },
  {
    q: 'Is the package price higher when I book with you?',
    a: 'No. The package price stays the same. You simply receive more on-table credit and our assistance with entry and seating.',
  },
  {
    q: 'Do I need to book in advance?',
    a: 'Yes. Casino entries, Grand Island seats and Jet Car slots are limited and fill quickly in season. Advance booking is strongly recommended.',
  },
  {
    q: 'Can non-swimmers do the scuba diving?',
    a: "Beginners and non-swimmers can be taken in, subject to the instructor's assessment, medical requirements and sea conditions on the day.",
  },
  {
    q: 'What is included in the Grand Island combo?',
    a: 'Six activities, scuba diving with a GoPro video, snorkelling, breakfast and lunch, soft drinks, and pickup and drop from Baga, Calangute, Candolim and Arpora.',
  },
  {
    q: 'How do I confirm my booking?',
    a: 'Send your request through the booking form or WhatsApp. We confirm availability, share the payment details and send your confirmation on WhatsApp.',
  },
];

export const BOOKING_OPTIONS = [
  { value: 'casino-signature-2000', label: 'Atlantiz Casino · Signature ₹2,000' },
  { value: 'casino-diamond-10000', label: 'Atlantiz Casino · Diamond ₹10,000' },
  { value: 'casino-diamond-7000', label: 'Atlantiz Casino · Diamond ₹7,000' },
  { value: 'casino-emerald-couple', label: 'Atlantiz Casino · Emerald Couple ₹6,000' },
  { value: 'casino-emerald-stag', label: 'Atlantiz Casino · Emerald Stag ₹3,000' },
  { value: 'casino-ruby-stag', label: 'Atlantiz Casino · Ruby Stag ₹2,000' },
  { value: 'casino-youth-1000', label: 'Atlantiz Casino · Youth ₹1,000' },
  { value: 'island-combo', label: 'Grand Island Combo · ₹1,700 per person' },
  { value: 'jetcar-15', label: 'Jet Car · 15 minutes ₹6,000' },
  { value: 'jetcar-30', label: 'Jet Car · 30 minutes ₹10,000' },
  { value: 'jetcar-60', label: 'Jet Car · 60 minutes ₹15,000' },
  { value: 'custom', label: 'Custom trip / something else' },
];

export const BOOKING_STEPS = [
  'Send your request with the package and date you want.',
  'We check availability and confirm the price on WhatsApp.',
  'Pay only after your booking is confirmed by our team.',
];

export const GALLERY = [
  { photo: IMAGES.casinoHall, alt: 'The Atlantiz Casino floor with chandeliers and green tables' },
  { photo: IMAGES.parasailing, alt: 'Parasailing above the turquoise water off the Goa coast' },
  { photo: IMAGES.casinoTable, alt: 'Placing chips on a roulette table at Atlantiz Casino' },
  { photo: IMAGES.jetski, alt: 'A jet ski cutting through the water near the Goa coastline' },
];

export const COMPARE_ROWS = [
  { label: 'Package price', direct: '₹2,000', us: '₹2,000' },
  { label: 'On-table credit', direct: '₹1,000', us: '₹2,000', gold: true },
  { label: 'Extra credit', direct: null, us: '+₹1,000', gold: true },
  { label: 'Unlimited food', direct: 'Included', us: 'Included' },
  { label: 'Unlimited drinks', direct: 'Included', us: 'Included' },
  { label: 'Entertainment', direct: 'Included', us: 'Included' },
];

export const NAV_ITEMS = [
  { key: 'navCasino', hash: 'casino' },
  { key: 'navIsland', hash: 'island' },
  { key: 'navJetCar', hash: 'jetcar' },
  { key: 'navFaq', hash: 'faq' },
];

export const formatINR = (n: number) => `₹${Number(n).toLocaleString('en-IN')}`;

export const normalizePackage = (slug: string | null) => {
  if (!slug) return '';
  if (slug === 'island-combo') return 'island-combo';
  if (slug.startsWith('jetcar-')) return slug;
  const value = `casino-${slug}`;
  return BOOKING_OPTIONS.some((o) => o.value === value) ? value : '';
};
