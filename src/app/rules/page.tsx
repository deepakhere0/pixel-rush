import type { Metadata } from "next";
import { RulesPage } from "@/components/pages/rules-page";

export const metadata: Metadata = { title: "Rules" };

export default function Page() {
  return <RulesPage />;
}
