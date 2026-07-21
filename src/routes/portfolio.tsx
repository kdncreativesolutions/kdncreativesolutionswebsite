import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import work1 from "@/assets/work-1.jpg";
import work2 from "@/assets/work-2.jpg";
import work3 from "@/assets/work-3.jpg";
import work4 from "@/assets/work-4.jpg";
import work5 from "@/assets/work-5.jpg";
import work6 from "@/assets/work-6.jpg";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — KDN Creative Solutions" },
      { name: "description", content: "Selected work from KDN Creative Solutions — websites, brands, and marketing campaigns for ambitious businesses." },
      { property: "og:title", content: "Portfolio — KDN Creative Solutions" },
      { property: "og:description", content: "Selected work — websites, brands, and campaigns." },
      { property: "og:url", content: "/portfolio" },
    ],
    links: [{ rel: "canonical", href: "/portfolio" }],
  }),
  component: Portfolio,
});

const items = [
  { img: work1, title: "Meridian Realty", cat: "Website · Real Estate" },
  { img: work2, title: "Atelier Fold", cat: "E-commerce · Fashion" },
  { img: work3, title: "Northline Studio", cat: "Branding · Identity" },
  { img: work4, title: "Pulse Analytics", cat: "Web App · SaaS" },
  { img: work5, title: "Casa Nera", cat: "Marketing · Restaurant" },
  { img: work6, title: "Apex Motors", cat: "Website · Automotive" },
];

function Portfolio() {
  return (
    <div>
      <section className="mx-auto max-w-5xl px-6 py-24 sm:px-8 sm:py-32">
        <span className="inline-flex items-center gap-2 rounded-full border bg-white px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand">
          <span className="h-1.5 w-1.5 rounded-full bg-brand" /> Portfolio
        </span>
        <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl">
          Work we're <span className="text-gradient-brand">proud</span> of.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
          A selection of recent launches across web design, brand identity,
          e-commerce, and performance marketing.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24 sm:px-8">
        <div className="grid gap-8">
          {items.map((p, i) => (
            <article
              key={p.title}
              className={`group grid items-center gap-8 rounded-[2rem] border bg-white p-4 shadow-soft transition-all hover:-translate-y-1 sm:p-6 lg:grid-cols-2 ${
                i % 2 ? "lg:[direction:rtl]" : ""
              }`}
            >
              <div className="overflow-hidden rounded-3xl [direction:ltr]">
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  width={1200}
                  height={900}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-[900ms] group-hover:scale-105"
                />
              </div>
              <div className="p-4 [direction:ltr] sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-widest text-brand">{p.cat}</p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                  {p.title}
                </h2>
                <p className="mt-4 text-ink-soft">
                  Rebranded and rebuilt from the ground up — new positioning,
                  new visual identity, new site, and a marketing engine tuned
                  for pipeline.
                </p>
                <button className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white hover:bg-brand">
                  View case study <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
