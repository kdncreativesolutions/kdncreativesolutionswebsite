import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Link2,
  Share2,
  Tag,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  BLOG_POSTS,
  SITE_URL,
  getBlogBySlug,
  getRelatedPosts,
} from "@/data/blogs";
import logoBlack from "@/assets/logo-black.png";

function toAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${SITE_URL}${pathOrUrl.startsWith("/") ? "" : "/"}${pathOrUrl}`;
}

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getBlogBySlug(params.slug);
    if (!post) {
      throw notFound();
    }
    return { post };
  },
  head: ({ loaderData }) => {
    if (!loaderData?.post) {
      return {
        meta: [{ title: "Article Not Found | KDN Creative Solutions" }],
      };
    }

    const { post } = loaderData;
    const canonicalUrl = `${SITE_URL}/blog/${post.slug}`;
    const ogImageUrl = toAbsoluteUrl(post.coverImage);
    const logoUrl = toAbsoluteUrl(logoBlack);
    const allKeywords = [post.focusKeyword, ...post.secondaryKeywords].join(
      ", "
    );

    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BlogPosting",
          headline: post.title,
          alternativeHeadline: post.shortTitle,
          description: post.metaDescription,
          image: [ogImageUrl],
          datePublished: post.publishedAt,
          dateModified: post.publishedAt,
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": canonicalUrl,
          },
          author: {
            "@type": "Organization",
            name: "KDN Creative Solutions",
            url: SITE_URL,
          },
          publisher: {
            "@type": "Organization",
            name: "KDN Creative Solutions",
            url: SITE_URL,
            logo: {
              "@type": "ImageObject",
              url: logoUrl,
            },
          },
          articleSection: post.category,
          keywords: allKeywords,
        },
        {
          "@type": "FAQPage",
          mainEntity: post.faqs.map((faq) => ({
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
              name: "Blog",
              item: `${SITE_URL}/blog`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: post.shortTitle,
              item: canonicalUrl,
            },
          ],
        },
      ],
    };

    return {
      meta: [
        { title: post.seoTitle },
        { name: "description", content: post.metaDescription },
        { name: "keywords", content: allKeywords },
        { property: "og:type", content: "article" },
        { property: "og:site_name", content: "KDN Creative Solutions" },
        { property: "og:title", content: post.seoTitle },
        { property: "og:description", content: post.metaDescription },
        { property: "og:url", content: canonicalUrl },
        { property: "og:image", content: ogImageUrl },
        { property: "article:published_time", content: post.publishedAt },
        { property: "article:section", content: post.category },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: post.seoTitle },
        { name: "twitter:description", content: post.metaDescription },
        { name: "twitter:image", content: ogImageUrl },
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
  notFoundComponent: BlogNotFound,
  component: BlogArticlePage,
});

function BlogNotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-6 py-24 text-center">
      <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand">
        404 · Article Not Found
      </span>
      <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-ink">
        We couldn&apos;t find that blog post.
      </h1>
      <p className="mt-3 text-base text-ink-soft">
        It may have been moved or renamed. Browse all published guides on our
        journal.
      </p>
      <Link
        to="/blog"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to all articles
      </Link>
    </div>
  );
}

function BlogArticlePage() {
  const { post } = Route.useLoaderData();
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>(post.sections[0]?.id ?? "");
  const [copied, setCopied] = useState(false);

  const currentIndex = BLOG_POSTS.findIndex((p) => p.slug === post.slug);
  const prevPost = currentIndex > 0 ? BLOG_POSTS[currentIndex - 1] : null;
  const nextPost =
    currentIndex >= 0 && currentIndex < BLOG_POSTS.length - 1
      ? BLOG_POSTS[currentIndex + 1]
      : null;
  const relatedPosts = getRelatedPosts(post);
  const shareUrl = `${SITE_URL}/blog/${post.slug}`;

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
  }, [post.slug]);

  useEffect(() => {
    setActiveId(post.sections[0]?.id ?? "");
    const ids = [...post.sections.map((s) => s.id), "faq"];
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
  }, [post]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(post.shortTitle);

  return (
    <div className="overflow-x-clip">
      {/* Reading progress indicator */}
      <div
        aria-hidden
        className="fixed inset-x-0 top-0 z-50 h-0.5 bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-gradient-brand transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Article Header */}
      <article className="mx-auto max-w-7xl px-6 pb-16 pt-4 sm:px-8 sm:pt-6">
        <div className="mx-auto max-w-4xl">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-ink-soft"
          >
            <Link to="/" className="hover:text-brand transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-ink-soft/50" />
            <Link to="/blog" className="hover:text-brand transition-colors">
              Blog
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-ink-soft/50" />
            <span className="text-ink truncate max-w-[260px] sm:max-w-md">
              {post.category}
            </span>
          </nav>

          {/* Meta badges */}
          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-ink-soft">
            <span className="rounded-full bg-brand-soft px-3 py-1 font-semibold uppercase tracking-widest text-brand">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              <time dateTime={post.publishedAt}>{post.displayDate}</time>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              {post.readTime}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold leading-[1.1] tracking-tight text-ink sm:text-[42px]">
            {post.title}
          </h1>

          <p className="mt-3.5 text-base leading-relaxed text-ink-soft sm:text-[17px]">
            {post.metaDescription}
          </p>

          {/* Author & Quick Back Row */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-y py-3">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-brand-soft text-xs font-bold text-brand">
                KDN
              </div>
              <div>
                <p className="text-sm font-semibold text-ink">
                  KDN Creative Solutions
                </p>
                <p className="text-xs text-ink-soft">
                  Strategy, SEO & Digital Growth Team
                </p>
              </div>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-soft transition-colors hover:text-brand sm:text-sm"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All articles
            </Link>
          </div>
        </div>

        {/* Cover Image */}
        <div className="mx-auto mt-7 max-w-5xl overflow-hidden rounded-[1.75rem] border bg-surface-muted shadow-soft">
          <img
            src={post.coverImage}
            alt={post.coverAlt}
            className="aspect-[16/8.2] w-full object-cover"
          />
        </div>

        {/* Content + Sticky Sidebar */}
        <div className="mx-auto mt-9 grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-start">
          {/* Main Body */}
          <div className="min-w-0">
            <div className="space-y-5 text-[17px] leading-[1.8] text-ink-soft">
              {post.intro.map((paragraph, idx) => (
                <p key={idx} className={idx === 0 ? "text-ink/90" : ""}>
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-10 space-y-12">
              {post.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28"
                >
                  <h2 className="font-display text-2xl font-bold leading-snug tracking-tight text-ink sm:text-[28px]">
                    {section.heading}
                  </h2>

                  {section.paragraphs && (
                    <div className="mt-4 space-y-4 text-[16px] leading-[1.8] text-ink-soft sm:text-[17px]">
                      {section.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>
                  )}

                  {section.bullets && (
                    <ul className="mt-5 space-y-3">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet.label}
                          className="flex items-start gap-3 rounded-2xl border bg-surface-muted/60 p-4 sm:p-5"
                        >
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                          <p className="text-[15.5px] leading-relaxed text-ink-soft">
                            <strong className="font-semibold text-ink">
                              {bullet.label}:
                            </strong>{" "}
                            {bullet.text}
                          </p>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.table && (
                    <div className="mt-6 overflow-x-auto rounded-2xl border bg-white shadow-soft">
                      <table className="w-full min-w-[540px] border-collapse text-left text-sm sm:text-[15px]">
                        <thead>
                          <tr className="bg-ink text-white">
                            {section.table.headers.map((header) => (
                              <th
                                key={header}
                                className="px-5 py-3.5 font-display text-xs font-semibold uppercase tracking-wider sm:text-sm"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {section.table.rows.map((row, rowIdx) => (
                            <tr
                              key={row[0]}
                              className={
                                rowIdx % 2 === 1
                                  ? "border-t bg-surface-muted/60"
                                  : "border-t bg-white"
                              }
                            >
                              {row.map((cell, cellIdx) => (
                                <td
                                  key={`${row[0]}-${cellIdx}`}
                                  className={`px-5 py-4 leading-relaxed ${
                                    cellIdx === 0
                                      ? "font-semibold text-ink"
                                      : cellIdx === 2
                                        ? "font-medium text-brand"
                                        : "text-ink-soft"
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* FAQ Section */}
            <section id="faq" className="mt-14 scroll-mt-28">
              <div className="rounded-3xl border bg-white p-6 shadow-soft sm:p-8">
                <span className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand">
                  Frequently Asked Questions
                </span>
                <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                  FAQ
                </h2>
                <Accordion
                  type="multiple"
                  defaultValue={["faq-0"]}
                  className="mt-4"
                >
                  {post.faqs.map((faq, idx) => (
                    <AccordionItem key={faq.question} value={`faq-${idx}`}>
                      <AccordionTrigger className="font-display text-base font-semibold text-ink hover:no-underline hover:text-brand sm:text-lg">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-[15.5px] leading-relaxed text-ink-soft">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </section>

            {/* In-Article Conversion CTA */}
            <section className="mt-12">
              <div className="relative overflow-hidden rounded-[2rem] bg-ink p-7 text-white sm:p-10">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full opacity-55 blur-3xl"
                  style={{ background: "var(--gradient-brand)" }}
                />
                <div className="relative">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-white/90">
                    KDN Creative Solutions
                  </span>
                  <h2 className="mt-4 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                    {post.cta.heading}
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
                    {post.cta.description}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link
                      to={post.cta.buttonTo}
                      className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink transition-all hover:bg-brand-soft"
                    >
                      {post.cta.buttonLabel}
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                    <Link
                      to="/services"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15"
                    >
                      View services
                    </Link>
                  </div>
                </div>
              </div>
            </section>

            {/* Mobile Share */}
            <div className="mt-10 rounded-3xl border bg-white p-6 lg:hidden">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-ink-soft">
                  <Share2 className="h-3.5 w-3.5 text-brand" />
                  Share this guide
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border bg-surface-muted px-3.5 py-1.5 text-xs font-semibold text-ink hover:border-brand/40 hover:text-brand"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-brand" /> Copied
                      </>
                    ) : (
                      <>
                        <Link2 className="h-3.5 w-3.5" /> Copy link
                      </>
                    )}
                  </button>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border bg-surface-muted px-3.5 py-1.5 text-xs font-semibold text-ink hover:border-brand/40 hover:text-brand"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border bg-surface-muted px-3.5 py-1.5 text-xs font-semibold text-ink hover:border-brand/40 hover:text-brand"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Previous / Next Navigation */}
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {prevPost ? (
                <Link
                  to="/blog/$slug"
                  params={{ slug: prevPost.slug }}
                  className="group rounded-2xl border bg-white p-5 transition-all hover:border-brand/40 hover:shadow-soft"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-soft">
                    <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                    Previous guide
                  </span>
                  <p className="mt-2 font-display text-sm font-bold leading-snug text-ink group-hover:text-brand sm:text-base">
                    {prevPost.shortTitle}
                  </p>
                </Link>
              ) : (
                <div className="hidden sm:block" />
              )}

              {nextPost && (
                <Link
                  to="/blog/$slug"
                  params={{ slug: nextPost.slug }}
                  className="group rounded-2xl border bg-white p-5 text-left transition-all hover:border-brand/40 hover:shadow-soft sm:text-right"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-soft sm:flex-row-reverse">
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    Next guide
                  </span>
                  <p className="mt-2 font-display text-sm font-bold leading-snug text-ink group-hover:text-brand sm:text-base">
                    {nextPost.shortTitle}
                  </p>
                </Link>
              )}
            </div>
          </div>

          {/* Sticky Sidebar */}
          <aside className="hidden space-y-6 lg:sticky lg:top-28 lg:block">
            <div className="rounded-3xl border bg-white p-5 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-widest text-ink-soft">
                On this page
              </p>
              <ul className="mt-3 space-y-1.5">
                {post.sections.map((section) => {
                  const isActive = activeId === section.id;
                  return (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className={`block rounded-xl px-3 py-2 text-xs leading-snug transition-colors ${
                          isActive
                            ? "bg-brand-soft font-semibold text-brand"
                            : "text-ink-soft hover:bg-surface-muted hover:text-ink"
                        }`}
                      >
                        {section.heading}
                      </a>
                    </li>
                  );
                })}
                <li>
                  <a
                    href="#faq"
                    className={`block rounded-xl px-3 py-2 text-xs leading-snug transition-colors ${
                      activeId === "faq"
                        ? "bg-brand-soft font-semibold text-brand"
                        : "text-ink-soft hover:bg-surface-muted hover:text-ink"
                    }`}
                  >
                    Frequently Asked Questions
                  </a>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border bg-white p-5 shadow-soft">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-ink-soft">
                <Share2 className="h-3.5 w-3.5 text-brand" />
                Share article
              </p>
              <div className="mt-3 grid gap-2">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border bg-surface-muted px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-brand/40 hover:text-brand"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-brand" /> Link copied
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
                    className="rounded-full border bg-white px-3 py-2 text-center text-xs font-semibold text-ink transition-colors hover:border-brand/40 hover:text-brand"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border bg-white px-3 py-2 text-center text-xs font-semibold text-ink transition-colors hover:border-brand/40 hover:text-brand"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-brand/20 bg-brand-soft/45 p-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-brand">
                Need help?
              </p>
              <p className="mt-2 font-display text-base font-bold text-ink">
                {post.recommendedServiceLabel}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">
                {post.recommendedServiceHint}
              </p>
              <Link
                to="/services"
                className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline"
              >
                Explore services
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="rounded-3xl border bg-white p-5 shadow-soft">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-ink-soft">
                <Tag className="h-3.5 w-3.5 text-brand" />
                Topics covered
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {[post.focusKeyword, ...post.secondaryKeywords].map((kw) => (
                  <span
                    key={kw}
                    className="rounded-full bg-surface-muted px-2.5 py-1 text-[11px] font-medium text-ink-soft"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </article>

      {/* Related Articles */}
      {relatedPosts.length > 0 && (
        <section className="border-t bg-surface-muted/50 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-6 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-brand">
                  Keep Reading
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink">
                  Recommended next guides
                </h2>
              </div>
              <Link
                to="/blog"
                className="inline-flex items-center gap-1 text-sm font-semibold text-ink hover:text-brand"
              >
                View all 6 guides
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {relatedPosts.map((related) => (
                <Link
                  key={related.slug}
                  to="/blog/$slug"
                  params={{ slug: related.slug }}
                  className="group grid overflow-hidden rounded-3xl border bg-white shadow-soft transition-all hover:-translate-y-0.5 hover:border-brand/40 sm:grid-cols-[200px_1fr]"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-surface-muted sm:aspect-auto">
                    <img
                      src={related.coverImage}
                      alt={related.coverAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-ink-soft">
                        <span className="rounded-full bg-brand-soft px-2.5 py-0.5 font-semibold uppercase tracking-wider text-brand">
                          {related.category}
                        </span>
                        <span>{related.readTime}</span>
                      </div>
                      <h3 className="mt-3 font-display text-lg font-bold leading-snug text-ink transition-colors group-hover:text-brand">
                        {related.shortTitle}
                      </h3>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-ink group-hover:text-brand">
                      Read guide
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
