import type { Metadata } from "next";
import { GalleryPage } from "@/components/pages/gallery-page";

export const metadata: Metadata = { title: "Games" };

export default function Page() {
  return <GalleryPage />;
}
