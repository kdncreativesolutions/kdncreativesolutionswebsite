import { META_TUTORIALS } from "./tutorials-meta";
import { LOCAL_AND_WHATSAPP_TUTORIALS } from "./tutorials-local";
import {
  GOOGLE_PATHWAY_NUMBERS,
  META_PATHWAY_NUMBERS,
  type TutorialGuide,
} from "./tutorials.types";

export * from "./tutorials.types";

export const TUTORIALS: TutorialGuide[] = [
  ...META_TUTORIALS,
  ...LOCAL_AND_WHATSAPP_TUTORIALS,
].sort((a, b) => Number(a.number) - Number(b.number));

export function getTutorialBySlug(slug: string): TutorialGuide | undefined {
  return TUTORIALS.find((guide) => guide.slug === slug);
}

export function getTutorialByNumber(number: string): TutorialGuide | undefined {
  return TUTORIALS.find((guide) => guide.number === number);
}

export function getPathwayGuides(
  pathway: "meta" | "google"
): TutorialGuide[] {
  const sequence =
    pathway === "meta" ? META_PATHWAY_NUMBERS : GOOGLE_PATHWAY_NUMBERS;
  return sequence
    .map((num) => getTutorialByNumber(num))
    .filter((g): g is TutorialGuide => Boolean(g));
}

export function getPathwayNeighbors(guide: TutorialGuide): {
  prev: TutorialGuide | null;
  next: TutorialGuide | null;
  pathwayLabel: string | null;
  pathwayGuides: TutorialGuide[];
} {
  if (guide.pathway === "meta") {
    const pathwayGuides = getPathwayGuides("meta");
    const idx = pathwayGuides.findIndex((g) => g.number === guide.number);
    return {
      prev: idx > 0 ? pathwayGuides[idx - 1] : null,
      next:
        idx >= 0 && idx < pathwayGuides.length - 1
          ? pathwayGuides[idx + 1]
          : null,
      pathwayLabel: "Meta Ecosystem Pathway",
      pathwayGuides,
    };
  }
  if (guide.pathway === "google") {
    const pathwayGuides = getPathwayGuides("google");
    const idx = pathwayGuides.findIndex((g) => g.number === guide.number);
    return {
      prev: idx > 0 ? pathwayGuides[idx - 1] : null,
      next:
        idx >= 0 && idx < pathwayGuides.length - 1
          ? pathwayGuides[idx + 1]
          : null,
      pathwayLabel: "Google Local Visibility Pathway",
      pathwayGuides,
    };
  }
  return {
    prev: null,
    next: null,
    pathwayLabel: "Messaging & Leads Hub",
    pathwayGuides: [],
  };
}
