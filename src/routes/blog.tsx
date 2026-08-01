import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { FadeIn, FadeInStagger } from "@/components/ui/fade-in";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Journal — KDN Creative Solutions" },
      { name: "description", content: "Notes on design, development, and marketing from the KDN Creative Solutions team." },
      { property: "og:title", content: "Journal — KDN Creative Solutions" },
      { property: "og:description", content: "Notes on design, development, and marketing." },
      { property: "og:url", content: "/blog" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: Blog,
});

const posts = [
  { t: "Why boring websites cost you money", c: "Strategy", d: "Sep 2026" },
  { t: "The anatomy of a landing page that converts", c: "Design", d: "Aug 2026" },
  { t: "Google Ads for local businesses in 2026", c: "Paid", d: "Jul 2026" },
  { t: "SEO isn't dead — most agencies just do it badly", c: "SEO", d: "Jun 2026" },
  { t: "How to brief a designer (and get better work)", c: "Design", d: "May 2026" },
  { t: "Meta Ads creative that stops the scroll", c: "Paid", d: "Apr 2026" },
];

function Blog() {
  return (
    <div className="overflow-x-hidden">
      <section className="mx-auto max-w-5xl px-6 py-24 sm:px-8 sm:py-32">
        <FadeIn yOffset={40} duration={0.8}>
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border bg-white px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" /> Journal
            </span>
            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl">
              Field notes on <span className="text-gradient-brand">design</span> & growth.
            </h1>
          </div>
        </FadeIn>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24 sm:px-8">
        <FadeInStagger className="grid gap-4" speed={0.1}>
          {posts.map((p) => (
            <FadeIn key={p.t}>
              <a
                href="#"
                className="group grid grid-cols-[1fr_auto] items-center gap-6 rounded-3xl border bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-soft sm:p-8"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-3 text-xs text-ink-soft">
                    <span className="rounded-full bg-brand-soft px-2.5 py-0.5 font-semibold uppercase tracking-widest text-brand">{p.c}</span>
                    <span>{p.d}</span>
                  </div>
                  <h2 className="mt-3 font-display text-xl font-semibold sm:text-2xl text-ink">{p.t}</h2>
                </div>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border transition-all group-hover:bg-ink group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
            </FadeIn>
          ))}
        </FadeInStagger>
      </section>
    </div>
  );
}
