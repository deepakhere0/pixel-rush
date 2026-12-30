import type { Metadata } from "next";
import { JoinPage } from "@/components/pages/join-page";

export const metadata: Metadata = { title: "Join your team" };

export default function Page() {
  return <JoinPage />;
}
