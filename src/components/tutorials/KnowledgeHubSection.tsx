import { Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookMarked,
  Building2,
  CheckCircle2,
  Clock,
  CreditCard,
  Flag,
  Instagram,
  Link2,
  MapPin,
  Megaphone,
  MessageCircle,
  MonitorSmartphone,
  ShieldCheck,
  UserPlus,
} from "lucide-react";
import {
  GOOGLE_PATHWAY_NUMBERS,
  KDN_BRAND_PURPLE,
  LAST_VERIFIED,
  META_PATHWAY_NUMBERS,
  TUTORIALS,
  TUTORIAL_CATEGORIES,
  getTutorialByNumber,
  type TutorialCategory,
  type TutorialGuide,
} from "@/data/tutorials";

type PathwayFilter = "all" | "meta" | "google" | "whatsapp";

interface CardVisualTheme {
  gradient: string;
  iconBg: string;
  iconColor: string;
  accentText: string;
  platformTag: string;
  Icon: typeof Instagram;
}

const CARD_THEMES: Record<string, CardVisualTheme> = {
  "01": {
    gradient: "from-fuchsia-50 via-pink-50/80 to-amber-50/70",
    iconBg: "bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF]",
    iconColor: "text-white",
    accentText: "text-pink-700",
    platformTag: "Instagram",
    Icon: Instagram,
  },
  "02": {
    gradient: "from-[#E7F3FF] via-sky-50 to-indigo-50/70",
    iconBg: "bg-[#1877F2]",
    iconColor: "text-white",
    accentText: "text-[#1877F2]",
    platformTag: "Facebook",
    Icon: Flag,
  },
  "03": {
    gradient: "from-indigo-50 via-blue-50/80 to-violet-50/70",
    iconBg: "bg-[#0866FF]",
    iconColor: "text-white",
    accentText: "text-[#0866FF]",
    platformTag: "Meta Business",
    Icon: Building2,
  },
  "04": {
    gradient: "from-violet-50 via-fuchsia-50/60 to-sky-50/80",
    iconBg: "bg-gradient-to-r from-[#1877F2] to-[#DD2A7B]",
    iconColor: "text-white",
    accentText: "text-[#5E17EB]",
    platformTag: "FB + Instagram",
    Icon: Link2,
  },
  "05": {
    gradient: "from-[#F3EEFF] via-violet-50 to-indigo-50/70",
    iconBg: "bg-[#5E17EB]",
    iconColor: "text-white",
    accentText: "text-[#5E17EB]",
    platformTag: "Security & Access",
    Icon: ShieldCheck,
  },
  "06": {
    gradient: "from-sky-50 via-indigo-50/70 to-violet-50/70",
    iconBg: "bg-[#0866FF]",
    iconColor: "text-white",
    accentText: "text-[#0866FF]",
    platformTag: "Meta Billing",
    Icon: CreditCard,
  },
  "07": {
    gradient: "from-emerald-50/80 via-sky-50/70 to-indigo-50/70",
    iconBg: "bg-[#16A34A]",
    iconColor: "text-white",
    accentText: "text-emerald-700",
    platformTag: "Meta Ads Manager",
    Icon: Megaphone,
  },
  "08": {
    gradient: "from-[#E8F0FE] via-sky-50 to-emerald-50/60",
    iconBg: "bg-[#1A73E8]",
    iconColor: "text-white",
    accentText: "text-[#1A73E8]",
    platformTag: "Google Maps",
    Icon: MapPin,
  },
  "09": {
    gradient: "from-[#E8F0FE] via-cyan-50/70 to-sky-50",
    iconBg: "bg-[#1A73E8]",
    iconColor: "text-white",
    accentText: "text-[#1A73E8]",
    platformTag: "Google Access",
    Icon: UserPlus,
  },
  "10": {
    gradient: "from-[#E7F8ED] via-emerald-50 to-teal-50/80",
    iconBg: "bg-[#25D366]",
    iconColor: "text-white",
    accentText: "text-emerald-700",
    platformTag: "WhatsApp Business",
    Icon: MessageCircle,
  },
};

