import type { Metadata, Viewport } from "next";
import { Anek_Latin, Jersey_10 } from "next/font/google";
import { SampleBanner } from "@/components/sample-note";
import "@/styles/pixel-rush.css";

const anek = Anek_Latin({ subsets: ["latin"], axes: ["wdth"], variable: "--font-anek" });
const jersey = Jersey_10({ subsets: ["latin"], weight: "400", variable: "--font-jersey" });

export const metadata: Metadata = {
  title: { default: "Pixel Rush: AI Game Development Championship", template: "%s | Pixel Rush" },
  description:
    "India's AI Game Development Championship for School Students. Free, online and open to every class.",
};

export const viewport: Viewport = { themeColor: "#190a2c" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${anek.variable} ${jersey.variable}`}>
      <body>
        <SampleBanner />
        {children}
      </body>
    </html>
  );
}
