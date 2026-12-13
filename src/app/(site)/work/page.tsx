import type { Metadata } from "next";
import { WorkList } from "@/components/sections/WorkList";
import { pageMetadata } from "../../seo";

export const metadata: Metadata = pageMetadata({
  title: "Роботи — Наталія Рашевська",
  description:
    "Кейси UX/UI дизайнерки Наталії Рашевської: дизайн мобільних застосунків і вебсайтів.",
  path: "/work",
});

// Шапка, футер, бічні відступи й ширина контенту — у SiteShell.tsx.
export default function WorkPage() {
  return (
    <main>
      <WorkList />
    </main>
  );
}
