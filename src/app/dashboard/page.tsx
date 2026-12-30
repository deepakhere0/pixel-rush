import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingState } from "@/components/full-state";
import { StudentDashboard } from "@/components/pages/student-dashboard";
import { requireRole } from "@/lib/auth/session";

export const metadata: Metadata = { title: "My dashboard", robots: { index: false } };

async function Dashboard() {
  const session = await requireRole("student");
  return <StudentDashboard userName={session?.name} />;
}

export default function Page() {
  return (
    <Suspense fallback={<LoadingState />}>
      <Dashboard />
    </Suspense>
  );
}
