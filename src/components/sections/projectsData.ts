import { getDictionary, type Locale } from "@/i18n";
import type { PresentationFolderProps } from "@/components/PresentationFolder/PresentationFolder";
import designFlowHome from "@/assets/projects/design-flow-home.webp";
import designFlowProcess from "@/assets/projects/design-flow-process.webp";
import designFlowContact from "@/assets/projects/design-flow-contact.webp";
import screen1 from "@/assets/projects/alerio-screen-1.webp";
import screen2 from "@/assets/projects/alerio-screen-2.webp";
import screen3 from "@/assets/projects/alerio-screen-3.webp";
import realEstateHome from "@/assets/projects/real-estate-site.webp";
import realEstateDashboard from "@/assets/projects/real-estate-moderator-dashboard.webp";
import realEstateProfile from "@/assets/projects/real-estate-realtor-profile.webp";
import prestigeHome from "@/assets/projects/prestige-time-site.webp";
import prestigeCollection from "@/assets/projects/prestige-time-collection.webp";
import prestigeProduct from "@/assets/projects/prestige-time-product.webp";

export const ALERIO_URL = "https://www.behance.net/gallery/252546013/Alerio-UXUI-Design-for-a-Food-Allergy-Management-App";
export const REAL_ESTATE_URL = "https://www.behance.net/gallery/236368861/Real-estate-site-Created-for-the-person-Moderator";
export const PRESTIGE_TIME_URL = "https://www.behance.net/gallery/259947747/Prestige-Time-Luxury-Watch-Website-UXUI";

export const DESIGN_FLOW_URL = "https://www.behance.net/gallery/260126007/Design-Flow-Personal-Portfolio-UXUI";

type ProjectId = "alerio" | "realEstate" | "prestige" | "designFlow";

// `caseSlug`: адреса кейсу `/work/<slug>`; кнопка з'являється лише для опублікованого (FeaturedProjects).
type Project = PresentationFolderProps & { caseSlug: string };

/** Дані секції «Мої проєкти» (docs/homepage.md, розділ 2а). Справжні макети: Alerio (екрани застосунку), Real Estate (кейс на Behance, Figma), Prestige Time і Design Flow (знімки зібраних сайтів). Тексти — у словниках `src/i18n`. */
export function getFeaturedProjects(locale: Locale): Record<ProjectId, Project> {
  const texts = getDictionary(locale).projects;
  const build = (
    id: ProjectId,
    project: Omit<Project, "caption" | "description" | "slides">,
    images: PresentationFolderProps["slides"][number]["src"][],
  ): Project => ({
    ...project,
    caption: texts[id].caption,
    description: texts[id].description,
    slides: images.map((src, index) => ({ src, ...texts[id].slides[index] })),
  });

  return {
    alerio: build("alerio", { title: "Alerio", caseSlug: "alerio", kind: "mobile", tone: "peach", behanceUrl: ALERIO_URL }, [screen1, screen2, screen3]),
    realEstate: build("realEstate", { title: "Real Estate", caseSlug: "real-estate", kind: "browser", tone: "sage", behanceUrl: REAL_ESTATE_URL }, [realEstateHome, realEstateDashboard, realEstateProfile]),
    prestige: build("prestige", { title: "Prestige Time", caseSlug: "prestige-time", kind: "browser", tone: "gold", behanceUrl: PRESTIGE_TIME_URL }, [prestigeHome, prestigeCollection, prestigeProduct]),
    designFlow: build("designFlow", { title: "Design Flow", caseSlug: "design-flow", kind: "browser", tone: "champagne", behanceUrl: DESIGN_FLOW_URL }, [designFlowHome, designFlowProcess, designFlowContact]),
  };
}

export const featuredProjects = getFeaturedProjects("uk");
