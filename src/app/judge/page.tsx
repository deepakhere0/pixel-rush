import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingState } from "@/components/full-state";
import { JudgeDashboard } from "@/components/pages/judge-dashboard";
import { requireRole } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Judging", robots: { index: false } };

async function Dashboard() {
  const session = await requireRole("judge");
  return <JudgeDashboard userName={session?.name} />;
}

export default function Page() {
  return (
    <Suspense fallback={<LoadingState />}>
      <Dashboard />
    </Suspense>
  );
}
