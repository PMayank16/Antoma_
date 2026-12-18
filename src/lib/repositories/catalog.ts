import { cacheLife } from "next/cache";
import { INITIAL_PRODUCTS } from "@/data/products";
import type { CatalogRepository, Product } from "@/types/jewelry";

async function getAllProductsCached(): Promise<Product[]> {
  "use cache";
  cacheLife("hours");
  return INITIAL_PRODUCTS;
}

async function getFeaturedProductsCached(): Promise<Product[]> {
  "use cache";
  cacheLife("hours");
  return INITIAL_PRODUCTS.filter((product) => product.featured);
}

async function getProductBySlugCached(slug: string): Promise<Product | null> {
  "use cache";
  cacheLife("hours");
  return INITIAL_PRODUCTS.find((product) => product.slug === slug) ?? null;
}

/**
 * Local catalog repository.
 * When Firebase Firestore is connected, replace the cached reader functions
 * above with Firestore queries without changing any UI components.
 */
export const catalogRepository: CatalogRepository = {
  getAllProducts: getAllProductsCached,
  getFeaturedProducts: getFeaturedProductsCached,
  getProductBySlug: getProductBySlugCached,
};
