import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookMarked,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Lightbulb,
  Link2,
  MessageCircle,
  MonitorSmartphone,
  Share2,
  ShieldCheck,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { AnnotatedIllustration } from "@/components/tutorials/AnnotatedIllustration";
import {
  KDN_BRAND_PURPLE,
  SITE_URL,
  getPathwayNeighbors,
  getTutorialByNumber,
  getTutorialBySlug,
  type TutorialGuide,
} from "@/data/tutorials";

export const Route = createFileRoute("/$slug")({
  loader: ({ params }) => {
    const cleanSlug = params.slug.replace(/\/+$/, "");
    const guide = getTutorialBySlug(cleanSlug);
    if (!guide) {
      throw notFound();
    }
    return { guide };
  },
  head: ({ loaderData }) => {
    if (!loaderData?.guide) {
      return {
        meta: [{ title: "Page Not Found | KDN Creative Solutions" }],
      };
    }

    const { guide } = loaderData;
    const canonicalUrl = `${SITE_URL}/${guide.slug}/`;

    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "HowTo",
          name: guide.title,
          description: guide.metaDescription,
          dateModified: "2026-12-01",
          url: canonicalUrl,
          step: guide.steps.map((step, idx) => ({
            "@type": "HowToStep",
            position: idx + 1,
            name: `STEP ${step.number}: ${step.heading}`,
            text: [step.summary, ...step.actions].join(" "),
            url: `${canonicalUrl}#${step.id}`,
          })),
        },
        {
          "@type": "FAQPage",
          mainEntity: guide.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: `${SITE_URL}/`,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Knowledge Hub",
              item: `${SITE_URL}/blog#tutorials`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: guide.shortTitle,
              item: canonicalUrl,
            },
          ],
        },
      ],
    };

    return {
      meta: [
        { title: guide.seoTitle },
        { name: "description", content: guide.metaDescription },
        {
          name: "keywords",
          content: `${guide.focusKeyword}, ${guide.category}, KDN Creative Solutions tutorial`,
        },
        { property: "og:type", content: "article" },
        { property: "og:site_name", content: "KDN Creative Solutions" },
        { property: "og:title", content: guide.seoTitle },
        { property: "og:description", content: guide.metaDescription },
        { property: "og:url", content: canonicalUrl },
        { name: "twitter:title", content: guide.seoTitle },
        { name: "twitter:description", content: guide.metaDescription },
      ],
      links: [{ rel: "canonical", href: canonicalUrl }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(jsonLd),
        },
      ],
    };
  },
  notFoundComponent: TutorialNotFound,
  component: TutorialGuidePage,
});

function TutorialNotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-6 py-24 text-center">
      <h1 className="font-display text-7xl font-bold text-gradient-brand">
        404
      </h1>
      <h2 className="mt-4 font-display text-2xl font-bold text-ink">
        Page not found
      </h2>
      <p className="mt-2 text-sm text-ink-soft">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
        Explore our Knowledge Hub tutorials or return home.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          to="/blog"
          hash="tutorials"
          className="inline-flex items-center justify-center rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand"
        >
          Browse Tutorials
        </Link>
        <Link
          to="/"
          className="inline-flex items-center justify-center rounded-full border px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-brand hover:text-brand"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}

