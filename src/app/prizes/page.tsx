import type { Metadata } from "next";
import { PrizesPage } from "@/components/pages/prizes-page";

export const metadata: Metadata = { title: "Prizes" };

export default function Page() {
  return <PrizesPage />;
}
