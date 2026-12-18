import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  increment,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  updateDoc,
  writeBatch,
  type Unsubscribe,
} from "firebase/firestore";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { BRAND_CONFIG } from "@/config/brand";
import { INITIAL_PRODUCTS } from "@/data/products";
import type {
  BookingOrder,
  BookingStatus,
  CollectorReview,
  OccasionLookItem,
  Product,
  SiteSettings,
  VipSubscriber,
} from "@/types/jewelry";
import { getFirebaseStorage, getFirestoreDb } from "./client";

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  brandName: BRAND_CONFIG.name,
  trademark: BRAND_CONFIG.trademark,
  tagline: BRAND_CONFIG.tagline,
  signature: BRAND_CONFIG.signature,
  promoCode: BRAND_CONFIG.promo.code,
  promoDiscountPercent: BRAND_CONFIG.promo.discountPercent,
  freeShippingThreshold: 999,
  showTopBanner: true,
  whatsappNumber: BRAND_CONFIG.whatsapp.number,
  whatsappDisplay: BRAND_CONFIG.whatsapp.display,
  whatsappRaw: BRAND_CONFIG.whatsapp.raw,
  supportHours: BRAND_CONFIG.whatsapp.hours,
  heroBadge: "Anti-Tarnish Fine Demi-Jewelry",
  heroTitlePrefix: "Shine More.",
  heroTitleAccent: "Style More.",
  heroImage: "/images/hero-silk-jewelry.jpg",
  aboutBadge: BRAND_CONFIG.aboutBadge,
  aboutCopy: BRAND_CONFIG.aboutCopy,
  founderName: BRAND_CONFIG.founder.name,
  founderRole: BRAND_CONFIG.founder.role,
  founderBadge: BRAND_CONFIG.founder.badge,
  founderQuote: BRAND_CONFIG.founder.quote,
  founderStory: BRAND_CONFIG.founder.story,
  founderImage: "/images/atelier-founder.jpg",
};

const COLLECTIONS = {
  products: "products",
  reviews: "reviews",
  looks: "occasionLooks",
  orders: "orders",
  subscribers: "subscribers",
  settings: "siteSettings",
} as const;

export function subscribeProducts(
  onData: (items: Product[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const db = getFirestoreDb();
  const q = query(collection(db, COLLECTIONS.products));
  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs.map(
        (d) => ({ ...(d.data() as Product), id: d.id })
      );
      items.sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0));
      onData(items);
    },
    (error) => onError?.(error)
  );
}

export function subscribeSiteSettings(
  onData: (settings: SiteSettings | null) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const db = getFirestoreDb();
  const refDoc = doc(db, COLLECTIONS.settings, "main");
  return onSnapshot(
    refDoc,
    (snap) => {
      if (!snap.exists()) {
        onData(null);
        return;
      }
      onData({ ...DEFAULT_SITE_SETTINGS, ...(snap.data() as Partial<SiteSettings>) });
    },
    (error) => onError?.(error)
  );
}

