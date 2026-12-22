import type { Metadata } from "next";
import AdminPanel from "@/components/AdminPanel";

export const metadata: Metadata = { title: "Admin · Mawja Swim Club", robots: { index: false } };

export default function AdminPage() {
  return <AdminPanel />;
}
