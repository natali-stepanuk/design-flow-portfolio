import type { Metadata } from "next";
import { ContactView, contactMetadata } from "@/app/views/contact";

export const metadata: Metadata = contactMetadata("uk");

export default function Page() {
  return <ContactView locale="uk" />;
}
