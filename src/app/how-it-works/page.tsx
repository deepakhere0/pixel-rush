import type { Metadata } from "next";
import { HowItWorksPage } from "@/components/pages/how-it-works-page";

export const metadata: Metadata = { title: "How it works" };

export default function Page() {
  return <HowItWorksPage />;
}
