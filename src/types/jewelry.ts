export type ProductCategory =
  | "All"
  | "Necklaces"
  | "Earrings"
  | "Rings"
  | "Bracelets";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Exclude<ProductCategory, "All">;
  price: number;
  compareAtPrice?: number;
  badge?: "Bestseller" | "New Arrival" | "Gift Favorite" | "Signature";
  rating: number;
  reviewCount: number;
  shortDescription: string;
  description: string;
  material: string;
  finish: string;
  weight: string;
  antiTarnishWarranty: string;
  image: string;
  inStock: boolean;
  featured: boolean;
  createdAt?: number;
}

export interface ReviewAttributeScores {
  shine: number;
  comfort: number;
  styling: number;
  packaging: number;
}

export interface CollectorReview {
  id: string;
  author: string;
  city: string;
  verified: boolean;
  productId: string;
  pieceName: string;
  category: Exclude<ProductCategory, "All">;
  occasion: string;
  wearDuration: string;
  title: string;
  quote: string;
  rating: number;
  attributes: ReviewAttributeScores;
  helpfulCount: number;
  dateLabel: string;
  createdAt?: number;
}

export interface OccasionLookItem {
  id: string;
  occasion: string;
  headline: string;
  mood: string;
  stylistNote: string;
  image: string;
  featuredProductIds: string[];
  bundleDiscountLabel: string;
}

export interface SiteSettings {
  brandName: string;
  trademark: string;
  tagline: string;
  signature: string;
  promoCode: string;
  promoDiscountPercent: number;
  freeShippingThreshold: number;
  showTopBanner: boolean;
  whatsappNumber: string;
  whatsappDisplay: string;
  whatsappRaw: string;
  supportHours: string;
  heroBadge: string;
  heroTitlePrefix: string;
  heroTitleAccent: string;
  heroImage: string;
  aboutBadge: string;
  aboutCopy: string;
  founderName: string;
  founderRole: string;
  founderBadge: string;
  founderQuote: string;
  founderStory: string;
  founderImage: string;
}

export type BookingStatus =
  | "Pending WhatsApp"
  | "Confirmed"
  | "Dispatched"
  | "Delivered"
  | "Cancelled";

export interface BookingOrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface BookingOrder {
  id: string;
  orderRef: string;
  items: BookingOrderItem[];
  subtotal: number;
  promoCode: string | null;
  discountPercent: number;
  discountAmount: number;
  finalTotal: number;
  customerName: string;
  customerPhone: string;
  customerCity: string;
  giftNote: string;
  status: BookingStatus;
  createdAt: number;
}

export interface VipSubscriber {
  id: string;
  email: string;
  createdAt: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CatalogRepository {
  getAllProducts(): Promise<Product[]>;
  getFeaturedProducts(): Promise<Product[]>;
  getProductBySlug(slug: string): Promise<Product | null>;
}
