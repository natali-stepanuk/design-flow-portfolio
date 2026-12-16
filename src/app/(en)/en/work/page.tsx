import type { Metadata } from "next";
import { WorkView, workMetadata } from "@/app/views/work";

export const metadata: Metadata = workMetadata("en");

export default function Page() {
  return <WorkView locale="en" />;
}
