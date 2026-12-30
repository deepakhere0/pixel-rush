import type { Metadata } from "next";
import { StatesPage } from "@/components/design-system/states";

export const metadata: Metadata = { title: "States" };

export default function Page() {
  return <StatesPage />;
}
