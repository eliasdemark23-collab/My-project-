import { Review } from '../types';

export const TESTIMONIALS: Review[] = [
  {
    id: 'rev-01',
    author: 'Marcus Vance',
    role: 'Creative Director, London',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    rating: 5,
    comment: 'The Aureus Shadow Low replaced three other pairs in my weekly rotation. The leather is absurdly soft right out of the box with zero break-in period, and the gold eyelet accents draw subtle compliments every single day.',
    productName: 'Aureus Shadow Low',
    date: '2 weeks ago',
    verified: true
  },
  {
    id: 'rev-02',
    author: 'Elena Rostova',
    role: 'Architect & Collector, NYC',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    rating: 5,
    comment: 'Impeccable structural lines. You can feel the Italian bench-crafted precision in the weight distribution. Worth every cent for those who value minimalist perfection over loud hype branding.',
    productName: 'Aureus Sovereign High-Top',
    date: '1 month ago',
    verified: true
  },
  {
    id: 'rev-03',
    author: 'Julian Thorne',
    role: 'Tech Founder & Tastemaker, SF',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    rating: 5,
    comment: 'From pitch meetings to late flight layovers, the Monolith Runners provide cloud-like support without sacrificing high-fashion aesthetics. Shipping was lightning fast and packaging felt like opening fine jewelry.',
    productName: 'Aureus Monolith Runner',
    date: '3 weeks ago',
    verified: true
  }
];
