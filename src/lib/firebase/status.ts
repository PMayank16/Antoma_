/**
 * Firebase Integration Scaffolding
 * --------------------------------
 * Keep Firebase client initialization and Firestore/Auth helpers isolated here
 * once you provide your Firebase project configuration (`NEXT_PUBLIC_FIREBASE_*`).
 *
 * Planned collections:
 * - `products`: Jewelry catalog items (replaces INITIAL_PRODUCTS in catalogRepository)
 * - `orders`: Customer checkout drafts & completed orders
 * - `subscribers`: "Follow Atoma" collector circle emails
 */
export interface FirebaseRuntimeStatus {
  configured: boolean;
  readyForAuth: boolean;
  readyForFirestore: boolean;
}

export function getFirebaseRuntimeStatus(): FirebaseRuntimeStatus {
  const configured = Boolean(
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY &&
      process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID
  );

  return {
    configured,
    readyForAuth: configured,
    readyForFirestore: configured,
  };
}
