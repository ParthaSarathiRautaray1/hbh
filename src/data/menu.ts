import type { MenuItem, MenuCategory, SignatureDish } from '@/types';

/** Ordered list of categories used to build the filter chips. */
export const menuCategories: MenuCategory[] = [
  'Biryani',
  'Starters',
  'Curries',
  'Breads',
  'Desserts',
  'Beverages',
];

// Width defaults to 460 — right-sized for the menu thumbnails. Larger sections
// (signature cards, today's special) pass an explicit wider value.
const img = (id: string, w = 460, q = 80) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export const menu: MenuItem[] = [
  // --- Biryani -------------------------------------------------------------
  {
    id: 'b1',
    name: 'Hyderabadi Mutton Dum Biryani',
    description:
      'Tender mutton layered with aged basmati, saffron, and 21 spices, sealed and dum-cooked over coal.',
    price: 420,
    category: 'Biryani',
    image: img('photo-1563379091339-03b21ab4a4f8'),
    tags: ['Bestseller', "Chef's Pick"],
    isVeg: false,
    spiceLevel: 2,
  },
  {
    id: 'b2',
    name: 'Chicken Dum Biryani',
    description:
      'Juicy chicken marinated in yogurt and spices, slow-cooked with fragrant long-grain rice.',
    price: 340,
    category: 'Biryani',
    image: img('photo-1599043513900-ed6fe01d3833'),
    tags: ['Bestseller'],
    isVeg: false,
    spiceLevel: 2,
  },
  {
    id: 'b3',
    name: 'Royal Veg Dum Biryani',
    description:
      'Garden vegetables, paneer, and cashews layered with saffron rice and caramelised onions.',
    price: 280,
    category: 'Biryani',
    image: img('photo-1631452180519-c014fe946bc7'),
    isVeg: true,
    spiceLevel: 1,
  },
  {
    id: 'b4',
    name: 'Prawn Biryani',
    description:
      'Plump coastal prawns tossed in a coconut-spice masala and layered with basmati.',
    price: 460,
    category: 'Biryani',
    image: img('photo-1633945274405-b6c8069047b0'),
    tags: ["Chef's Pick"],
    isVeg: false,
    spiceLevel: 3,
  },

  // --- Starters ------------------------------------------------------------
  {
    id: 's1',
    name: 'Murgh Malai Kebab',
    description: 'Creamy, melt-in-the-mouth chicken kebabs kissed by the tandoor.',
    price: 320,
    category: 'Starters',
    image: img('photo-1599487488170-d11ec9c172f0'),
    tags: ['Bestseller'],
    isVeg: false,
    spiceLevel: 1,
  },
  {
    id: 's2',
    name: 'Tangdi Kebab',
    description: 'Chicken drumsticks marinated overnight in a fiery Hyderabadi masala.',
    price: 300,
    category: 'Starters',
    image: img('photo-1610057099431-d73a1c9d2f2f'),
    isVeg: false,
    spiceLevel: 2,
  },
  {
    id: 's3',
    name: 'Paneer Tikka',
    description: 'Char-grilled cottage cheese cubes with bell peppers and smoked spices.',
    price: 260,
    category: 'Starters',
    image: img('photo-1567188040759-fb8a883dc6d8'),
    isVeg: true,
    spiceLevel: 1,
  },
  {
    id: 's4',
    name: 'Mirchi Ka Salan Bites',
    description: 'Crisp stuffed chillies in a tangy peanut-sesame gravy.',
    price: 220,
    category: 'Starters',
    image: img('photo-1601050690597-df0568f70950'),
    isVeg: true,
    spiceLevel: 3,
  },

  // --- Curries -------------------------------------------------------------
  {
    id: 'c1',
    name: 'Hyderabadi Haleem',
    description: 'Slow-cooked wheat, lentils, and meat pounded into a rich, hearty stew.',
    price: 360,
    category: 'Curries',
    image: img('photo-1546833999-b9f581a1996d'),
    tags: ['Seasonal'],
    isVeg: false,
    spiceLevel: 2,
  },
  {
    id: 'c2',
    name: 'Butter Chicken',
    description: 'Tandoori chicken simmered in a velvety tomato-butter gravy.',
    price: 340,
    category: 'Curries',
    image: img('photo-1588166524941-3bf61a9c41db'),
    tags: ['Bestseller'],
    isVeg: false,
    spiceLevel: 1,
  },
  {
    id: 'c3',
    name: 'Dal Bukhara',
    description: 'Black lentils slow-simmered overnight with cream and butter.',
    price: 240,
    category: 'Curries',
    image: img('photo-1626508035297-0cd27c397d67'),
    isVeg: true,
    spiceLevel: 1,
  },

  // --- Breads --------------------------------------------------------------
  {
    id: 'br1',
    name: 'Butter Naan',
    description: 'Soft, pillowy tandoor naan brushed with clarified butter.',
    price: 60,
    category: 'Breads',
    image: img('photo-1626777552726-4a6b54c97e46'),
    isVeg: true,
  },
  {
    id: 'br2',
    name: 'Roomali Roti',
    description: 'Paper-thin handkerchief bread, soft and feather-light.',
    price: 50,
    category: 'Breads',
    image: img('photo-1565557623262-b51c2513a641'),
    isVeg: true,
  },

  // --- Desserts ------------------------------------------------------------
  {
    id: 'd1',
    name: 'Qubani Ka Meetha',
    description: 'Hyderabad’s royal apricot dessert served with fresh cream.',
    price: 180,
    category: 'Desserts',
    image: img('photo-1551024601-bec78aea704b'),
    tags: ["Chef's Pick"],
    isVeg: true,
  },
  {
    id: 'd2',
    name: 'Double Ka Meetha',
    description: 'Saffron-soaked bread pudding topped with nuts and khoya.',
    price: 160,
    category: 'Desserts',
    image: img('photo-1488477181946-6428a0291777'),
    isVeg: true,
  },

  // --- Beverages -----------------------------------------------------------
  {
    id: 'bv1',
    name: 'Irani Chai',
    description: 'Slow-brewed, frothy Hyderabadi tea — a cultural institution.',
    price: 40,
    category: 'Beverages',
    image: img('photo-1571934811356-5cc061b6821f'),
    isVeg: true,
  },
  {
    id: 'bv2',
    name: 'Rose Falooda',
    description: 'Chilled rose milk with vermicelli, basil seeds, and ice cream.',
    price: 140,
    category: 'Beverages',
    image: img('photo-1505252585461-04db1eb84625'),
    isVeg: true,
  },
];

