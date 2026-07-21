import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — KDN Creative Solutions" },
      { name: "description", content: "Transparent pricing for premium web design, development, and marketing. Fixed scope, fixed fee, no surprises." },
      { property: "og:title", content: "Pricing — KDN Creative Solutions" },
      { property: "og:description", content: "Transparent, fixed-fee pricing." },
      { property: "og:url", content: "/pricing" },
    ],
    links: [{ rel: "canonical", href: "/pricing" }],
  }),
  component: Pricing,
});

const tiers = [
  {
    name: "Launchpad",
    price: "$3,500",
    tagline: "For businesses that need to look great, fast.",
    features: ["Landing page or 3-page site", "Custom design", "Copy & imagery", "SEO essentials", "Launch in 2–3 weeks"],
  },
  {
    name: "Signature",
    price: "$9,500",
    tagline: "Our most popular engagement.",
    highlight: true,
    features: [
      "Up to 8-page premium website",
      "Brand refresh + design system",
      "CMS & analytics",
      "On-page SEO + technical audit",
      "60-day post-launch support",
    ],
  },
  {
    name: "Growth Partner",
    price: "From $4,500 / mo",
    tagline: "Design, dev, and marketing on retainer.",
    features: [
      "Website iteration & new pages",
      "SEO & content program",
      "Google & Meta Ads management",
      "Monthly reporting & strategy",
      "Priority support & Slack channel",
    ],
  },
];

function Pricing() {
  return (
    <div>
      <section className="mx-auto max-w-5xl px-6 py-24 text-center sm:px-8 sm:py-32">
        <span className="inline-flex items-center gap-2 rounded-full border bg-white px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand">
          <span className="h-1.5 w-1.5 rounded-full bg-brand" /> Pricing
        </span>
        <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl">
          Simple, <span className="text-gradient-brand">honest</span> pricing.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-ink-soft">
          Fixed scope, fixed fee, no surprise invoices. Every engagement is
          quoted up front and locked in on kickoff.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {tiers.map((t) => (
            <article
              key={t.name}
              className={`relative flex flex-col rounded-[2rem] border p-8 ${
                t.highlight
                  ? "border-transparent bg-ink text-white shadow-brand"
                  : "bg-white shadow-soft"
              }`}
            >
              {t.highlight && (
                <span className="absolute -top-3 left-8 rounded-full bg-gradient-brand px-3 py-1 text-xs font-semibold uppercase tracking-widest text-white">
                  Most popular
                </span>
              )}
              <h2 className="font-display text-xl font-semibold">{t.name}</h2>
              <p className={`mt-1 text-sm ${t.highlight ? "text-white/60" : "text-ink-soft"}`}>{t.tagline}</p>
              <p className="mt-6 font-display text-5xl font-bold">{t.price}</p>
              <ul className="mt-8 flex-1 space-y-3">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className={`mt-0.5 h-4 w-4 shrink-0 ${t.highlight ? "text-brand-soft" : "text-brand"}`} />
                    <span className={t.highlight ? "text-white/85" : "text-ink"}>{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold ${
                  t.highlight ? "bg-white text-ink hover:bg-brand-soft" : "bg-ink text-white hover:bg-brand"
                }`}
              >
                Book a call <ArrowUpRight className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-ink-soft">
          Custom scope? E-commerce, web apps, or larger brands — <Link to="/contact" className="font-semibold text-brand underline">let's talk</Link>.
        </p>
      </section>
    </div>
  );
}
