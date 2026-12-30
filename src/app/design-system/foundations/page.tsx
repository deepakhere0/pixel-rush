import type { Metadata } from "next";
import { FoundationsPage } from "@/components/design-system/foundations";

export const metadata: Metadata = { title: "Foundations" };

export default function Page() {
  return <FoundationsPage />;
}
