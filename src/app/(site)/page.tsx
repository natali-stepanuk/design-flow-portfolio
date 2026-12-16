import type { Metadata } from "next";
import { HomeView, homeMetadata } from "@/app/views/home";

export const metadata: Metadata = homeMetadata("uk");

export default function Page() {
  return <HomeView locale="uk" />;
}