export function subscribeOccasionLooks(
  onData: (looks: OccasionLookItem[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const db = getFirestoreDb();
  return onSnapshot(
    collection(db, COLLECTIONS.looks),
    (snapshot) => {
      const looks = snapshot.docs.map(
        (d) => ({ ...(d.data() as OccasionLookItem), id: d.id })
      );
      onData(looks);
    },
    (error) => onError?.(error)
  );
}

export function subscribeReviews(
  onData: (reviews: CollectorReview[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const db = getFirestoreDb();
  return onSnapshot(
    collection(db, COLLECTIONS.reviews),
    (snapshot) => {
      const items = snapshot.docs.map(
        (d) => ({ ...(d.data() as CollectorReview), id: d.id })
      );
      items.sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0));
      onData(items);
    },
    (error) => onError?.(error)
  );
}

export function subscribeOrders(
  onData: (orders: BookingOrder[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const db = getFirestoreDb();
  const q = query(
    collection(db, COLLECTIONS.orders),
    orderBy("createdAt", "desc")
  );
  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs.map(
        (d) => ({ ...(d.data() as BookingOrder), id: d.id })
      );
      onData(items);
    },
    (error) => onError?.(error)
  );
}

export function subscribeSubscribers(
  onData: (subs: VipSubscriber[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const db = getFirestoreDb();
  const q = query(
    collection(db, COLLECTIONS.subscribers),
    orderBy("createdAt", "desc")
  );
  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs.map(
        (d) => ({ ...(d.data() as VipSubscriber), id: d.id })
      );
      onData(items);
    },
    (error) => onError?.(error)
  );
}

/* -------------------- Mutations -------------------- */

export async function saveProductToFirestore(
  product: Omit<Product, "id"> & { id?: string }
): Promise<string> {
  const db = getFirestoreDb();
  const cleanId =
    product.id?.trim() ||
    `${product.slug || product.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now().toString(36)}`;

  const payload: Record<string, unknown> = {
    ...product,
    id: cleanId,
    slug:
      product.slug?.trim() ||
      product.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    createdAt: product.createdAt ?? Date.now(),
  };

  if (payload.compareAtPrice === undefined || Number.isNaN(payload.compareAtPrice)) {
    delete payload.compareAtPrice;
  }
  if (!payload.badge) {
    delete payload.badge;
  }

  await setDoc(doc(db, COLLECTIONS.products, cleanId), payload, { merge: true });
  return cleanId;
}

export async function deleteProductFromFirestore(productId: string): Promise<void> {
  const db = getFirestoreDb();
  await deleteDoc(doc(db, COLLECTIONS.products, productId));
}

export async function saveSiteSettingsToFirestore(
  settings: SiteSettings
): Promise<void> {
  const db = getFirestoreDb();
  await setDoc(doc(db, COLLECTIONS.settings, "main"), settings, { merge: true });
}

export async function saveOccasionLookToFirestore(
  look: Omit<OccasionLookItem, "id"> & { id?: string }
): Promise<string> {
  const db = getFirestoreDb();
  const cleanId =
    look.id?.trim() ||
    look.occasion.toLowerCase().replace(/[^a-z0-9]+/g, "-") +
      "-" +
      Date.now().toString(36);
  await setDoc(
    doc(db, COLLECTIONS.looks, cleanId),
    { ...look, id: cleanId },
    { merge: true }
  );
  return cleanId;
}

export async function deleteOccasionLookFromFirestore(lookId: string): Promise<void> {
  const db = getFirestoreDb();
  await deleteDoc(doc(db, COLLECTIONS.looks, lookId));
}

export async function addReviewToFirestore(
  review: Omit<CollectorReview, "id" | "helpfulCount" | "dateLabel" | "createdAt">
): Promise<string> {
  const db = getFirestoreDb();
  const now = Date.now();
  const docRef = await addDoc(collection(db, COLLECTIONS.reviews), {
    ...review,
    helpfulCount: 1,
    dateLabel: "Just now",
    createdAt: now,
  });
  await updateDoc(docRef, { id: docRef.id });
  return docRef.id;
}

export async function toggleReviewVerifiedInFirestore(
  reviewId: string,
  verified: boolean
): Promise<void> {
  const db = getFirestoreDb();
  await updateDoc(doc(db, COLLECTIONS.reviews, reviewId), { verified });
}

export async function incrementReviewHelpfulInFirestore(
  reviewId: string,
  delta: 1 | -1
): Promise<void> {
  const db = getFirestoreDb();
  await updateDoc(doc(db, COLLECTIONS.reviews, reviewId), {
    helpfulCount: increment(delta),
  });
}

export async function deleteReviewFromFirestore(reviewId: string): Promise<void> {
  const db = getFirestoreDb();
  await deleteDoc(doc(db, COLLECTIONS.reviews, reviewId));
}

export async function createBookingOrderInFirestore(
  order: Omit<BookingOrder, "id" | "createdAt">
): Promise<string> {
  const db = getFirestoreDb();
  const docRef = await addDoc(collection(db, COLLECTIONS.orders), {
    ...order,
    createdAt: Date.now(),
  });
  await updateDoc(docRef, { id: docRef.id });
  return docRef.id;
}

export async function updateBookingStatusInFirestore(
  orderId: string,
  status: BookingStatus
): Promise<void> {
  const db = getFirestoreDb();
  await updateDoc(doc(db, COLLECTIONS.orders, orderId), { status });
}

export async function deleteBookingOrderInFirestore(orderId: string): Promise<void> {
  const db = getFirestoreDb();
  await deleteDoc(doc(db, COLLECTIONS.orders, orderId));
}

export async function addSubscriberToFirestore(email: string): Promise<string> {
  const db = getFirestoreDb();
  const docRef = await addDoc(collection(db, COLLECTIONS.subscribers), {
    email: email.trim().toLowerCase(),
    createdAt: Date.now(),
  });
  await updateDoc(docRef, { id: docRef.id });
  return docRef.id;
}

export async function uploadImageToFirebaseStorage(
  file: File,
  folder = "products"
): Promise<string> {
  const storage = getFirebaseStorage();
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]+/g, "-");
  const storageRef = ref(storage, `${folder}/${Date.now()}-${safeName}`);
  await uploadBytes(storageRef, file);
  return getDownloadURL(storageRef);
}

/**
 * Seeds starter products, curated looks, initial reviews, and site settings
 * into Firestore in a single atomic batch.
 */
export async function seedInitialStoreToFirestore(): Promise<void> {
  const db = getFirestoreDb();
  const batch = writeBatch(db);
  const now = Date.now();

  batch.set(doc(db, COLLECTIONS.settings, "main"), DEFAULT_SITE_SETTINGS);

  INITIAL_PRODUCTS.forEach((product, idx) => {
    const cleanProduct: Record<string, unknown> = {
      ...product,
      createdAt: now - idx * 1000,
    };
    if (cleanProduct.compareAtPrice === undefined) {
      delete cleanProduct.compareAtPrice;
    }
    if (!cleanProduct.badge) {
      delete cleanProduct.badge;
    }
    batch.set(doc(db, COLLECTIONS.products, product.id), cleanProduct);
  });

  BRAND_CONFIG.occasionLooks.forEach((look) => {
    batch.set(doc(db, COLLECTIONS.looks, look.id), { ...look });
  });

  BRAND_CONFIG.collectorReviews.forEach((rev, idx) => {
    batch.set(doc(db, COLLECTIONS.reviews, rev.id), {
      ...rev,
      createdAt: now - idx * 60000,
    });
  });

  await batch.commit();
}
