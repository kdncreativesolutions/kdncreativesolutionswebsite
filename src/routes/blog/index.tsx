import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Calendar,
  Clock,
  Search,
  Sparkles,
  TrendingUp,
  X,
} from "lucide-react";
import {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  SITE_URL,
  type BlogCategory,
} from "@/data/blogs";
import { TUTORIALS } from "@/data/tutorials";
import { KnowledgeHubSection } from "@/components/tutorials/KnowledgeHubSection";

const BLOG_INDEX_TITLE =
  "Knowledge Hub Tutorials & Blog Guides — Meta, Google SEO & Growth | KDN Creative Solutions";
const BLOG_INDEX_DESC =
  "10 beginner-friendly step-by-step tutorials plus SEO-focused growth guides from KDN Creative Solutions covering Instagram, Facebook, Meta Ads, Google Business Profile, WhatsApp Business, and branding.";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: BLOG_INDEX_TITLE },
      { name: "description", content: BLOG_INDEX_DESC },
      {
        name: "keywords",
        content:
          "digital marketing blog, SEO guides, branding strategies, social media marketing trends, website conversion tips, local SEO Ahmedabad, custom software guide",
      },
      { property: "og:type", content: "website" },
      { property: "og:title", content: BLOG_INDEX_TITLE },
      { property: "og:description", content: BLOG_INDEX_DESC },
      { property: "og:url", content: `${SITE_URL}/blog` },
      { name: "twitter:title", content: BLOG_INDEX_TITLE },
      { name: "twitter:description", content: BLOG_INDEX_DESC },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/blog` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Blog",
              name: "KDN Creative Solutions Blog",
              description: BLOG_INDEX_DESC,
              url: `${SITE_URL}/blog`,
              publisher: {
                "@type": "Organization",
                name: "KDN Creative Solutions",
                url: SITE_URL,
              },
              blogPost: BLOG_POSTS.map((post) => ({
                "@type": "BlogPosting",
                headline: post.title,
                description: post.metaDescription,
                url: `${SITE_URL}/blog/${post.slug}`,
                datePublished: post.publishedAt,
                articleSection: post.category,
                keywords: [post.focusKeyword, ...post.secondaryKeywords].join(
                  ", "
                ),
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
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | BlogCategory
  >("All");
  const [query, setQuery] = useState("");

  const trimmedQuery = query.trim().toLowerCase();

  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter((post) => {
      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!trimmedQuery) return true;
      const haystack = [
        post.title,
        post.excerpt,
        post.category,
        post.focusKeyword,
        ...post.secondaryKeywords,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(trimmedQuery);
    });
  }, [selectedCategory, trimmedQuery]);

  const totalReadMinutes = useMemo(
    () =>
      BLOG_POSTS.reduce((sum, p) => sum + (parseInt(p.readTime, 10) || 5), 0),
    []
  );

  const isSingleResult = filteredPosts.length === 1;
  const gridColsClass =
    filteredPosts.length === 2
      ? "grid gap-5 md:grid-cols-2"
      : "grid gap-5 md:grid-cols-2 lg:grid-cols-3";

  return (
    <div className="overflow-x-hidden">
      {/* Compact Split Hero Band — fills width cleanly, pulls cards above the fold */}
      <section className="relative border-b border-black/5 bg-gradient-soft">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 right-0 -z-10 h-[300px] w-[520px] rounded-full opacity-55 blur-3xl"
          style={{ background: "var(--gradient-radial)" }}
        />
        <div className="mx-auto max-w-7xl px-6 py-7 sm:px-8 sm:py-9">
          <div className="grid gap-6 lg:grid-cols-[1.25fr_0.9fr] lg:items-center lg:gap-10">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-brand shadow-soft">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" /> Knowledge
                Hub & Blog
              </span>
              <h1 className="mt-3.5 font-display text-3xl font-bold leading-[1.08] tracking-tight text-ink sm:text-4xl lg:text-[46px]">
                Tutorials & playbooks for{" "}
                <span className="text-gradient-brand">branding, SEO</span> &
                real growth.
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft sm:text-[15.5px]">
                Read our strategy articles for more organic clicks, stronger
                local rankings, and smarter growth — then explore our 10
                step-by-step setup tutorials in the Knowledge Hub below.
              </p>
            </div>

            {/* Right Panel: Search + Quick Stats (balances desktop whitespace & keeps search away from floating WhatsApp) */}
            <div className="rounded-2xl border bg-white/90 p-4 shadow-soft backdrop-blur-sm sm:p-5">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft/60" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search tutorials, Meta Ads, GBP, SEO..."
                  aria-label="Search tutorials and blog articles"
                  className="w-full rounded-xl border bg-surface-muted/60 py-2.5 pl-10 pr-9 text-sm text-ink placeholder:text-ink-soft/55 transition-colors focus:border-brand focus:bg-white focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full p-0.5 text-ink-soft/60 hover:text-ink"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="mt-3.5 grid grid-cols-3 gap-2.5">
                <div className="rounded-xl bg-surface-muted/80 px-3 py-2.5">
                  <p className="flex items-center gap-1 font-display text-lg font-bold text-ink leading-none">
                    <BookOpen className="h-3.5 w-3.5 text-brand" />
                    {TUTORIALS.length}
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-ink-soft">
                    Tutorials
                  </p>
                </div>
                <div className="rounded-xl bg-surface-muted/80 px-3 py-2.5">
                  <p className="flex items-center gap-1 font-display text-lg font-bold text-ink leading-none">
                    <Clock className="h-3.5 w-3.5 text-brand" />
                    {BLOG_POSTS.length}
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-ink-soft">
                    Blog guides
                  </p>
                </div>
                <div className="rounded-xl bg-surface-muted/80 px-3 py-2.5">
                  <p className="flex items-center gap-1 font-display text-lg font-bold text-ink leading-none">
                    <TrendingUp className="h-3.5 w-3.5 text-brand" />
                    {totalReadMinutes}m
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-ink-soft">
                    Blog read
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Articles Section */}
      <section
        id="blog-articles"
        className="mx-auto max-w-7xl scroll-mt-24 px-6 py-10 sm:px-8 sm:py-12"
      >
        <div className="mb-6 flex flex-col gap-4 border-b border-black/5 pb-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand-soft/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-brand">
                Blog & Growth Guides
              </span>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Latest Strategy Articles
              </h2>
            </div>
            <a
              href="#tutorials"
              className="inline-flex items-center gap-1.5 rounded-full border border-brand/25 bg-white px-4 py-2 text-xs font-semibold text-brand shadow-soft transition-colors hover:bg-brand hover:text-white"
            >
              Jump to Knowledge Hub ({TUTORIALS.length} Tutorials) ↓
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter blog posts by category"
            >
              {BLOG_CATEGORIES.map((category) => {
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
                        ? "bg-ink text-white shadow-soft"
                        : "border bg-white text-ink-soft hover:border-brand/40 hover:text-brand"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
            <p className="text-xs font-medium text-ink-soft">
              Showing{" "}
              <span className="font-semibold text-ink">
                {filteredPosts.length}
              </span>{" "}
              of {BLOG_POSTS.length} articles
            </p>
          </div>
        </div>

        {filteredPosts.length === 0 ? (
          <div className="rounded-3xl border bg-white p-10 text-center shadow-soft">
            <h2 className="font-display text-2xl font-bold text-ink">
              No articles match your filter
            </h2>
            <p className="mt-2 text-sm text-ink-soft">
              Try clearing your search or choosing another category to browse
              all {BLOG_POSTS.length} guides.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setQuery("");
              }}
              className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand"
            >
              Show all articles
            </button>
          </div>
        ) : isSingleResult ? (
          /* Full-width horizontal spotlight when exactly 1 post matches */
          (() => {
            const post = filteredPosts[0];
            return (
              <Link
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="group grid overflow-hidden rounded-3xl border bg-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/40 lg:grid-cols-[1.1fr_1fr]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-surface-muted lg:aspect-auto lg:min-h-[300px]">
                  <img
                    src={post.coverImage}
                    alt={post.coverAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 text-xs text-ink-soft">
                      <span className="rounded-full bg-brand-soft px-2.5 py-0.5 font-semibold uppercase tracking-wider text-brand">
                        {post.category}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {post.displayDate}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {post.readTime}
                      </span>
                    </div>
                    <h2 className="mt-4 font-display text-2xl font-bold leading-tight tracking-tight text-ink transition-colors group-hover:text-brand sm:text-3xl">
                      {post.shortTitle}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t pt-4">
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink group-hover:text-brand">
                      Read full guide
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                    <span className="text-xs font-medium text-ink-soft">
                      {post.sections.length} sections
                    </span>
                  </div>
                </div>
              </Link>
            );
          })()
        ) : (
          <div className={gridColsClass}>
            {filteredPosts.map((post, index) => (
              <Link
                key={post.slug}
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand/40"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-surface-muted">
                  <img
                    src={post.coverImage}
                    alt={post.coverAlt}
                    loading={index < 3 ? "eager" : "lazy"}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-brand shadow-soft backdrop-blur-sm">
                    {post.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-xs text-ink-soft">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {post.displayDate}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readTime}
                    </span>
                  </div>
                  <h2 className="mt-3 font-display text-lg font-bold leading-snug tracking-tight text-ink transition-colors group-hover:text-brand sm:text-[19px]">
                    {post.shortTitle}
                  </h2>
                  <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-ink-soft">
                    {post.excerpt}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t pt-3.5 text-xs">
                    <span className="inline-flex items-center gap-1 font-medium text-ink-soft">
                      <Sparkles className="h-3 w-3 text-brand" />
                      {post.sections.length} key steps
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-ink transition-colors group-hover:text-brand">
                      Read article
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Knowledge Hub Tutorials — placed AFTER the Blog section */}
      <KnowledgeHubSection query={query} />

      {/* Tight Bottom Conversion Banner */}
      <section className="mx-auto max-w-7xl px-6 pb-14 pt-12 sm:px-8 sm:pb-16 sm:pt-14">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink p-7 text-white sm:p-10">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-50 blur-3xl"
            style={{ background: "var(--gradient-brand)" }}
          />
          <div className="relative grid gap-6 lg:grid-cols-[1.4fr_auto] lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-white/90">
                Work With KDN
              </span>
              <h2 className="mt-3.5 font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                Want us to put these strategies to work for your business?
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-white/75 sm:text-[15px]">
                From branding and Local SEO in Ahmedabad to high-converting
                websites and custom software, our team turns strategy into
                measurable inquiries.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink transition-all hover:bg-brand-soft"
              >
                Book a free call
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15"
              >
                Explore services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
