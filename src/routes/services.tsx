import heroImage from "@/assets/image.png";
import { createFileRoute, Link } from "@tanstack/react-router";
import { FadeIn, FadeInStagger } from "@/components/ui/fade-in";
import {
  ArrowUpRight,
  Code2,
  Palette,
  Search,
  Target,
  Megaphone,
  Share2,
  Sparkles,
  PenTool,
  Users,
  Compass,
  TrendingUp,
  Star,
  ThumbsUp,
  Briefcase,
  Globe,
  Rocket
} from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Digital Marketing & Website Design Services | KDN Creative Solutions" },
      {
        name: "description",
        content: "Website design and development, SEO, Meta Ads, Google Ads, branding, and social media — full-service digital growth built around your goals."
      },
      {
        name: "keywords",
        content: "website design and development agency, SEO services, Meta Ads management, Google Ads agency, brand identity design, social media management agency"
      },
      { property: "og:title", content: "Digital Marketing & Website Design Services | KDN Creative Solutions" },
      {
        property: "og:description",
        content: "Website design and development, SEO, Meta Ads, Google Ads, branding, and social media — full-service digital growth built around your goals."
      },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: Services,
});

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border bg-white px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand">
      <span className="h-1.5 w-1.5 rounded-full bg-brand" />
      {children}
    </span>
  );
}

const groups = [
  {
    title: "Design & Development",
    items: [
      {
        icon: Code2,
        name: "Website Development",
        desc: "A site that's fast, mobile-first, and built on modern technology isn't a nice-to-have — it's the foundation everything else stands on. Every build is engineered around Core Web Vitals and structured for search from the first line of code, so the site works for both the visitor deciding in three seconds and the algorithm deciding whether to rank it."
      },
      {
        icon: Palette,
        name: "UI/UX Design",
        desc: "Design that photographs well but confuses visitors isn't design — it's decoration. Interfaces here are built around how people actually navigate, click, and decide, so the path from landing to enquiry, booking, or sale feels obvious rather than effortful."
      },
      {
        icon: Sparkles,
        name: "Brand Identity",
        desc: "A brand that has to explain itself every time hasn't finished being built. Distinctive logos, visual systems, and a brand voice designed to hold up across every channel — so the business is recognisable before the logo is even in frame."
      },
    ],
  },
  {
    title: "Marketing & Growth",
    items: [
      {
        icon: Search,
        name: "SEO",
        desc: "Paid traffic stops the moment the budget does. Organic traffic compounds. On-page, technical, and local SEO here are built to help your business rank for the searches that already carry buying intent — and to keep that ranking once it's earned, not just spike it for a quarter."
      },
      {
        icon: Target,
        name: "Meta Ads (Facebook & Instagram)",
        desc: "Most underperforming Meta accounts share the same three problems: a locale or budget mismatch, creative that's too busy to convert, and no clear single offer. Meta Ads management here starts with an account audit — currency, locale, and budget fit for the actual market — then builds creative-first funnels engineered for return on ad spend, not just impressions."
      },
      {
        icon: Megaphone,
        name: "Google Ads",
        desc: "Search, Performance Max, and retargeting campaigns are built with proper asset groups, sitelinks, and conversion tracking from day one — because a campaign nobody can measure isn't a strategy, it's a guess with a budget attached."
      },
      {
        icon: Share2,
        name: "Social Media Management",
        desc: "Content that goes out on a schedule isn't the same as content that compounds. On-brand content systems, reel scripting and direction, and community management here are built to turn followers into customers over time, not just fill a content calendar."
      },
      {
        icon: PenTool,
        name: "Content Creation",
        desc: "Reels, shoots, and copywriting tuned for retention and conversion — built to be watched, saved, and shared, not just published and forgotten."
      },
    ],
  },
];

