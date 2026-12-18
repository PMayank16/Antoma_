import type { Metadata } from "next";
import { AdminDashboard } from "@/components/dashboard/AdminDashboard";

export const metadata: Metadata = {
  title: "Atoma™ Studio Dashboard — Manage Storefront & Firebase",
  description:
    "Manage Atoma jewelry catalog, orders, curated looks, reviews, and live site settings.",
};

export default function DashboardPage() {
  return <AdminDashboard />;
}
