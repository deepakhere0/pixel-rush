import type { Metadata } from "next";
import { ComponentsPage } from "@/components/design-system/components";

export const metadata: Metadata = { title: "Components" };

export default function Page() {
  return <ComponentsPage />;
}
