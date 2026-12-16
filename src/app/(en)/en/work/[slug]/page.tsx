import type { Metadata } from "next";
import { CaseView, caseMetadata, caseStaticParams } from "@/app/views/case";

// Шаблон чекає на дані кейсу перед показом (без заглушки).
export const instant = false;

export const generateStaticParams = () => caseStaticParams("en");

export async function generateMetadata({ params }: PageProps<"/en/work/[slug]">): Promise<Metadata> {
  return caseMetadata((await params).slug, "en");
}

export default async function CasePage({ params }: PageProps<"/en/work/[slug]">) {
  return <CaseView slug={(await params).slug} locale="en" />;
}
