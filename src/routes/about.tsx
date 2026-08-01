import { createFileRoute, Link } from "@tanstack/react-router";
import { FadeIn, FadeInStagger } from "@/components/ui/fade-in";
import { 
  ArrowUpRight, 
  Sparkles, 
  Users, 
  Compass, 
  Heart, 
  LineChart, 
  Palette, 
  TrendingUp, 
  Target,
  DollarSign,
  ShieldCheck,
  Award
} from "lucide-react";
import about from "@/assets/about.png";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About KDN Creative Solutions | Digital Marketing Agency" },
      { name: "description", content: "KDN Creative Solutions is a boutique digital marketing agency serving Australia and India — combining web design, branding, SEO and paid ads under one roof." },
      { name: "keywords", content: "about KDN Creative Solutions, digital marketing agency team, boutique creative agency Australia India" },
      { property: "og:title", content: "About KDN Creative Solutions | Digital Marketing Agency" },
      { property: "og:description", content: "KDN Creative Solutions is a boutique digital marketing agency serving Australia and India — combining web design, branding, SEO and paid ads under one roof." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

const features = [
  { k: "One Team", v: "One team across strategy, design, development and paid media — no hand-offs between agencies." },
  { k: "Client-Ready", v: "Client-ready deliverables — polished strategy documents, not rough notes." },
  { k: "Budget-Realistic", v: "Budget-realistic campaigns — every account is checked for currency, locale, and spend fit for its actual market." },
  { k: "Long-Term Partnership", v: "Long-term partnership — most clients stay on for ongoing optimisation, not a one-off launch." },
];

/* ---------- sections ---------- */

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border bg-white px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand">
      <span className="h-1.5 w-1.5 rounded-full bg-brand" />
      {children}
    </span>
  );
}

function About() {
  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-6 pt-10 pb-20 sm:px-8 sm:pt-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8 items-center">
          {/* Left Column: Text & Hero Features */}
          <FadeIn className="lg:col-span-7 space-y-6" yOffset={40} duration={0.8}>
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft border border-brand/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-brand">
                <span className="h-1.5 w-1.5 rounded-full bg-brand animate-ping" /> About KDN
              </span>
              <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7.5xl text-ink">
                A Boutique Studio, <br />
                Built for <br />
                <span className="relative inline-block text-brand">
                  Ambitious Brands
                  <span className="absolute left-0 bottom-2 h-2.5 w-full bg-brand/10 -z-10 rounded-full" />
                </span>
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-ink-soft">
                KDN Creative Solutions is a boutique digital marketing agency delivering end-to-end campaign management, strategy, and creative for clients across Australia — Melbourne, Canberra, and Sydney — and India.
              </p>

              {/* Micro Pillars */}
              <div className="flex flex-wrap gap-6 pt-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                    <Users className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-ink">Senior Team</div>
                    <div className="text-xs text-ink-soft">of Experts</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                    <Target className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-ink">Results-Driven</div>
                    <div className="text-xs text-ink-soft">Approach</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                    <Heart className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-ink">Client Success</div>
                    <div className="text-xs text-ink-soft">First</div>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Right Column: 3D Office/Building Illustration Mockup */}
          <FadeIn className="lg:col-span-5 relative mt-8 lg:mt-0 flex justify-center" yOffset={40} delay={0.2} duration={0.8}>
            <div className="relative w-full max-w-[600px] flex items-center justify-center">
              <img 
                src={about} 
                alt="KDN Creative Solutions" 
                className="w-full h-auto object-contain"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Story & What Sets Us Apart Section */}
      <section className="bg-surface-muted py-24 border-t border-b border-slate-100">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 sm:px-8 lg:grid-cols-2 items-start">
          <FadeIn className="space-y-6">
            <div>
              <h2 className="font-display text-4xl font-bold tracking-tight text-ink">Our approach.</h2>
              <div className="space-y-6 text-base leading-relaxed text-ink-soft mt-6">
                <p>
                  We work as a single team across web design and development, brand identity, SEO, Meta Ads, Google Ads, and social media — so strategy, design, and performance marketing are never disconnected from each other.
                </p>
                <p>
                  We're small enough to care about every pixel and every campaign line item, and structured enough to run projects for flooring showrooms, driving schools, restaurants, wellness platforms, and retail brands at the same time, without losing the personal touch.
                </p>
              </div>
            </div>
          </FadeIn>
          <div className="space-y-6">
            <FadeIn>
              <h3 className="font-display text-2xl font-bold tracking-tight text-ink flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-brand" /> What Sets Us Apart
              </h3>
            </FadeIn>
            <FadeInStagger className="grid gap-4 sm:grid-cols-2">
              {features.map((f) => (
                <FadeIn key={f.k}>
                  <div className="rounded-3xl border border-slate-200/60 bg-white p-6 shadow-sm hover:shadow-md transition-shadow h-full">
                    <p className="font-display text-lg font-bold text-brand">{f.k}</p>
                    <p className="mt-2 text-xs leading-relaxed text-ink-soft">{f.v}</p>
                  </div>
                </FadeIn>
              ))}
            </FadeInStagger>
          </div>
        </div>
      </section>

      {/* Let's Talk CTA Section */}
      <section className="px-6 pb-24 sm:px-8 pt-12">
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
                    Ready to work <br />
                    <span className="text-gradient-brand">together?</span>
                  </h2>
                  <p className="mt-4 max-w-lg text-white/70">
                    Let's talk about your goals and how we can help you grow faster with the right strategy, creative and execution.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <Link
                    to="/contact"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
                  >
                    Book Free Consultation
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


