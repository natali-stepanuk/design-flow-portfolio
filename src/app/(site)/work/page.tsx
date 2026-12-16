import type { Metadata } from "next";
import { WorkView, workMetadata } from "@/app/views/work";

export const metadata: Metadata = workMetadata("uk");

export default function Page() {
  return <WorkView locale="uk" />;
}
