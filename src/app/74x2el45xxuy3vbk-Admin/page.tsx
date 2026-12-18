import type { Metadata } from "next";
import { AdminDashboard } from "@/components/dashboard/AdminDashboard";

export const metadata: Metadata = {
  title: "Atoma™ Studio Admin — Manage Storefront & Firebase",
  description:
    "Manage Atoma jewelry catalog, orders, curated looks, reviews, and live site settings.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function SecretAdminDashboardPage() {
  return <AdminDashboard />;
}
