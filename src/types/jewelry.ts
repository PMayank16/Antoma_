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
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderDraft {
  items: {
    productId: string;
    name: string;
    price: number;
    quantity: number;
  }[];
  subtotal: number;
  giftNote: string;
  createdAtIso?: string;
}

export interface CatalogRepository {
  getAllProducts(): Promise<Product[]>;
  getFeaturedProducts(): Promise<Product[]>;
  getProductBySlug(slug: string): Promise<Product | null>;
}