function Services() {
  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-6 pt-10 pb-16 sm:px-8 sm:pt-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8 items-center">
          {/* Left Column: Text & Features */}
          <FadeIn className="lg:col-span-7 space-y-6" yOffset={40} duration={0.8}>
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft border border-brand/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-brand mb-2">
                <span className="h-1.5 w-1.5 rounded-full bg-brand animate-ping" /> Services
              </span>
              <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7.5xl text-ink">
                Full-Stack Digital Growth, <br />
                <span className="relative inline-block text-brand">
                  Built Around
                  <span className="absolute left-0 bottom-2 h-2.5 w-full bg-brand/10 -z-10 rounded-full" />
                </span> <br className="hidden sm:block" />
                Your Business
              </h1>
              <p className="my-6 max-w-xl text-lg leading-relaxed text-ink-soft">
                A website with no traffic is a brochure nobody reads. Traffic with no conversion path is spend with no return. KDN builds the whole chain — so no part of your growth is left waiting on a part somebody else owns.
              </p>

              {/* Feature Pills */}
              <div className="flex flex-col sm:flex-row gap-4 pt-2 w-full">
                <div className="flex items-center gap-3 rounded-2xl border bg-white p-3.5 shadow-sm transition-all hover:shadow-md hover:border-brand/20 w-full sm:w-auto">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                    <Users className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-ink">Senior Team</div>
                    <div className="text-xs text-ink-soft">Experienced experts</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border bg-white p-3.5 shadow-sm transition-all hover:shadow-md hover:border-brand/20 w-full sm:w-auto">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                    <Compass className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-ink">Clear Roadmap</div>
                    <div className="text-xs text-ink-soft font-medium">Transparency always</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border bg-white p-3.5 shadow-sm transition-all hover:shadow-md hover:border-brand/20 w-full sm:w-auto">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-ink">Measurable Results</div>
                    <div className="text-xs text-ink-soft font-medium">Growth you can track</div>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Right Column: 3D/Glassmorphic Graphic Mockup */}
          <FadeIn className="lg:col-span-5 relative mt-8 lg:mt-0 flex justify-center" yOffset={40} delay={0.2} duration={0.8}>
            <div className="relative w-full max-w-[500px] flex items-center justify-center">
              <img
                src={heroImage}
                alt="KDN Services Overview"
                className="w-full h-auto object-contain"
              />
            </div>
          </FadeIn>
        </div>

        {/* Hero Stats Bar */}
        <FadeIn yOffset={30} delay={0.4}>
          <div className="mt-16 sm:mt-24 rounded-3xl border border-brand/10 bg-white/60 backdrop-blur-md p-6 sm:p-8 shadow-soft grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand text-white shadow-brand/20 shadow-lg">
                <Rocket className="h-5 w-5" />
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-ink">25+</div>
                <div className="text-xs text-ink-soft font-medium">Projects Delivered</div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand text-white shadow-brand/20 shadow-lg">
                <Star className="h-5 w-5" />
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-ink">5.0</div>
                <div className="text-xs text-ink-soft font-medium">Client Rating</div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand text-white shadow-brand/20 shadow-lg">
                <ThumbsUp className="h-5 w-5" />
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-ink">20+</div>
                <div className="text-xs text-ink-soft font-medium">Happy Clients</div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand text-white shadow-brand/20 shadow-lg">
                <Briefcase className="h-5 w-5" />
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-ink">8+</div>
                <div className="text-xs text-ink-soft font-medium">Industries Served</div>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {groups.map((g) => (
        <section key={g.title} className="border-t py-20 bg-gradient-to-b from-white to-slate-50/30">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <FadeIn>
              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl text-ink">
                {g.title}
              </h2>
            </FadeIn>
            <FadeInStagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {g.items.map((s) => (
                <FadeIn key={s.name}>
                  <article className="group flex gap-5 rounded-3xl border bg-white p-6 transition-all hover:-translate-y-1 hover:border-brand/40 hover:shadow-soft h-full">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand transition-colors group-hover:bg-gradient-brand group-hover:text-white">
                      <s.icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-semibold text-ink">{s.name}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-soft">{s.desc}</p>
                    </div>
                  </article>
                </FadeIn>
              ))}
            </FadeInStagger>
          </div>
        </section>
      ))}

      {/* Let's Talk CTA Section */}
      <section className="px-6 pb-20 sm:px-8 pt-12">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <div className="relative overflow-hidden rounded-[2.5rem] bg-ink p-10 text-white sm:p-16">
              <div aria-hidden className="absolute inset-0 opacity-50">
                <div className="animate-blob absolute -left-20 -top-20 h-96 w-96 bg-gradient-brand blur-3xl" />
                <div className="animate-blob absolute -right-24 -bottom-24 h-[480px] w-[480px] bg-gradient-brand blur-3xl [animation-delay:2.5s]" />
              </div>
              <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
                <div>
                  <SectionLabel>Let's Build Something Great</SectionLabel>
                  <h2 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
                    Not sure which service <br />
                    <span className="text-gradient-brand">you need?</span>
                  </h2>
                  <p className="mt-4 max-w-lg text-white/70">
                    A free 30-minute call is the fastest way to find out what will move the needle first — no obligations.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <Link
                    to="/contact"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
                  >
                    Book a Free Consultation
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
