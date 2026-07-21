import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — KDN Creative Solutions" },
      { name: "description", content: "Meet KDN Creative Solutions — a boutique digital studio pairing beautiful design with performance marketing." },
      { property: "og:title", content: "About — KDN Creative Solutions" },
      { property: "og:description", content: "A boutique digital studio building premium websites and marketing systems." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

const values = [
  { k: "Craft", v: "We sweat the details until it feels effortless — because the details are the design." },
  { k: "Clarity", v: "Clear scope, clear timelines, clear numbers. No jargon, no scope creep." },
  { k: "Care", v: "Your business becomes ours. We're on your team until the results show up." },
  { k: "Compound", v: "Great work in December should still be paying you back in December, three years later." },
];

function About() {
  return (
    <div>
      <section className="mx-auto max-w-5xl px-6 py-24 sm:px-8 sm:py-32">
        <span className="inline-flex items-center gap-2 rounded-full border bg-white px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand">
          <span className="h-1.5 w-1.5 rounded-full bg-brand" /> About KDN
        </span>
        <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl">
          A studio for founders who <span className="text-gradient-brand">refuse the average</span>.
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-soft">
          KDN Creative Solutions was founded to close the gap between world-class
          design and real business results. We work with a small number of
          ambitious clients each year — pairing beautiful brands and websites
          with the marketing systems that actually turn traffic into revenue.
        </p>
      </section>

      <section className="bg-surface-muted py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 sm:px-8 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-4xl font-bold tracking-tight">Our story.</h2>
            <div className="mt-6 space-y-4 text-ink-soft">
              <p>
                We started in a spare bedroom in Melbourne with a laptop and a
                simple idea: agencies had become too big, too slow, and too
                obsessed with billable hours to do their best work.
              </p>
              <p>
                Seven years and 120+ launches later, we're a boutique team of
                designers, developers, and marketers serving clients across
                five countries — from local trades and clinics to venture-backed
                startups and multi-location retailers.
              </p>
              <p>
                We still fit around one table. We still care about every pixel.
                And we still believe good work is the best marketing there is.
              </p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {values.map((v) => (
              <div key={v.k} className="rounded-3xl border bg-white p-6">
                <p className="font-display text-2xl font-bold text-brand">{v.k}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{v.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-24 text-center sm:px-8">
        <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Want to see if we're a fit?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-ink-soft">
          Book a free 30-minute call. We'll tell you honestly if we can help —
          and point you in the right direction if we can't.
        </p>
        <Link
          to="/contact"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white shadow-brand hover:bg-brand"
        >
          Book a call <ArrowUpRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
