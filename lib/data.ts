// Shared data for Franic Villa Properties.
// All listings are ILLUSTRATIVE category examples, not confirmed listings —
// the homepage says so, and every listing shows "Price on enquiry".
// No prices, availability or property facts are invented here.

export type Category = 'residential' | 'commercial' | 'investment';

export type Property = {
  id: string;
  title: string;
  // Category id — matches an entry in the store's categories list, which the
  // admin can rename or extend. Labels are resolved with labelForCategory.
  category: string;
  location: 'redhill' | 'kiambu' | 'nairobi' | 'all';
  locationLabel: string;
  purpose: 'buy' | 'invest';
  tag: string;
  description: string;
  image: string;
  images: string[];
  priceNote: string;
  illustrative: boolean;
};

export type CategoryItem = {
  id: string;
  label: string;
};

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  area: string;
};

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  text: string;
  date: string;
};

export type Agent = {
  id: string;
  name: string;
  role: string;
  phone: string;
  photo: string;
  bio: string;
};

export type SiteContent = {
  heroHeadline: string;
  heroCopy: string;
  phone: string;
  phoneHref: string;
  email: string;
  instagram: string;
  location: string;
  faqs: FaqItem[];
  whyPoints: WhyPoint[];
  siteName: string;
  tagline: string;
  footerNote: string;
  enquiryEmail: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type WhyPoint = {
  title: string;
  text: string;
};

export type Enquiry = {
  id: string;
  name: string;
  contact: string;
  message: string;
  propertyId: string | null;
  propertyTitle: string | null;
  date: string;
  read: boolean;
};

export type StoreData = {
  properties: Property[];
  site: SiteContent;
  enquiries: Enquiry[];
  categories: CategoryItem[];
  testimonials: Testimonial[];
  posts: BlogPost[];
  agents: Agent[];
};

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=82`;

export const CATEGORY_LABELS: Record<Category, string> = {
  residential: 'Residential',
  commercial: 'Commercial',
  investment: 'Investment',
};

// Resolve a category id to its current label from the admin-managed list,
// falling back to the seed labels and then the id itself.
export function labelForCategory(categories: CategoryItem[], id: string): string {
  return (
    categories.find((c) => c.id === id)?.label ??
    (CATEGORY_LABELS as Record<string, string>)[id] ??
    id
  );
}

export const seedCategories: CategoryItem[] = [
  { id: 'residential', label: 'Residential' },
  { id: 'commercial', label: 'Commercial' },
  { id: 'investment', label: 'Investment' },
];

export const CATEGORY_COPY: Record<
  Category,
  { title: string; subtitle: string; intro: string; image: string }
> = {
  residential: {
    title: 'A place to call yours.',
    subtitle: 'Find a home that fits your life.',
    intro:
      'Residential opportunities for individuals and families — a setting that feels like yours, with guidance at every step.',
    image: img('photo-1600607687939-ce8a6c25118c'),
  },
  commercial: {
    title: 'Room to do more.',
    subtitle: 'Explore spaces for business.',
    intro:
      'Commercial spaces for businesses ready for their next chapter — locations and layouts to talk through with our team.',
    image: img('photo-1497366754035-f200968a6e72'),
  },
  investment: {
    title: 'Think beyond today.',
    subtitle: 'Consider property opportunities.',
    intro:
      'Investment opportunities to consider with your goals and priorities in mind — no promises, no pressure, just a clear conversation.',
    image: img('photo-1500382017468-9049fed747ef'),
  },
};

export const seedProperties: Property[] = [
  {
    id: 'p1',
    title: 'Room for a new beginning',
    category: 'residential',
    location: 'redhill',
    locationLabel: 'Redhill, Kiambu',
    purpose: 'buy',
    tag: 'Residential',
    description:
      'Explore residential opportunities and find a setting that feels like yours.',
    image: img('photo-1600607687939-ce8a6c25118c'),
    images: [
      img('photo-1600607687939-ce8a6c25118c'),
      img('photo-1600566753086-00f18fb6b3ea'),
      img('photo-1600607687920-4e2a09cf159d'),
    ],
    priceNote: 'Price on enquiry',
    illustrative: true,
  },
  {
    id: 'p2',
    title: 'Space for business to grow',
    category: 'commercial',
    location: 'all',
    locationLabel: 'Explore locations',
    purpose: 'buy',
    tag: 'Commercial',
    description:
      'Discover commercial property possibilities aligned with your next chapter.',
    image: img('photo-1486406146926-c627a92ad1ab'),
    images: [
      img('photo-1486406146926-c627a92ad1ab'),
      img('photo-1497366754035-f200968a6e72'),
      img('photo-1497366811353-6870744d04b2'),
    ],
    priceNote: 'Price on enquiry',
    illustrative: true,
  },
  {
    id: 'p3',
    title: 'See the opportunity ahead',
    category: 'investment',
    location: 'redhill',
    locationLabel: 'Redhill, Kiambu',
    purpose: 'invest',
    tag: 'Investment',
    description:
      'Talk through property options with your goals and priorities in mind.',
    image: img('photo-1500382017468-9049fed747ef'),
    images: [
      img('photo-1500382017468-9049fed747ef'),
      img('photo-1500076656116-558758c991c1'),
      img('photo-1464146072230-91cabc968266'),
    ],
    priceNote: 'Price on enquiry',
    illustrative: true,
  },
  {
    id: 'p4',
    title: 'A quiet corner to call home',
    category: 'residential',
    location: 'kiambu',
    locationLabel: 'Kiambu',
    purpose: 'buy',
    tag: 'Residential',
    description:
      'A calm residential setting to explore — talk with our team about what home means to you.',
    image: img('photo-1600585154340-be6161a56a0c'),
    images: [
      img('photo-1600585154340-be6161a56a0c'),
      img('photo-1600047509807-ba8f99d2cdde'),
      img('photo-1600210492486-724fe5c67fb0'),
    ],
    priceNote: 'Price on enquiry',
    illustrative: true,
  },
  {
    id: 'p5',
    title: 'A storefront with room to grow',
    category: 'commercial',
    location: 'nairobi',
    locationLabel: 'Nairobi',
    purpose: 'buy',
    tag: 'Commercial',
    description:
      'Commercial space to consider for a business finding its footing — locations to talk through together.',
    image: img('photo-1441986300917-64674bd600d8'),
    images: [
      img('photo-1441986300917-64674bd600d8'),
      img('photo-1555529669-e69e7aa0ba9a'),
      img('photo-1567401893414-76b7b1e5a7a5'),
    ],
    priceNote: 'Price on enquiry',
    illustrative: true,
  },
  {
    id: 'p6',
    title: 'Land with a longer view',
    category: 'investment',
    location: 'redhill',
    locationLabel: 'Redhill, Kiambu',
    purpose: 'invest',
    tag: 'Investment',
    description:
      'An investment opportunity to weigh carefully — consider it with your long-term plans in mind.',
    image: img('photo-1500382017468-9049fed747ef'),
    images: [
      img('photo-1500382017468-9049fed747ef'),
      img('photo-1472214103451-9374bd1c798e'),
      img('photo-1500382017468-9049fed747ef'),
    ],
    priceNote: 'Price on enquiry',
    illustrative: true,
  },
];

export const seedFaqs: FaqItem[] = [
  {
    question: 'How do I confirm availability?',
    answer:
      'Availability and property details are confirmed directly with our team. Send an enquiry or call us and we will talk through what is available.',
  },
  {
    question: 'Why do listings show “Price on enquiry”?',
    answer:
      'Listings are illustrative category examples. Prices are confirmed directly with our team when you enquire about a property.',
  },
  {
    question: 'Which locations do you cover?',
    answer:
      'Our focus is Redhill, Kiambu, with opportunities in Kiambu and Nairobi to explore. Speak with our team about locations that suit your plans.',
  },
  {
    question: 'How do I start?',
    answer:
      'Start with a conversation — call us or send an enquiry and tell us what you are looking for. We will help you take the next step.',
  },
  {
    question: 'Can you help with investment property?',
    answer:
      'Yes. We help investors consider opportunities with their goals and priorities in mind — without promises, pressure or one-size-fits-all answers.',
  },
];

export const seedWhyPoints: WhyPoint[] = [
  {
    title: 'Thoughtful guidance',
    text: 'Guidance at every step, focused on what matters to you.',
  },
  {
    title: 'Clear communication',
    text: 'Clear communication from the first conversation to your next step.',
  },
  {
    title: 'No pressure',
    text: 'No promises, pressure or one-size-fits-all answers.',
  },
  {
    title: 'Local focus',
    text: 'A familiar focus on Redhill, Kiambu, and the places around it.',
  },
];

export const seedSite: SiteContent = {
  heroHeadline: 'Find a property that moves you forward.',
  heroCopy:
    'Discover residential, commercial and investment opportunities with thoughtful guidance at every step.',
  phone: '0728 072 090',
  phoneHref: 'tel:0728072090',
  email: 'franicvillaproperties@gmail.com',
  instagram: 'https://www.instagram.com/franicvillaproperties/',
  location: 'Redhill, Kiambu',
  faqs: seedFaqs,
  whyPoints: seedWhyPoints,
  siteName: 'Franic Villa Properties',
  tagline: 'Property, with purpose.',
  footerNote: 'Thoughtful guidance for your next property decision.',
  enquiryEmail: 'franicvillaproperties@gmail.com',
};

export const seedStore: StoreData = {
  properties: seedProperties,
  site: seedSite,
  enquiries: [],
  categories: seedCategories,
  testimonials: [],
  posts: [],
  agents: [],
};
