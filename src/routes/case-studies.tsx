import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, TrendingUp, Users, DollarSign } from "lucide-react";
import { FadeIn, FadeInStagger } from "@/components/ui/fade-in";
import work1 from "@/assets/work-1.jpg";
import work4 from "@/assets/work-4.jpg";
import work6 from "@/assets/work-6.jpg";

export const Route = createFileRoute("/case-studies")({
  head: () => ({
    meta: [
      { title: "Case Studies — KDN Creative Solutions" },
      { name: "description", content: "Real results from real businesses. See how KDN Creative Solutions grows brands with premium design and performance marketing." },
      { property: "og:title", content: "Case Studies — KDN Creative Solutions" },
      { property: "og:description", content: "Real results from real businesses." },
      { property: "og:url", content: "/case-studies" },
    ],
    links: [{ rel: "canonical", href: "/case-studies" }],
  }),
  component: CaseStudies,
});

const studies = [
  {
    img: work1,
    client: "Meridian Realty",
    tag: "Real Estate · Melbourne",
    challenge: "Dated website, no organic traffic, expensive Google Ads.",
    solution: "Rebrand + new website + restructured Google Ads + SEO content engine.",
    metrics: [
      { icon: TrendingUp, k: "+248%", v: "Organic traffic" },
      { icon: Users, k: "3×", v: "Monthly enquiries" },
      { icon: DollarSign, k: "-42%", v: "Cost per lead" },
    ],
  },
  {
    img: work4,
    client: "Pulse Analytics",
    tag: "SaaS · United Kingdom",
    challenge: "High signup drop-off, low activation, weak positioning.",
    solution: "Positioning workshop, new marketing site, in-product onboarding revamp.",
    metrics: [
      { icon: TrendingUp, k: "+62%", v: "Free-to-paid" },
      { icon: Users, k: "+180%", v: "Weekly demos" },
      { icon: DollarSign, k: "2.4×", v: "MRR / 6 months" },
    ],
  },
  {
    img: work6,
    client: "Apex Motors",
    tag: "Automotive · Sydney",
    challenge: "Zero digital presence for a premium car dealership.",
    solution: "Brand refresh, high-end website, Meta creative, and Google PMax.",
    metrics: [
      { icon: TrendingUp, k: "12×", v: "Website traffic" },
      { icon: Users, k: "$1.2M+", v: "Attributed pipeline" },
      { icon: DollarSign, k: "5.8×", v: "ROAS" },
    ],
  },
];

function CaseStudies() {
  return (
    <div className="overflow-x-hidden">
      <section className="mx-auto max-w-5xl px-6 py-24 sm:px-8 sm:py-32">
        <FadeIn yOffset={40} duration={0.8}>
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border bg-white px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" /> Case studies
            </span>
            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl">
              Real businesses. <span className="text-gradient-brand">Real growth.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
              The proof isn't in the pixels — it's in the pipeline. Here's what
              happens when good design meets serious marketing.
            </p>
          </div>
        </FadeIn>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24 sm:px-8">
        <div className="grid gap-10">
          {studies.map((s, i) => (
            <FadeIn key={s.client} xOffset={i % 2 === 0 ? -60 : 60} yOffset={0} duration={0.8} viewPortMargin="-80px">
              <article className="overflow-hidden rounded-[2rem] border bg-white shadow-soft h-full">
                <div className="grid lg:grid-cols-[1.1fr_1fr] h-full">
                  <div className="p-8 sm:p-10 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-brand">{s.tag}</p>
                      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl text-ink">
                        {s.client}
                      </h2>
                      <div className="mt-6 space-y-4">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-widest text-ink-soft">Challenge</p>
                          <p className="mt-1 text-ink">{s.challenge}</p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-widest text-ink-soft">Solution</p>
                          <p className="mt-1 text-ink">{s.solution}</p>
                        </div>
                      </div>
                      <div className="mt-8 grid grid-cols-3 gap-3">
                        {s.metrics.map((m) => (
                          <div key={m.v} className="rounded-2xl bg-brand-soft p-4 h-full">
                            <m.icon className="h-4 w-4 text-brand" />
                            <p className="mt-2 font-display text-2xl font-bold text-ink">{m.k}</p>
                            <p className="text-xs text-ink-soft">{m.v}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <button className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white hover:bg-brand cursor-pointer">
                        Read full story <ArrowUpRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <div className="relative min-h-64 h-full lg:min-h-full">
                    <img
                      src={s.img}
                      alt={s.client}
                      loading="lazy"
                      width={1200}
                      height={900}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>
    </div>
  );
}
