import { DesignSystemSpec } from '../types';

export const DESIGN_SPEC_DATA: DesignSystemSpec = {
  brandName: 'AUREUS | Luxury Footwear',
  targetAudience: 'Discerning young adults (ages 18–35), urban tastemakers, creative directors, tech founders, and luxury sneaker enthusiasts seeking refined minimalism with distinctive gold craft accents.',
  primaryGoals: [
    'Maximize immediate product purchase conversion via frictionless Quick Add & Sticky CTAs',
    'Capture high-intent email subscribers using a 20% OFF first order offer banner & popup',
    'Establish unquestionable brand authority through Italian leather heritage & transparent luxury pricing',
    'Provide a reusable Figma Component Library specification for design-to-code alignment'
  ],
  colorPalette: [
    {
      name: 'Obsidian Black',
      hex: '#111111',
      role: 'Primary Surface / Hero Background / Main Typography',
      wcagContrast: '18.4:1 against Pure White',
      figmaVariable: '--color-obsidian'
    },
    {
      name: 'Pure White',
      hex: '#FFFFFF',
      role: 'Clean Product Backgrounds / Card Container Fill',
      wcagContrast: '21:1 against Black',
      figmaVariable: '--color-pure-white'
    },
    {
      name: 'Aureus Gold',
      hex: '#D4AF37',
      role: 'Gold Accents / Primary CTA Highlights / Rating Stars / Badge Borders',
      wcagContrast: '4.8:1 against Obsidian Black (WCAG AA Compliant)',
      figmaVariable: '--color-gold-accent'
    },
    {
      name: 'Light Gray',
      hex: '#F5F5F5',
      role: 'Secondary Card Fill / Input Fields / Subtle Section Backgrounds',
      wcagContrast: '1.1:1 surface contrast (Soft Contrast)',
      figmaVariable: '--color-light-gray'
    },
    {
      name: 'Dark Gray',
      hex: '#444444',
      role: 'Muted Body Copy / Secondary Borders / Divider Lines',
      wcagContrast: '7.2:1 against Pure White',
      figmaVariable: '--color-dark-gray'
    }
  ],
  fontPairing: {
    headingFont: 'Playfair Display (Serif) — Expresses high fashion, editorial luxury, and Italian bench craft heritage',
    bodyFont: 'Inter (Sans-Serif) — Crisp geometric sans offering high legibility across mobile screens and dense spec cards',
    altFonts: ['Manrope', 'DM Sans', 'Plus Jakarta Sans'],
    scale: [
      { level: 'Display Hero (H1)', size: '56px / 3.5rem', weight: 'Bold (700)', lineHeight: '1.1', figmaStyle: 'Header/Display 1' },
      { level: 'Section Title (H2)', size: '36px / 2.25rem', weight: 'SemiBold (600)', lineHeight: '1.2', figmaStyle: 'Header/H2' },
      { level: 'Product Title (H3)', size: '22px / 1.375rem', weight: 'Medium (500)', lineHeight: '1.3', figmaStyle: 'Header/H3' },
      { level: 'Body Regular', size: '16px / 1.0rem', weight: 'Regular (400)', lineHeight: '1.6', figmaStyle: 'Body/Regular' },
      { level: 'Caption / Badge', size: '12px / 0.75rem', weight: 'SemiBold (600) Tracked +0.05em', lineHeight: '1.4', figmaStyle: 'Meta/Badge' }
    ]
  },
  spacingSystem: [
    { token: 'space-xs', valuePx: 4, figmaVariable: '--space-4', usage: 'Tight icon gaps, badge paddings' },
    { token: 'space-sm', valuePx: 8, figmaVariable: '--space-8', usage: 'Rating stars gap, button inline padding' },
    { token: 'space-md', valuePx: 16, figmaVariable: '--space-16', usage: 'Card inner padding, mobile container margins' },
    { token: 'space-lg', valuePx: 24, figmaVariable: '--space-24', usage: 'Grid gap between product cards' },
    { token: 'space-xl', valuePx: 48, figmaVariable: '--space-48', usage: 'Section vertical rhythm (Mobile)' },
    { token: 'space-2xl', valuePx: 80, figmaVariable: '--space-80', usage: 'Section vertical rhythm (Desktop)' }
  ],
  responsiveBreakpoints: [
    { device: 'Mobile', width: '375px - 639px', columns: 4, margin: '16px', gutter: '16px' },
    { device: 'Tablet', width: '640px - 1023px', columns: 8, margin: '32px', gutter: '20px' },
    { device: 'Desktop', width: '1024px +', columns: 12, margin: 'Auto (Max 1280px)', gutter: '24px' }
  ],
  ctaHierarchy: [
    {
      level: 'Primary CTA',
      style: 'Solid Aureus Gold (#D4AF37) with Dark Text (#111111) & Gold Glow hover effect',
      conversionGoal: 'Direct "Shop Now" and "Add to Cart" triggers'
    },
    {
      level: 'Secondary CTA',
      style: 'Outlined Gold Border (#D4AF37) with transparent fill & white hover fill',
      conversionGoal: 'Sub-actions like "Quick View", "Explore Collection", "View Design Spec"'
    },
    {
      level: 'Tertiary CTA',
      style: 'Underlined link with subtle gold arrow icon animation',
      conversionGoal: 'In-line guides, "Learn More About Tuscan Leather", FAQ expansions'
    }
  ],
  figmaArchitecture: {
    components: [
      { name: 'ProductCard', autoLayout: 'Vertical (Fill Container), Hug Height, Padding 16px', variantProperties: 'State (Default / Hover / QuickViewActive)' },
      { name: 'GoldButton', autoLayout: 'Horizontal (Center), Fixed Height 48px, Padding 24px 16px', variantProperties: 'Type (Primary Gold / Outlined / Ghost), Size (Sm / Md / Lg)' },
      { name: 'BadgeChip', autoLayout: 'Horizontal, Height 24px, Padding 4px 8px, Radius 4px', variantProperties: 'Variant (Discount 20% / Bestseller / New)' },
      { name: 'TrustFeatureBlock', autoLayout: 'Vertical (Center), Spacing 12px, Auto Width', variantProperties: 'Type (Comfort / Durability / Leather / Luxury)' }
    ],
    variables: [
      'Color/Obsidian (#111111)',
      'Color/Gold (#D4AF37)',
      'Color/White (#FFFFFF)',
      'Color/DarkGray (#444444)',
      'Radius/Card (12px)',
      'Radius/Button (8px)',
      'Effect/GoldGlow (0px 0px 25px rgba(212,175,55,0.2))'
    ]
  },
  designRationale: [
    'Black & White foundation creates a pristine, non-distracting canvas where high-resolution leather footwear photos pop vividly.',
    'Subtle Gold (#D4AF37) accents are reserved exclusively for high-intent interactive controls (CTAs, ratings, badges, and discounts) to maintain optical hierarchy without overwhelming.',
    'Pairing Playfair Display (editorial elegance) with Inter (functional clarity) bridges high-fashion prestige with modern digital usability.',
    'Micro-interactions like instant size selection, live cart preview, and coupon application lower buying friction for 18–35 young adult shoppers.',
    'Strict adherence to WCAG AA contrast ensures gold text and buttons maintain legibility across dark and light surfaces.'
  ]
};
