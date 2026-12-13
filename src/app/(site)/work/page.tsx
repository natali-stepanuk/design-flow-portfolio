import type { Metadata } from "next";
import { WorkList } from "@/components/sections/WorkList";

export const metadata: Metadata = {
  title: "Роботи — Наталія Рашевська",
};

// Шапка, футер, бічні відступи й ширина контенту — у SiteShell.tsx.
export default function WorkPage() {
  return (
    <main>
      <WorkList />
    </main>
  );
}
