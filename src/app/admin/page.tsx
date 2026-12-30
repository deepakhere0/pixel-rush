import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingState } from "@/components/full-state";
import { AdminDashboard } from "@/components/pages/admin-dashboard";
import { requireRole } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Competition control", robots: { index: false } };

async function Dashboard() {
  await requireRole("organiser");
  return <AdminDashboard />;
}

export default function Page() {
  return (
    <Suspense fallback={<LoadingState />}>
      <Dashboard />
    </Suspense>
  );
}
