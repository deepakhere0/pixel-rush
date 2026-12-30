import type { Metadata } from "next";
import { RobotsPage } from "@/components/design-system/robots";

export const metadata: Metadata = { title: "Robots" };

export default function Page() {
  return <RobotsPage />;
}
