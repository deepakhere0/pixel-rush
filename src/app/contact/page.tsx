import type { Metadata } from "next";
import { ContactPage } from "@/components/pages/contact-page";
import { contactDetails } from "@/config/site";

export const metadata: Metadata = { title: "Help and contact" };

export default function Page() {
  return <ContactPage contact={contactDetails()} />;
}