function getPathwayBadge(guide: TutorialGuide): {
  label: string;
  classes: string;
} {
  if (guide.pathway === "meta") {
    return {
      label: `Meta · ${guide.pathwayOrder}/7`,
      classes: "bg-white/90 text-[#5E17EB] ring-1 ring-[#5E17EB]/15",
    };
  }
  if (guide.pathway === "google") {
    return {
      label: `Google · ${guide.pathwayOrder}/2`,
      classes: "bg-white/90 text-[#1A73E8] ring-1 ring-[#1A73E8]/20",
    };
  }
  return {
    label: "Hub Guide · Links 01, 02, 07, 08",
    classes: "bg-white/90 text-emerald-700 ring-1 ring-emerald-600/20",
  };
}

export function KnowledgeHubSection({ query = "" }: { query?: string }) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | TutorialCategory
  >("All");
  const [selectedPathway, setSelectedPathway] = useState<PathwayFilter>("all");

  const trimmedQuery = query.trim().toLowerCase();

  const filteredTutorials = useMemo(() => {
    return TUTORIALS.filter((guide) => {
      const matchesCategory =
        selectedCategory === "All" || guide.category === selectedCategory;
      const matchesPathway =
        selectedPathway === "all" || guide.pathway === selectedPathway;
      if (!matchesCategory || !matchesPathway) return false;
      if (!trimmedQuery) return true;
      const haystack = [
        guide.number,
        guide.title,
        guide.summary,
        guide.category,
        guide.focusKeyword,
        ...guide.platforms,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(trimmedQuery);
    });
  }, [selectedCategory, selectedPathway, trimmedQuery]);

  const metaSequence = META_PATHWAY_NUMBERS.map((n) =>
    getTutorialByNumber(n)
  ).filter((g): g is TutorialGuide => Boolean(g));
  const googleSequence = GOOGLE_PATHWAY_NUMBERS.map((n) =>
    getTutorialByNumber(n)
  ).filter((g): g is TutorialGuide => Boolean(g));
  const waGuide = getTutorialByNumber("10");

  const showingFullSet =
    selectedCategory === "All" &&
    selectedPathway === "all" &&
    !trimmedQuery &&
    filteredTutorials.length === 10;

  return (
    <section
      id="tutorials"
      className="scroll-mt-24 border-t border-black/5 bg-surface-muted/55 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white shadow-soft"
              style={{ backgroundColor: KDN_BRAND_PURPLE }}
            >
              <BookMarked className="h-3.5 w-3.5" />
              Knowledge Hub
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white px-3 py-1 text-[11px] font-semibold text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Verified {LAST_VERIFIED}
            </span>
            <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-ink-soft ring-1 ring-black/5">
              10 Beginner Guides
            </span>
          </div>

          <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
            Step-by-Step Digital Marketing Setup Guides
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-soft sm:text-[15.5px]">
            Follow our recommended pathways below to set up, connect, secure,
            and manage your core marketing accounts independently — zero
            technical jargon and no sharing personal passwords.
          </p>
        </div>

        {/* Clean Hub-and-Spoke Pathway Cards */}
        <div className="mt-8 grid gap-4 lg:grid-cols-[1.5fr_1fr_0.95fr]">
          {/* Meta Ecosystem Pathway */}
          <div
            className={`group/path flex flex-col justify-between rounded-2xl border bg-white p-5 transition-all ${
              selectedPathway === "meta"
                ? "border-[#5E17EB] shadow-brand/20 ring-2 ring-[#5E17EB]/15"
                : "border-neutral-200/80 shadow-soft hover:border-[#5E17EB]/40"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <button
                type="button"
                onClick={() =>
                  setSelectedPathway((p) => (p === "meta" ? "all" : "meta"))
                }
                className="flex cursor-pointer items-center gap-3 text-left"
              >
                <span
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-white shadow-sm"
                  style={{ backgroundColor: KDN_BRAND_PURPLE }}
                >
                  <ShieldCheck className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-ink">
                    Meta Ecosystem Pathway
                  </p>
                  <p className="text-[11px] text-ink-soft">
                    Follow in order for clean ownership & ads
                  </p>
                </div>
              </button>
              <button
                type="button"
                onClick={() =>
                  setSelectedPathway((p) => (p === "meta" ? "all" : "meta"))
                }
                className={`cursor-pointer rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider transition-colors ${
                  selectedPathway === "meta"
                    ? "bg-[#5E17EB] text-white"
                    : "bg-brand-soft text-[#5E17EB] hover:bg-[#5E17EB] hover:text-white"
                }`}
              >
                {selectedPathway === "meta" ? "Filtered" : "7 steps"}
              </button>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-neutral-100 pt-3.5">
              {metaSequence.map((g, idx) => (
                <span key={g.number} className="inline-flex items-center gap-1">
                  <Link
                    to="/$slug"
                    params={{ slug: g.slug }}
                    title={`Guide ${g.number}: ${g.title}`}
                    className="inline-flex h-7 min-w-8 items-center justify-center rounded-lg border border-[#5E17EB]/20 bg-brand-soft/45 px-2 text-[11px] font-bold text-[#5E17EB] transition-all hover:-translate-y-0.5 hover:bg-[#5E17EB] hover:text-white"
                  >
                    {g.number}
                  </Link>
                  {idx < metaSequence.length - 1 && (
                    <ArrowRight className="h-3 w-3 text-[#5E17EB]/45" />
                  )}
                </span>
              ))}
            </div>
          </div>

          {/* Google Local Visibility Pathway */}
          <div
            className={`flex flex-col justify-between rounded-2xl border bg-white p-5 transition-all ${
              selectedPathway === "google"
                ? "border-[#1A73E8] ring-2 ring-[#1A73E8]/15"
                : "border-neutral-200/80 shadow-soft hover:border-[#1A73E8]/40"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <button
                type="button"
                onClick={() =>
                  setSelectedPathway((p) => (p === "google" ? "all" : "google"))
                }
                className="flex cursor-pointer items-center gap-3 text-left"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#1A73E8] text-white shadow-sm">
                  <MapPin className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-ink">
                    Google Local Visibility
                  </p>
                  <p className="text-[11px] text-ink-soft">
                    Rank on Maps & share safe Manager access
                  </p>
                </div>
              </button>
              <button
                type="button"
                onClick={() =>
                  setSelectedPathway((p) => (p === "google" ? "all" : "google"))
                }
                className={`cursor-pointer rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider transition-colors ${
                  selectedPathway === "google"
                    ? "bg-[#1A73E8] text-white"
                    : "bg-[#E8F0FE] text-[#1A73E8] hover:bg-[#1A73E8] hover:text-white"
                }`}
              >
                {selectedPathway === "google" ? "Filtered" : "2 steps"}
              </button>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-neutral-100 pt-3.5">
              {googleSequence.map((g, idx) => (
                <span key={g.number} className="inline-flex items-center gap-1.5">
                  <Link
                    to="/$slug"
                    params={{ slug: g.slug }}
                    title={g.title}
                    className="inline-flex h-7 items-center rounded-lg border border-[#1A73E8]/20 bg-[#E8F0FE]/70 px-2.5 text-[11px] font-bold text-[#1A73E8] transition-all hover:-translate-y-0.5 hover:bg-[#1A73E8] hover:text-white"
                  >
                    {g.number} · {idx === 0 ? "Create" : "Access"}
                  </Link>
                  {idx < googleSequence.length - 1 && (
                    <ArrowRight className="h-3 w-3 text-[#1A73E8]/50" />
                  )}
                </span>
              ))}
            </div>
          </div>

          {/* WhatsApp Inquiry Hub */}
          <div
            className={`flex flex-col justify-between rounded-2xl border bg-white p-5 transition-all ${
              selectedPathway === "whatsapp"
                ? "border-[#25D366] ring-2 ring-[#25D366]/20"
                : "border-neutral-200/80 shadow-soft hover:border-[#25D366]/50"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <button
                type="button"
                onClick={() =>
                  setSelectedPathway((p) =>
                    p === "whatsapp" ? "all" : "whatsapp"
                  )
                }
                className="flex cursor-pointer items-center gap-3 text-left"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#25D366] text-white shadow-sm">
                  <MessageCircle className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-ink">
                    WhatsApp Leads
                  </p>
                  <p className="text-[11px] text-ink-soft">
                    Capture instant inquiries everywhere
                  </p>
                </div>
              </button>
              <button
                type="button"
                onClick={() =>
                  setSelectedPathway((p) =>
                    p === "whatsapp" ? "all" : "whatsapp"
                  )
                }
                className={`cursor-pointer rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider transition-colors ${
                  selectedPathway === "whatsapp"
                    ? "bg-emerald-600 text-white"
                    : "bg-[#E7F8ED] text-emerald-700 hover:bg-emerald-600 hover:text-white"
                }`}
              >
                {selectedPathway === "whatsapp" ? "Filtered" : "Guide 10"}
              </button>
            </div>
            {waGuide && (
              <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-neutral-100 pt-3.5">
                <Link
                  to="/$slug"
                  params={{ slug: waGuide.slug }}
                  className="inline-flex h-7 items-center gap-1.5 rounded-lg border border-emerald-200 bg-[#E7F8ED]/80 px-2.5 text-[11px] font-bold text-emerald-700 transition-all hover:-translate-y-0.5 hover:bg-emerald-600 hover:text-white"
                >
                  Connects into 01, 02, 07 & 08
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Category Filter Bar */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-b border-black/5 pb-5">
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter tutorials by category"
          >
            {TUTORIAL_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-all ${
                    active
                      ? "text-white shadow-soft"
                      : "border border-neutral-200 bg-white text-ink-soft hover:border-[#5E17EB]/40 hover:text-[#5E17EB]"
                  }`}
                  style={
                    active ? { backgroundColor: KDN_BRAND_PURPLE } : undefined
                  }
                >
                  {category}
                </button>
              );
            })}
            {(selectedPathway !== "all" || selectedCategory !== "All") && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSelectedPathway("all");
                }}
                className="cursor-pointer rounded-full border border-dashed border-neutral-300 bg-transparent px-3 py-1.5 text-xs font-semibold text-ink-soft hover:border-ink hover:text-ink"
              >
                Reset
              </button>
            )}
          </div>

          <p className="text-xs font-medium text-ink-soft">
            Showing{" "}
            <span className="font-semibold text-ink">
              {filteredTutorials.length}
            </span>{" "}
            of {TUTORIALS.length} tutorials
          </p>
        </div>

        {/* Tutorials Grid */}
        {filteredTutorials.length === 0 ? (
          <div className="mt-7 rounded-3xl border bg-white p-10 text-center shadow-soft">
            <h3 className="font-display text-xl font-bold text-ink">
              No tutorials match your filter
            </h3>
            <p className="mt-1.5 text-sm text-ink-soft">
              Reset the filter or search query to view all {TUTORIALS.length}{" "}
              Knowledge Hub setup guides.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSelectedPathway("all");
              }}
              className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full bg-ink px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#5E17EB]"
            >
              Show all tutorials
            </button>
          </div>
        ) : (
          <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredTutorials.map((guide, index) => {
              const theme = CARD_THEMES[guide.number] ?? CARD_THEMES["05"];
              const Icon = theme.Icon;
              const pathwayBadge = getPathwayBadge(guide);
              const isFeaturedWa = showingFullSet && index === 9;

              if (isFeaturedWa) {
                return (
                  <Link
                    key={guide.slug}
                    to="/$slug"
                    params={{ slug: guide.slug }}
                    className="group grid overflow-hidden rounded-3xl border border-neutral-200/90 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-[#25D366]/60 md:col-span-2 lg:col-span-3 lg:grid-cols-[340px_1fr]"
                  >
                    {/* Left Visual Preview Panel */}
                    <div
                      className={`relative flex flex-col justify-between overflow-hidden bg-gradient-to-br p-6 ${theme.gradient}`}
                    >
                      <div
                        aria-hidden
                        className="pointer-events-none absolute -bottom-8 -right-4 font-display text-[120px] font-bold leading-none text-emerald-900/[0.06]"
                      >
                        10
                      </div>
                      <div className="flex items-center justify-between">
                        <span
                          className={`grid h-12 w-12 place-items-center rounded-2xl shadow-md transition-transform duration-300 group-hover:scale-105 ${theme.iconBg} ${theme.iconColor}`}
                        >
                          <Icon className="h-6 w-6" />
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${pathwayBadge.classes}`}
                        >
                          Messaging & Leads
                        </span>
                      </div>

                      <div className="mt-6 grid grid-cols-2 gap-2 text-[11px]">
                        {[
                          "Greeting Message",
                          "Away Reply",
                          "Quick Replies",
                          "Lead Labels",
                        ].map((chip) => (
                          <span
                            key={chip}
                            className="inline-flex items-center gap-1 rounded-xl bg-white/90 px-2.5 py-1.5 font-semibold text-emerald-800 shadow-xs ring-1 ring-emerald-900/5"
                          >
                            <CheckCircle2 className="h-3 w-3 shrink-0 text-[#25D366]" />
                            {chip}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Right Content */}
                    <div className="flex flex-col justify-between p-6 sm:p-8">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white"
                            style={{ backgroundColor: KDN_BRAND_PURPLE }}
                          >
                            Guide {guide.number}
                          </span>
                          <span className="rounded-full bg-[#E7F8ED] px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                            Connected into Guides 01, 02, 07 & 08
                          </span>
                        </div>
                        <h3 className="mt-3 font-display text-2xl font-bold leading-snug tracking-tight text-ink transition-colors group-hover:text-emerald-700">
                          {guide.title}
                        </h3>
                        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft sm:text-[15px]">
                          {guide.summary}
                        </p>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-100 pt-4">
                        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-ink-soft">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5 text-emerald-600" />
                            {guide.readTime}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MonitorSmartphone className="h-3.5 w-3.5 text-emerald-600" />
                            {guide.steps.length} steps · {guide.platforms.join(" & ")}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white transition-colors group-hover:bg-emerald-600">
                          Open Guide 10
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              }

              return (
                <Link
                  key={guide.slug}
                  to="/$slug"
                  params={{ slug: guide.slug }}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-neutral-200/90 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-[#5E17EB]/50"
                >
                  {/* Visual Platform Header Strip */}
                  <div
                    className={`relative flex h-28 items-center justify-between overflow-hidden border-b border-black/[0.04] bg-gradient-to-br px-5 ${theme.gradient}`}
                  >
                    {/* Subtle dot-grid texture */}
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 opacity-[0.28]"
                      style={{
                        backgroundImage:
                          "radial-gradient(circle, rgba(17,17,17,0.18) 1px, transparent 1px)",
                        backgroundSize: "14px 14px",
                      }}
                    />
                    {/* Watermark guide number */}
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -bottom-4 right-4 font-display text-[84px] font-bold leading-none text-black/[0.055] transition-transform duration-500 group-hover:scale-105"
                    >
                      {guide.number}
                    </span>

                    <div className="relative flex items-center gap-3">
                      <span
                        className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl shadow-md transition-transform duration-300 group-hover:scale-105 ${theme.iconBg} ${theme.iconColor}`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <span
                          className="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold text-white"
                          style={{ backgroundColor: KDN_BRAND_PURPLE }}
                        >
                          Guide {guide.number}
                        </span>
                        <p
                          className={`mt-1 text-[11px] font-bold ${theme.accentText}`}
                        >
                          {theme.platformTag}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`relative self-start mt-4 rounded-full px-2.5 py-0.5 text-[10px] font-semibold backdrop-blur-sm ${pathwayBadge.classes}`}
                    >
                      {pathwayBadge.label}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-soft/75">
                      {guide.category}
                    </p>

                    <h3 className="mt-1.5 font-display text-[17.5px] font-bold leading-snug tracking-tight text-ink transition-colors group-hover:text-[#5E17EB]">
                      {guide.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-ink-soft">
                      {guide.summary}
                    </p>

                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-neutral-100 pt-3.5 text-xs">
                      <div className="flex items-center gap-3 text-ink-soft">
                        <span className="inline-flex items-center gap-1 font-medium">
                          <Clock className="h-3.5 w-3.5 text-[#5E17EB]" />
                          {guide.readTime}
                        </span>
                        <span className="inline-flex items-center gap-1 font-medium">
                          <MonitorSmartphone className="h-3.5 w-3.5 text-[#5E17EB]" />
                          {guide.steps.length} steps
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1 font-semibold text-ink transition-colors group-hover:text-[#5E17EB]">
                        Start guide
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
