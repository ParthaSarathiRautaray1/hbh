import type { Testimonial, Stat, GalleryItem } from '@/types';

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Aarav Mehta',
    role: 'Food Blogger',
    avatar: 'https://i.pravatar.cc/150?img=11',
    rating: 5,
    quote:
      'The mutton dum biryani here is the closest I have tasted to the old city legends. Every grain of rice tells a story.',
  },
  {
    id: 't2',
    name: 'Sara Fernandes',
    role: 'Regular Guest',
    avatar: 'https://i.pravatar.cc/150?img=45',
    rating: 5,
    quote:
      'Elegant ambience, impeccable service, and that haleem… I drove across the city just for it. Worth every minute.',
  },
  {
    id: 't3',
    name: 'Rohan Kapoor',
    role: 'Corporate Host',
    avatar: 'https://i.pravatar.cc/150?img=33',
    rating: 5,
    quote:
      'We hosted a 30-guest dinner and everything was flawless. The Nizami thali had everyone speechless.',
  },
  {
    id: 't4',
    name: 'Fatima Begum',
    role: 'Heritage Food Lover',
    avatar: 'https://i.pravatar.cc/150?img=27',
    rating: 5,
    quote:
      'It tastes like my grandmother’s kitchen in the old city. Authentic, royal, and made with real love.',
  },
  {
    id: 't5',
    name: 'Daniel Thomas',
    role: 'Travel Writer',
    avatar: 'https://i.pravatar.cc/150?img=12',
    rating: 4,
    quote:
      'A cinematic dining experience. The kebabs are smoky perfection and the falooda is the best dessert in town.',
  },
];

export const stats: Stat[] = [
  { id: 'st1', label: 'Years of Legacy', value: 30, suffix: '+' },
  { id: 'st2', label: 'Biryanis Served', value: 500, suffix: 'K+' },
  { id: 'st3', label: 'Happy Guests', value: 120, suffix: 'K+' },
  { id: 'st4', label: 'Average Rating', value: 4.9, prefix: '★ ' },
];

const g = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

export const gallery: GalleryItem[] = [
  { id: 'g1', type: 'image', src: g('photo-1563379091339-03b21ab4a4f8'), alt: 'Steaming mutton dum biryani in a copper handi', span: 'tall' },
  { id: 'g2', type: 'image', src: g('photo-1599487488170-d11ec9c172f0'), alt: 'Char-grilled malai kebabs on a platter', span: 'normal' },
  {
    id: 'g3',
    type: 'video',
    src: 'https://cdn.coverr.co/videos/coverr-cooking-in-a-restaurant-kitchen-1080p/1080p.mp4',
    poster: g('photo-1556910103-1c02745aae4d'),
    alt: 'Chef preparing food in the kitchen',
    span: 'wide',
  },
  { id: 'g4', type: 'image', src: g('photo-1517248135467-4c7edcad34c4'), alt: 'Elegant restaurant interior with warm lighting', span: 'normal' },
  { id: 'g5', type: 'image', src: g('photo-1546833999-b9f581a1996d'), alt: 'Bowl of rich Hyderabadi haleem', span: 'normal' },
  { id: 'g6', type: 'image', src: g('photo-1551024601-bec78aea704b'), alt: 'Qubani ka meetha dessert with cream', span: 'tall' },
  { id: 'g7', type: 'image', src: g('photo-1414235077428-338989a2e8c0'), alt: 'Guests dining in an upscale ambience', span: 'wide' },
  { id: 'g8', type: 'image', src: g('photo-1567188040759-fb8a883dc6d8'), alt: 'Paneer tikka skewers fresh off the grill', span: 'normal' },
];