function TutorialGuidePage() {
  const { guide } = Route.useLoaderData();
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>(guide.steps[0]?.id ?? "");
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});
  const [copied, setCopied] = useState(false);

  const { prev, next, pathwayLabel, pathwayGuides } = getPathwayNeighbors(guide);
  const waGuide = getTutorialByNumber("10");
  const linkedGuides = guide.linkedGuideNumbers
    .map((num) => getTutorialByNumber(num))
    .filter((g): g is TutorialGuide => Boolean(g));
  const shareUrl = `${SITE_URL}/${guide.slug}/`;
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(guide.title);

  useEffect(() => {
    setCheckedItems({});
    setActiveId(guide.steps[0]?.id ?? "");
  }, [guide.slug, guide.steps]);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [guide.slug]);

  useEffect(() => {
    const ids = [...guide.steps.map((s) => s.id), "checklist", "faq"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-110px 0px -60% 0px", threshold: 0.1 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [guide]);

  const toggleCheck = (index: number) => {
    setCheckedItems((prevState) => ({
      ...prevState,
      [index]: !prevState[index],
    }));
  };

  const completedCount = Object.values(checkedItems).filter(Boolean).length;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="overflow-x-clip">
      {/* Reading Progress Bar */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5 bg-transparent"
      >
        <div
          className="h-full transition-[width] duration-150"
          style={{ width: `${progress}%`, backgroundColor: KDN_BRAND_PURPLE }}
        />
      </div>

      <article className="mx-auto max-w-7xl px-6 pb-16 pt-4 sm:px-8 sm:pt-6">
        <div className="mx-auto max-w-4xl">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-ink-soft"
          >
            <Link to="/" className="transition-colors hover:text-brand">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-ink-soft/50" />
            <Link
              to="/blog"
              hash="tutorials"
              className="transition-colors hover:text-brand"
            >
              Knowledge Hub
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-ink-soft/50" />
            <span className="truncate max-w-[240px] text-ink sm:max-w-md">
              Guide {guide.number}
            </span>
          </nav>

          {/* Badges */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-bold text-white"
              style={{ backgroundColor: KDN_BRAND_PURPLE }}
            >
              <BookMarked className="h-3.5 w-3.5" />
              Guide {guide.number}
            </span>
            <span className="rounded-full bg-brand-soft px-3 py-1 font-semibold uppercase tracking-wider text-[#5E17EB]">
              {guide.category}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Last Verified: {guide.lastVerified}
            </span>
            <span className="inline-flex items-center gap-1 text-ink-soft">
              <Clock className="h-3.5 w-3.5" />
              {guide.readTime}
            </span>
            <span className="inline-flex items-center gap-1 text-ink-soft">
              <MonitorSmartphone className="h-3.5 w-3.5" />
              {guide.platforms.join(" · ")}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold leading-[1.1] tracking-tight text-ink sm:text-[42px]">
            {guide.title}
          </h1>

          <p className="mt-3.5 text-base leading-relaxed text-ink-soft sm:text-[17px]">
            {guide.intro}
          </p>

          {/* Pathway Sequence Bar */}
          {pathwayGuides.length > 0 && (
            <div className="mt-6 rounded-2xl border border-neutral-200 bg-surface-muted/70 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ink">
                  <ShieldCheck
                    className="h-4 w-4"
                    style={{ color: KDN_BRAND_PURPLE }}
                  />
                  {pathwayLabel}
                </span>
                <Link
                  to="/blog"
                  hash="tutorials"
                  className="text-xs font-semibold text-[#5E17EB] hover:underline"
                >
                  All 10 tutorials
                </Link>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                {pathwayGuides.map((g, idx) => {
                  const isCurrent = g.number === guide.number;
                  return (
                    <span
                      key={g.number}
                      className="inline-flex items-center gap-1"
                    >
                      <Link
                        to="/$slug"
                        params={{ slug: g.slug }}
                        title={g.title}
                        className={`inline-flex h-7 items-center gap-1 rounded-full border px-2.5 text-[11px] font-bold transition-colors ${
                          isCurrent
                            ? "border-[#5E17EB] text-white"
                            : "border-neutral-200 bg-white text-ink-soft hover:border-[#5E17EB]/50 hover:text-[#5E17EB]"
                        }`}
                        style={
                          isCurrent
                            ? { backgroundColor: KDN_BRAND_PURPLE }
                            : undefined
                        }
                      >
                        {g.number}
                        <span className="hidden sm:inline font-medium">
                          · {g.shortTitle.split(" ").slice(0, 2).join(" ")}
                        </span>
                      </Link>
                      {idx < pathwayGuides.length - 1 && (
                        <ArrowRight className="h-3 w-3 text-neutral-400" />
                      )}
                    </span>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Annotated Visual Illustration */}
        <div className="mx-auto mt-8 max-w-5xl">
          <AnnotatedIllustration visual={guide.visual} />
        </div>

        {/* Main Content + Sticky Sidebar */}
        <div className="mx-auto mt-10 grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_285px] lg:items-start">
          <div className="min-w-0">
            {/* Before You Start Box */}
            <div className="rounded-3xl border border-[#5E17EB]/20 bg-brand-soft/35 p-6 sm:p-7">
              <p
                className="text-xs font-bold uppercase tracking-widest"
                style={{ color: KDN_BRAND_PURPLE }}
              >
                Before You Start
              </p>
              <h2 className="mt-1.5 font-display text-xl font-bold text-ink">
                Have these ready ({guide.difficulty})
              </h2>
              <ul className="mt-4 space-y-2.5">
                {guide.beforeYouStart.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-soft"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: KDN_BRAND_PURPLE }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Numbered Steps (Featured Snippet Targeted: STEP 01...) */}
            <div className="mt-10 space-y-8">
              {guide.steps.map((step) => (
                <section
                  key={step.id}
                  id={step.id}
                  className="scroll-mt-28 rounded-3xl border border-neutral-200 bg-white p-6 shadow-soft sm:p-8"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className="inline-flex items-center rounded-full px-3 py-1 font-display text-xs font-bold uppercase tracking-widest text-white"
                      style={{ backgroundColor: KDN_BRAND_PURPLE }}
                    >
                      STEP {step.number}
                    </span>
                    <h2 className="font-display text-xl font-bold leading-snug tracking-tight text-ink sm:text-2xl">
                      {step.heading}
                    </h2>
                  </div>

                  <p className="mt-3 text-[15.5px] leading-relaxed text-ink-soft">
                    {step.summary}
                  </p>

                  <ol className="mt-4 space-y-3">
                    {step.actions.map((action, idx) => (
                      <li
                        key={action}
                        className="flex items-start gap-3 text-[15px] leading-relaxed text-ink"
                      >
                        <span
                          className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border text-xs font-bold"
                          style={{
                            borderColor: "rgba(94, 23, 235, 0.35)",
                            color: KDN_BRAND_PURPLE,
                            backgroundColor: "rgba(94, 23, 235, 0.06)",
                          }}
                        >
                          {idx + 1}
                        </span>
                        <span>{action}</span>
                      </li>
                    ))}
                  </ol>

                  {step.platformNotes && (
                    <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                      {step.platformNotes.android && (
                        <div className="rounded-xl border border-neutral-200 bg-surface-muted/70 p-3.5 text-xs leading-relaxed text-ink-soft">
                          <p className="font-bold uppercase tracking-wider text-ink">
                            Android Tip
                          </p>
                          <p className="mt-1">{step.platformNotes.android}</p>
                        </div>
                      )}
                      {step.platformNotes.iphone && (
                        <div className="rounded-xl border border-neutral-200 bg-surface-muted/70 p-3.5 text-xs leading-relaxed text-ink-soft">
                          <p className="font-bold uppercase tracking-wider text-ink">
                            iPhone Tip
                          </p>
                          <p className="mt-1">{step.platformNotes.iphone}</p>
                        </div>
                      )}
                      {step.platformNotes.desktop && (
                        <div className="rounded-xl border border-neutral-200 bg-surface-muted/70 p-3.5 text-xs leading-relaxed text-ink-soft sm:col-span-2">
                          <p className="font-bold uppercase tracking-wider text-ink">
                            Desktop Tip
                          </p>
                          <p className="mt-1">{step.platformNotes.desktop}</p>
                        </div>
                      )}
                    </div>
                  )}

                  {step.tip && (
                    <div
                      className="mt-5 flex items-start gap-3 rounded-2xl border-l-4 bg-brand-soft/45 p-4 text-sm leading-relaxed text-ink"
                      style={{ borderLeftColor: KDN_BRAND_PURPLE }}
                    >
                      <Lightbulb
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: KDN_BRAND_PURPLE }}
                      />
                      <div>
                        <strong className="font-semibold">Pro Tip:</strong>{" "}
                        {step.tip}
                      </div>
                    </div>
                  )}

                  {step.warning && (
                    <div className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-200 border-l-4 border-l-amber-500 bg-amber-50/70 p-4 text-sm leading-relaxed text-amber-950">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                      <div>
                        <strong className="font-semibold">Watch out:</strong>{" "}
                        {step.warning}
                      </div>
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* Interactive Completion Checklist */}
            <section
              id="checklist"
              className="mt-10 scroll-mt-28 rounded-3xl border border-neutral-200 bg-white p-6 shadow-soft sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span
                    className="inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white"
                    style={{ backgroundColor: KDN_BRAND_PURPLE }}
                  >
                    Quick Checklist
                  </span>
                  <h2 className="mt-2.5 font-display text-2xl font-bold text-ink">
                    Verify everything is done right
                  </h2>
                </div>
                <span className="rounded-full bg-surface-muted px-3 py-1 text-xs font-semibold text-ink">
                  {completedCount} / {guide.checklist.length} checked
                </span>
              </div>

              <div className="mt-5 space-y-2.5">
                {guide.checklist.map((item, idx) => {
                  const checked = Boolean(checkedItems[idx]);
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleCheck(idx)}
                      className={`flex w-full cursor-pointer items-start gap-3 rounded-2xl border p-3.5 text-left text-sm transition-all ${
                        checked
                          ? "border-emerald-200 bg-emerald-50/60 text-emerald-950"
                          : "border-neutral-200 bg-surface-muted/50 text-ink hover:border-[#5E17EB]/40"
                      }`}
                    >
                      <span
                        className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border transition-colors ${
                          checked
                            ? "border-emerald-600 bg-emerald-600 text-white"
                            : "border-neutral-300 bg-white"
                        }`}
                      >
                        {checked && <Check className="h-3.5 w-3.5" />}
                      </span>
                      <span className={checked ? "line-through opacity-80" : ""}>
                        {item}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* WhatsApp Inquiry Integration Callout (Guides 01, 02, 07, 08) */}
            {guide.whatsappNote && waGuide && (
              <section className="mt-8 rounded-3xl border border-emerald-200 bg-emerald-50/60 p-6 sm:p-7">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3.5">
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-[#25D366] text-white">
                      <MessageCircle className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                        Messaging & Leads · Guide 10
                      </p>
                      <h3 className="mt-0.5 font-display text-lg font-bold text-ink">
                        {guide.whatsappNote.heading}
                      </h3>
                      <p className="mt-1 text-sm text-ink-soft">
                        {guide.whatsappNote.text}
                      </p>
                    </div>
                  </div>
                  <Link
                    to="/$slug"
                    params={{ slug: waGuide.slug }}
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-700"
                  >
                    Open Guide 10
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </section>
            )}

            {/* Guide 10 Backlinks to Guides 01, 02, 07, 08 */}
            {guide.number === "10" && linkedGuides.length > 0 && (
              <section className="mt-8 rounded-3xl border border-neutral-200 bg-surface-muted/60 p-6 sm:p-7">
                <p
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: KDN_BRAND_PURPLE }}
                >
                  Where to Connect WhatsApp Next
                </p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {linkedGuides.map((lg) => (
                    <Link
                      key={lg.number}
                      to="/$slug"
                      params={{ slug: lg.slug }}
                      className="group flex items-center justify-between gap-3 rounded-2xl border border-neutral-200 bg-white p-4 transition-all hover:border-[#5E17EB]/50"
                    >
                      <div>
                        <span
                          className="text-[10px] font-bold uppercase tracking-wider"
                          style={{ color: KDN_BRAND_PURPLE }}
                        >
                          Guide {lg.number} · {lg.category}
                        </span>
                        <p className="mt-0.5 font-display text-sm font-bold text-ink group-hover:text-[#5E17EB]">
                          {lg.shortTitle}
                        </p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-soft group-hover:text-[#5E17EB]" />
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* FAQ Section (People Also Ask) */}
            <section id="faq" className="mt-10 scroll-mt-28">
              <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-soft sm:p-8">
                <span className="inline-flex items-center rounded-full bg-brand-soft px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-[#5E17EB]">
                  Frequently Asked Questions
                </span>
                <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink">
                  Common questions (People Also Ask)
                </h2>
                <Accordion
                  type="multiple"
                  defaultValue={["faq-0"]}
                  className="mt-4"
                >
                  {guide.faqs.map((faq, idx) => (
                    <AccordionItem key={faq.question} value={`faq-${idx}`}>
                      <AccordionTrigger className="font-display text-base font-semibold text-ink hover:text-[#5E17EB] hover:no-underline sm:text-[17px]">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-[15px] leading-relaxed text-ink-soft">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </section>

            {/* Previous / Next Pathway Navigation */}
            {(prev || next) && (
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {prev ? (
                  <Link
                    to="/$slug"
                    params={{ slug: prev.slug }}
                    className="group rounded-2xl border border-neutral-200 bg-white p-5 transition-all hover:border-[#5E17EB]/50 hover:shadow-soft"
                  >
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-soft">
                      <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                      Previous · Guide {prev.number}
                    </span>
                    <p className="mt-2 font-display text-sm font-bold text-ink group-hover:text-[#5E17EB] sm:text-base">
                      {prev.shortTitle}
                    </p>
                  </Link>
                ) : (
                  <div className="hidden sm:block" />
                )}

                {next && (
                  <Link
                    to="/$slug"
                    params={{ slug: next.slug }}
                    className="group rounded-2xl border border-neutral-200 bg-white p-5 text-left transition-all hover:border-[#5E17EB]/50 hover:shadow-soft sm:text-right"
                  >
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-soft sm:flex-row-reverse">
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      Next · Guide {next.number}
                    </span>
                    <p className="mt-2 font-display text-sm font-bold text-ink group-hover:text-[#5E17EB] sm:text-base">
                      {next.shortTitle}
                    </p>
                  </Link>
                )}
              </div>
            )}
          </div>

          {/* Sticky Sidebar */}
          <aside className="hidden space-y-5 lg:sticky lg:top-28 lg:block">
            <div className="rounded-3xl border border-neutral-200 bg-white p-5 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-widest text-ink-soft">
                Steps in this guide
              </p>
              <ul className="mt-3 space-y-1">
                {guide.steps.map((step) => {
                  const isActive = activeId === step.id;
                  return (
                    <li key={step.id}>
                      <a
                        href={`#${step.id}`}
                        className={`block rounded-xl px-3 py-2 text-xs leading-snug transition-colors ${
                          isActive
                            ? "bg-brand-soft font-semibold text-[#5E17EB]"
                            : "text-ink-soft hover:bg-surface-muted hover:text-ink"
                        }`}
                      >
                        <span className="font-bold">Step {step.number}:</span>{" "}
                        {step.heading}
                      </a>
                    </li>
                  );
                })}
                <li>
                  <a
                    href="#checklist"
                    className={`block rounded-xl px-3 py-2 text-xs leading-snug transition-colors ${
                      activeId === "checklist"
                        ? "bg-brand-soft font-semibold text-[#5E17EB]"
                        : "text-ink-soft hover:bg-surface-muted hover:text-ink"
                    }`}
                  >
                    Quick Checklist
                  </a>
                </li>
                <li>
                  <a
                    href="#faq"
                    className={`block rounded-xl px-3 py-2 text-xs leading-snug transition-colors ${
                      activeId === "faq"
                        ? "bg-brand-soft font-semibold text-[#5E17EB]"
                        : "text-ink-soft hover:bg-surface-muted hover:text-ink"
                    }`}
                  >
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-neutral-200 bg-white p-5 shadow-soft">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-ink-soft">
                <Share2
                  className="h-3.5 w-3.5"
                  style={{ color: KDN_BRAND_PURPLE }}
                />
                Share tutorial
              </p>
              <div className="mt-3 grid gap-2">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border bg-surface-muted px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-[#5E17EB]/40 hover:text-[#5E17EB]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#5E17EB]" /> Link
                      copied
                    </>
                  ) : (
                    <>
                      <Link2 className="h-3.5 w-3.5" /> Copy link
                    </>
                  )}
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border bg-white px-3 py-2 text-center text-xs font-semibold text-ink transition-colors hover:border-[#5E17EB]/40 hover:text-[#5E17EB]"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border bg-white px-3 py-2 text-center text-xs font-semibold text-ink transition-colors hover:border-[#5E17EB]/40 hover:text-[#5E17EB]"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-[#5E17EB]/20 bg-brand-soft/45 p-5">
              <p
                className="text-xs font-bold uppercase tracking-widest"
                style={{ color: KDN_BRAND_PURPLE }}
              >
                Want us to set it up?
              </p>
              <p className="mt-2 font-display text-base font-bold text-ink">
                Done-for-you onboarding
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">
                Our team can walk you through Meta Business Portfolio, Google
                Business Profile, and Ads setup on a live screen-share.
              </p>
              <Link
                to="/contact"
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#5E17EB]"
              >
                Book a free call
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </aside>
        </div>
      </article>
    </div>
  );
}
