export type CategorySlug = 'cards' | 'orbit' | 'apparel' | 'accessories';

export interface ProductVariant {
  id: string;
  name: string;
  colorHex: string;
  priceDelta?: number;
  inStock: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  category: CategorySlug;
  price: number;
  mrp: number;
  rating: number;
  reviewCount: number;
  badge?: 'Bestseller' | 'New Drop' | 'Limited' | 'Pre-Order' | 'Flagship';
  isBestseller?: boolean;
  isNewArrival?: boolean;
  image: string;
  gallery: string[];
  tagline: string;
  description: string;
  specs: { label: string; value: string }[];
  features: string[];
  variants: ProductVariant[];
  sizes?: string[];
  tags: string[];
  engravable?: boolean;
  nfcChip?: string;
}

export interface Category {
  slug: CategorySlug;
  name: string;
  shortLabel: string;
  description: string;
  image: string;
  itemCount: number;
  accentText: string;
}

export interface Review {
  id: string;
  author: string;
  handle: string;
  role: string;
  rating: number;
  quote: string;
  productSlug: string;
  productName: string;
  verified: boolean;
  date: string;
  avatarInitials: string;
}

export interface VideoReel {
  id: string;
  title: string;
  creator: string;
  handle: string;
  views: string;
  duration: string;
  thumbnail: string;
  caption: string;
  productSlug: string;
}

export interface FAQItem {
  id: string;
  category: 'General' | 'NFC & Setup' | 'NOID Orbit' | 'Orders & Shipping' | 'Returns & Warranty';
  question: string;
  answer: string;
  featured?: boolean;
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  mrp: number;
  quantity: number;
  variantName?: string;
  size?: string;
  engravingText?: string;
}

export interface Address {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export type OrderStatus = 'Placed' | 'Packed' | 'Shipped' | 'Out for Delivery' | 'Delivered' | 'Cancelled';

export interface OrderTimelineStep {
  status: string;
  date: string;
  location: string;
  completed: boolean;
}

export interface Order {
  id: string;
  date: string;
  status: OrderStatus;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  paymentMethod: string;
  address: Address;
  trackingId: string;
  estimatedDelivery: string;
  timeline: OrderTimelineStep[];
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  handle: string;
  memberSince: string;
  orbitTier: 'Orbit Free' | 'Orbit Pro';
  orbitUrl: string;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
  actionLabel?: string;
  actionTo?: string;
}

export interface LegalDocument {
  slug: string;
  title: string;
  subtitle: string;
  lastUpdated: string;
  summary: string;
  sections: { heading: string; body: string[] }[];
}
