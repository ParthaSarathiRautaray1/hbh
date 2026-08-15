/** Shared domain types for the Hyderabadi Biryani House site. */

export type MenuCategory =
  | 'Biryani'
  | 'Starters'
  | 'Curries'
  | 'Breads'
  | 'Desserts'
  | 'Beverages';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  image: string;
  /** Optional badges, e.g. "Bestseller", "Chef's Pick". */
  tags?: string[];
  isVeg: boolean;
  /** 0–3 chilli rating for spice level. */
  spiceLevel?: 0 | 1 | 2 | 3;
}

/** One line of the in-restaurant order cart. */
export interface CartLine {
  item: MenuItem;
  qty: number;
}

export interface OrderTotals {
  subtotal: number;
  gst: number;
  total: number;
}

export interface SignatureDish {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  price: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number; // 1–5
  quote: string;
}

export interface Stat {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
}

export interface GalleryItem {
  id: string;
  type: 'image' | 'video';
  src: string;
  /** Poster image for videos. */
  poster?: string;
  alt: string;
  /** Masonry span hint. */
  span?: 'tall' | 'wide' | 'normal';
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  /** react-icons component name resolved in the component. */
  icon: string;
}

export interface NavLink {
  label: string;
  href: string;
}
