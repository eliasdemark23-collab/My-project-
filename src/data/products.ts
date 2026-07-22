import { Product } from '../types';

import craftImage from '../assets/images/luxury_sneaker_craft_1784684068641.jpg';

export const PRODUCTS: Product[] = [
  {
    id: 'aureus-01',
    name: 'Aureus Shadow Low',
    subtitle: 'Monochrome Nappa Leather & Polished Gold Eyelets',
    category: 'Minimalist',
    price: 340,
    originalPrice: 425,
    rating: 4.9,
    reviewsCount: 128,
    image: craftImage,
    hoverImage: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1000&q=80',
    isBestseller: true,
    description: 'Sculpted from hand-selected full-grain Italian Nappa leather. Features 24k gold electroplated lace tips, custom anatomical arch support, and ultra-lightweight rubber outsoles.',
    features: [
      '100% Tuscan Full-Grain Calfskin',
      '24k Gold Electroplated Hardware',
      'Memory Foam Ergonomic Insole',
      'Hand-stitched margom rubber sole'
    ],
    availableSizes: [39, 40, 41, 42, 43, 44, 45],
    colors: [
      { name: 'Onyx Black', hex: '#111111' },
      { name: 'Pure White', hex: '#FFFFFF' },
      { name: 'Gold Accent', hex: '#D4AF37' }
    ]
  },
  {
    id: 'aureus-02',
    name: 'Aureus Sovereign High-Top',
    subtitle: 'High Collar Architectural Sneaker in Matte Obsidian',
    category: 'High-Top',
    price: 410,
    originalPrice: 495,
    rating: 5.0,
    reviewsCount: 94,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1000&q=80',
    isNew: true,
    description: 'An architectural high-top silhouette built for bold urban statements. Featuring padded collar ankle support, hidden side zip, and brushed gold emblem.',
    features: [
      'Italian Calfskin & Suede Panel inserts',
      'YKK Gold Metallic Side Zip',
      'Anti-Fatigue Cushioning Platform',
      'Water-repellent protective coating'
    ],
    availableSizes: [40, 41, 42, 43, 44, 45],
    colors: [
      { name: 'Matte Black', hex: '#111111' },
      { name: 'Pure White', hex: '#F5F5F5' }
    ]
  },
  {
    id: 'aureus-03',
    name: 'Aureus Monolith Runner',
    subtitle: 'Performance Ergonomics meets Haute Couture',
    category: 'Runner',
    price: 295,
    originalPrice: 370,
    rating: 4.8,
    reviewsCount: 210,
    image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=1000&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=1000&q=80',
    isBestseller: true,
    description: 'Designed for effortless transitions from morning city commutes to evening lounge events. Breathable micro-perforated leather lining paired with high-rebound energy foam.',
    features: [
      'Micro-Perforated Breathable Vamp',
      'Carbon Fiber Midsole Plate',
      'Gold Foil Embossed Logo',
      'Acoustic Shock Absorbing Heel'
    ],
    availableSizes: [39, 40, 41, 42, 43, 44, 45, 46],
    colors: [
      { name: 'Ghost White', hex: '#FFFFFF' },
      { name: 'Midnight Charcoal', hex: '#222222' }
    ]
  },
  {
    id: 'aureus-04',
    name: 'Aureus Apex Urban Luxe',
    subtitle: 'Limited Edition Gold Monogram Edition',
    category: 'Urban Luxury',
    price: 480,
    rating: 4.9,
    reviewsCount: 76,
    image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=1000&q=80',
    hoverImage: craftImage,
    isNew: true,
    description: 'Handcrafted in limited runs of 500 numbered pairs worldwide. Features subtle gold heat-stamped serial numbers on the inner tongue and waxed cotton laces.',
    features: [
      'Limited Individual Serial Numbering',
      'Gold Leaf Foil Stamping',
      'Organic Cotton Waxed Laces',
      'Custom Wooden Cedar Shoe Trees Included'
    ],
    availableSizes: [41, 42, 43, 44, 45],
    colors: [
      { name: 'Onyx Gold', hex: '#D4AF37' },
      { name: 'Deep Black', hex: '#111111' }
    ]
  },
  {
    id: 'aureus-05',
    name: 'Aureus Velocity Minimalist',
    subtitle: 'Ultra-Clean Clean Silhouette with Gold Stitched Detail',
    category: 'Minimalist',
    price: 320,
    originalPrice: 380,
    rating: 4.7,
    reviewsCount: 154,
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1000&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1000&q=80',
    description: 'The epitome of refined minimalism. Free from loud branding, letting the impeccable Italian craftsmanship and gold heel tab speak for itself.',
    features: [
      'Monolithic Seamless Upper',
      'Gold Embossed Heel Counter',
      'Zero-Drop Ergonomic Insole',
      'Sustainably Tanned Leather'
    ],
    availableSizes: [39, 40, 41, 42, 43, 44],
    colors: [
      { name: 'Chalk White', hex: '#FAFAFA' },
      { name: 'Obsidian', hex: '#111111' }
    ]
  },
  {
    id: 'aureus-06',
    name: 'Aureus Vanguard High-Tech',
    subtitle: 'Waterproof Calfskin High-Top with Ankle Strap',
    category: 'High-Top',
    price: 450,
    rating: 4.9,
    reviewsCount: 88,
    image: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=1000&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=80',
    description: 'Engineered for all-weather luxury. Hydrophobic full-grain leather paired with a custom gold buckle ankle strap and Vibram arctic grip outsole.',
    features: [
      'Hydrophobic Waterproof Treated Nappa',
      'Custom Polished Gold Alloy Buckle',
      'Vibram High-Traction Outsole',
      'Thermal Control Interior Lining'
    ],
    availableSizes: [40, 41, 42, 43, 44, 45, 46],
    colors: [
      { name: 'Stealth Black', hex: '#111111' },
      { name: 'Gold Trim', hex: '#D4AF37' }
    ]
  }
];
