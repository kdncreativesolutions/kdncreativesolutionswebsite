import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Code2, Palette, Search, Target, Megaphone, Share2, Sparkles, PenTool, Mail, Layout, ShoppingCart, MapPin, Briefcase } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — KDN Creative Solutions" },
      { name: "description", content: "Web design & development, branding, SEO, Google & Meta Ads, social media, and content creation — one team, end-to-end." },
      { property: "og:title", content: "Services — KDN Creative Solutions" },
      { property: "og:description", content: "Premium design, development, and marketing services." },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: Services,
});

const groups = [
  {
    title: "Design & Development",
    items: [
      { icon: Layout, name: "Website Design", desc: "Modern, on-brand, conversion-first websites." },
      { icon: Code2, name: "Website Development", desc: "Fast, accessible, SEO-ready builds." },
      { icon: Palette, name: "UI/UX Design", desc: "Product interfaces designed with real users." },
      { icon: ShoppingCart, name: "E-commerce", desc: "Shopify & headless stores that scale." },
      { icon: Briefcase, name: "Custom Web Apps", desc: "Bespoke tools and dashboards." },
      { icon: Sparkles, name: "Brand Identity", desc: "Logos, systems, and voice built to last." },
    ],
  },
  {
    title: "Marketing & Growth",
    items: [
      { icon: Search, name: "SEO", desc: "Technical, on-page, and content-led SEO." },
      { icon: Megaphone, name: "Google Ads", desc: "Search, PMax, YouTube, and retargeting." },
      { icon: Target, name: "Meta Ads", desc: "Creative-first Facebook & Instagram funnels." },
      { icon: Share2, name: "Social Media", desc: "Content systems, reels, and community." },
      { icon: MapPin, name: "Google Business", desc: "Local SEO and GBP optimisation." },
      { icon: Mail, name: "Email Marketing", desc: "Lifecycle flows and campaign programs." },
      { icon: PenTool, name: "Content Creation", desc: "Reels, shoots, and copy that convert." },
    ],
  },
];

function Services() {
  return (
    <div>
      <section className="mx-auto max-w-5xl px-6 py-24 sm:px-8 sm:py-32">
        <span className="inline-flex items-center gap-2 rounded-full border bg-white px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand">
          <span className="h-1.5 w-1.5 rounded-full bg-brand" /> Services
        </span>
        <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl">
          Everything you need <br className="hidden sm:block" />
          <span className="text-gradient-brand">to grow</span>, under one roof.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
          Pick a single service or the whole system. Either way, you get one
          senior team, one clear roadmap, and results you can measure.
        </p>
      </section>

      {groups.map((g) => (
        <section key={g.title} className="border-t py-20">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              {g.title}
            </h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {g.items.map((s) => (
                <article key={s.name} className="group flex gap-5 rounded-3xl border bg-white p-6 transition-all hover:-translate-y-1 hover:border-brand/40 hover:shadow-soft">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand transition-colors group-hover:bg-gradient-brand group-hover:text-white">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-semibold">{s.name}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">{s.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="mx-auto max-w-5xl px-6 py-24 text-center sm:px-8">
        <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Not sure where to start?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-ink-soft">
          A free 30-minute call is the fastest way to find out what will move
          the needle first — no obligations.
        </p>
        <Link
          to="/contact"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white shadow-brand hover:bg-brand"
        >
          Book a free call <ArrowUpRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
