import { draftMode } from "next/headers";
import { exitPreview } from "@/app/preview/actions";
import { PreviewExitButton } from "./PreviewExitButton";

/** Індикатор режиму Preview з виходом. Поза Preview нічого не показує. */
export async function PreviewBanner() {
  if (!(await draftMode()).isEnabled) return null;

  return (
    <aside
      aria-label="Режим Preview"
      className="fixed inset-x-4 bottom-4 z-20 flex flex-wrap items-center justify-center gap-3 rounded-card border border-border-interactive bg-canvas px-4 py-3"
    >
      <p className="text-menu text-ink">Режим Preview: чернетки видно лише вам.</p>
      <form action={exitPreview}>
        <PreviewExitButton type="submit" variant="secondary">
          Вийти з Preview
        </PreviewExitButton>
      </form>
    </aside>
  );
}