export const signatureDishes: SignatureDish[] = [
  {
    id: 'sig1',
    name: 'Hyderabadi Mutton Dum Biryani',
    tagline: 'The crown jewel',
    description:
      'Our signature — fall-off-the-bone mutton and saffron rice sealed in a handi and dum-cooked over glowing embers for three hours.',
    image: img('photo-1563379091339-03b21ab4a4f8', 880, 85),
    price: 420,
  },
  {
    id: 'sig2',
    name: 'Murgh Malai Kebab',
    tagline: 'Smoke & silk',
    description:
      'Cream-marinated chicken kebabs, charred in the tandoor until they melt the moment they touch your tongue.',
    image: img('photo-1599487488170-d11ec9c172f0', 880, 85),
    price: 320,
  },
  {
    id: 'sig3',
    name: 'Hyderabadi Haleem',
    tagline: 'A festival in a bowl',
    description:
      'A centuries-old recipe of slow-pounded meat, wheat, and lentils — rich, warming, and unforgettable.',
    image: img('photo-1546833999-b9f581a1996d', 880, 85),
    price: 360,
  },
];

/** Highlighted “Today’s Special” item shown in its own section. */
export const todaysSpecial = {
  name: 'Nizami Royal Thali',
  description:
    'A regal feast for one — mutton dum biryani, murgh malai kebab, mirchi ka salan, double ka meetha, and Irani chai. Available today only.',
  originalPrice: 720,
  price: 549,
  image: img('photo-1601050690597-df0568f70950', 900, 85),
  available: 'Today, 12 PM – 4 PM',
};
