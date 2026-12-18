/**
 * Formats numeric amounts cleanly in Indian Rupees (₹).
 */
export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}
