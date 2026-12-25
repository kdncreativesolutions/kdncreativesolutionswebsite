export type TutorialCategory =
  | "Social Media Setup"
  | "Meta Business & Security"
  | "Paid Advertising"
  | "Local SEO"
  | "Messaging & Leads";

export type TutorialPathway = "meta" | "google" | "whatsapp";

export type IllustrationVariant =
  | "ig-switch-professional"
  | "fb-create-page"
  | "meta-portfolio-setup"
  | "meta-connect-ig-fb"
  | "meta-partner-access"
  | "meta-ads-billing"
  | "meta-first-ad"
  | "gbp-create-verify"
  | "gbp-user-access"
  | "wa-business-setup";

export interface IllustrationAnnotation {
  number: 1 | 2 | 3;
  label: string;
}

export interface TutorialVisual {
  variant: IllustrationVariant;
  layout: "desktop" | "mobile-comparison";
  platformName: string;
  caption: string;
  annotations: IllustrationAnnotation[];
}

export interface TutorialStep {
  id: string;
  number: string; // "01", "02", ...
  heading: string;
  summary: string;
  actions: string[];
  platformNotes?: {
    android?: string;
    iphone?: string;
    desktop?: string;
  };
  tip?: string;
  warning?: string;
}

export interface TutorialFaq {
  question: string;
  answer: string;
}

export interface TutorialGuide {
  number: string; // "01".."10"
  slug: string; // exact slug without leading/trailing slash
  title: string;
  shortTitle: string;
  seoTitle: string;
  metaDescription: string;
  focusKeyword: string;
  category: TutorialCategory;
  pathway: TutorialPathway;
  pathwayOrder?: number; // 1-based position inside Meta or Google pathway
  platforms: string[];
  difficulty: "Beginner" | "Beginner–Intermediate";
  readTime: string;
  lastVerified: string;
  summary: string;
  intro: string;
  beforeYouStart: string[];
  visual: TutorialVisual;
  steps: TutorialStep[];
  checklist: string[];
  faqs: TutorialFaq[];
  whatsappNote?: {
    heading: string;
    text: string;
  };
  linkedGuideNumbers: string[];
}

export const SITE_URL = "https://kdncreativesolutions.com";
export const KDN_BRAND_PURPLE = "#5E17EB";
export const LAST_VERIFIED = "December 2026";
export const ILLUSTRATION_LABEL =
  "Instructional Illustration (UI may vary by app version/region)";

export const TUTORIAL_CATEGORIES: Array<"All" | TutorialCategory> = [
  "All",
  "Social Media Setup",
  "Meta Business & Security",
  "Paid Advertising",
  "Local SEO",
  "Messaging & Leads",
];

// Exact Hub-and-Spoke pathway sequences from KDN Master Knowledge Hub Document
export const META_PATHWAY_NUMBERS = ["01", "02", "04", "03", "05", "06", "07"] as const;
export const GOOGLE_PATHWAY_NUMBERS = ["08", "09"] as const;
export const WHATSAPP_LINKED_TO_NUMBERS = ["01", "02", "07", "08"] as const;
