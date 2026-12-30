import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { LoadingState } from "@/components/full-state";
import { LoginPage } from "@/components/pages/login-page";
import { googleConfig, isDemoMode } from "@/lib/auth/config";

export const metadata: Metadata = { title: "Log in" };

async function Login({ searchParams }: Pick<PageProps<"/login">, "searchParams">) {
  await connection(); // Read the environment per request, not at build time.
  const { error, as } = await searchParams;
  return (
    <LoginPage
      demo={isDemoMode()}
      googleReady={googleConfig() !== null}
      wanted={typeof as === "string" ? as : undefined}
      error={typeof error === "string" ? error : undefined}
    />
  );
}

export default function Page({ searchParams }: PageProps<"/login">) {
  return (
    <Suspense fallback={<LoadingState />}>
      <Login searchParams={searchParams} />
    </Suspense>
  );
}
