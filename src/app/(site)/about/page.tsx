import type { Metadata } from "next";
import { AboutView, aboutMetadata } from "@/app/views/about";

export const metadata: Metadata = aboutMetadata("uk");

export default function Page() {
  return <AboutView locale="uk" />;
}
