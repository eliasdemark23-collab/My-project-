export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: 'Minimalist' | 'High-Top' | 'Urban Luxury' | 'Runner';
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  hoverImage?: string;
  isNew?: boolean;
  isBestseller?: boolean;
  description: string;
  features: string[];
  availableSizes: number[];
  colors: { name: string; hex: string }[];
}

export interface Review {
  id: string;
  author: string;
  role: string;
  avatar: string;
  rating: number;
  comment: string;
  productName: string;
  date: string;
  verified: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'Shipping' | 'Sizing' | 'Returns' | 'Materials';
}

export interface CartItem {
  product: Product;
  size: number;
  selectedColor: string;
  quantity: number;
}

export interface ColorToken {
  name: string;
  hex: string;
  role: string;
  wcagContrast: string;
  figmaVariable: string;
}

export interface DesignSystemSpec {
  brandName: string;
  targetAudience: string;
  primaryGoals: string[];
  colorPalette: ColorToken[];
  fontPairing: {
    headingFont: string;
    bodyFont: string;
    altFonts: string[];
    scale: { level: string; size: string; weight: string; lineHeight: string; figmaStyle: string }[];
  };
  spacingSystem: { token: string; valuePx: number; figmaVariable: string; usage: string }[];
  responsiveBreakpoints: { device: string; width: string; columns: number; margin: string; gutter: string }[];
  ctaHierarchy: { level: string; style: string; conversionGoal: string }[];
  figmaArchitecture: {
    components: { name: string; autoLayout: string; variantProperties: string }[];
    variables: string[];
  };
  designRationale: string[];
}
