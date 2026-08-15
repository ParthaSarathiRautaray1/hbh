import type { NavLink, Feature } from '@/types';

/**
 * Central place for all restaurant business information.
 * Replace these placeholder values with the real restaurant details.
 */
export const site = {
  name: 'Hyderabadi Biryani House',
  shortName: 'HBH',
  tagline: 'The Royal Taste of Hyderabad',
  description:
    'Authentic dum-cooked Hyderabadi biryani, succulent kebabs, and royal Nizami cuisine served in an immersive fine-dining setting.',
  url: 'https://hyderabadi-biryani-house.vercel.app',

  // --- Contact -------------------------------------------------------------
  phone: '+91 98765 43210',
  phoneHref: 'tel:+919876543210',
  whatsapp: '919078859867', // digits only, country code first
  email: 'hello@biryanihouse.example',

  address: {
    line1: '12-3-456, Royal Plaza',
    line2: 'Banjara Hills, Road No. 12',
    city: 'Hyderabad',
    state: 'Telangana',
    zip: '500034',
    country: 'India',
  },

  // --- In-restaurant ordering ----------------------------------------------
  // Table QR codes point at `<url>/order?table=<n>`; the order is sent to the
  // WhatsApp number above, so no backend is involved.
  order: {
    currency: '₹',
    /** GST on restaurant food service in India (5%, no input tax credit). */
    gstRate: 0.05,
  },

  // Used for the embedded Google Map (place query). No API key required.
  mapQuery: 'Banjara Hills, Hyderabad, Telangana',

  hours: [
    { day: 'Monday – Thursday', time: '12:00 PM – 11:00 PM' },
    { day: 'Friday – Saturday', time: '12:00 PM – 12:30 AM' },
    { day: 'Sunday', time: '11:00 AM – 11:00 PM' },
  ],

  social: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    youtube: 'https://youtube.com',
    zomato: 'https://zomato.com',
  },

  owner: {
    name: 'Mohammed Akram Khan',
    title: 'Founder & Head Chef',
    avatar:
      'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=600&q=80',
  },
} as const;

export const navLinks: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit', href: '#location' },
  { label: 'Contact', href: '#contact' },
];

export const whyChooseUs: Feature[] = [
  {
    id: 'dum',
    title: 'Authentic Dum Cooking',
    description:
      'Sealed handis slow-cooked over coal for hours, locking in every drop of royal flavour the traditional Nizami way.',
    icon: 'GiCookingPot',
  },
  {
    id: 'spices',
    title: 'Hand-Ground Spices',
    description:
      'A secret blend of 21 spices, sourced and ground fresh in-house every morning for an unmistakable aroma.',
    icon: 'GiHotSpices',
  },
  {
    id: 'rice',
    title: 'Aged Basmati Rice',
    description:
      'Only long-grain basmati aged for two years, so every grain stays separate, fragrant, and perfectly fluffy.',
    icon: 'GiRiceCooker',
  },
  {
    id: 'heritage',
    title: 'A 30-Year Legacy',
    description:
      'Three generations of master chefs preserving recipes passed down from the royal kitchens of Hyderabad.',
    icon: 'GiCrown',
  },
  {
    id: 'fresh',
    title: 'Farm-Fresh Daily',
    description:
      'Meat and produce sourced fresh each morning from trusted local farms — never frozen, never compromised.',
    icon: 'GiHerbsBundle',
  },
  {
    id: 'hospitality',
    title: 'Nizami Hospitality',
    description:
      'Warm, attentive service that treats every guest like royalty, in an ambience fit for a Nizam.',
    icon: 'GiPartyPopper',
  },
];
