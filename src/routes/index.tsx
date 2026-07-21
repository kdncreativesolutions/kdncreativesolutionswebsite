import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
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
  CheckCircle2,
  Zap,
  Heart,
  Layers,
  Timer,
  Wallet,
  Globe2,
  LifeBuoy,
  Compass,
  LineChart,
  Rocket,
  Wrench,
  Star,
  Plus,
  Building2,
  Home as HomeIcon,
  Car,
  Stethoscope,
  UtensilsCrossed,
  ShoppingBag,
  GraduationCap,
  Briefcase,
} from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import work1 from "@/assets/work-1.jpg";
import work2 from "@/assets/work-2.jpg";
import work3 from "@/assets/work-3.jpg";
import work4 from "@/assets/work-4.jpg";
import work5 from "@/assets/work-5.jpg";
import work6 from "@/assets/work-6.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KDN Creative Solutions — Websites That Grow Businesses" },
      {
        name: "description",
        content:
          "Premium web design, development, branding, and performance marketing. We build high-converting digital experiences for ambitious brands.",
      },
      { property: "og:title", content: "KDN Creative Solutions — Websites That Grow Businesses" },
      {
        property: "og:description",
        content: "Premium websites, brands, and marketing systems for ambitious brands.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

/* ---------- utilities ---------- */

function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && (setInView(true), io.disconnect()),
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function Counter({ to, suffix = "", duration = 1600 }: { to: number; suffix?: string; duration?: number }) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.4);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);
  return <span ref={ref}>{n}{suffix}</span>;
}

/* ---------- data ---------- */

const services = [
  { icon: Code2, title: "Website Development", desc: "Fast, scalable sites built with modern tech and a designer's eye." },
  { icon: Palette, title: "UI/UX Design", desc: "Interfaces that feel effortless and convert visitors into customers." },
  { icon: Search, title: "SEO", desc: "Rank higher, capture intent, and win compounding organic traffic." },
  { icon: Target, title: "Meta Ads", desc: "Creative-first Facebook & Instagram funnels that print ROAS." },
  { icon: Megaphone, title: "Google Ads", desc: "Search, Performance Max, and retargeting that captures demand." },
  { icon: Share2, title: "Social Media", desc: "On-brand content systems, reels, and community that grows itself." },
  { icon: Sparkles, title: "Brand Identity", desc: "Distinctive brands with logos, systems, and voice built to last." },
  { icon: PenTool, title: "Content Creation", desc: "Reels, shoots, and copy tuned for retention and conversion." },
] as const;

const whyUs = [
  { icon: LineChart, title: "Results Driven", desc: "Every deliverable ties back to a KPI you actually care about." },
  { icon: Heart, title: "Creative Team", desc: "Designers, marketers, and engineers who obsess over craft." },
  { icon: CheckCircle2, title: "Transparent Process", desc: "Weekly demos, clear milestones, no surprises — ever." },
  { icon: Timer, title: "Fast Delivery", desc: "Sprints measured in days, not months. Momentum matters." },
  { icon: Wallet, title: "Fair Pricing", desc: "Boutique quality without the enterprise price tag." },
  { icon: Globe2, title: "Global Experience", desc: "Trusted by teams across AU, US, UK, Canada, and India." },
  { icon: LifeBuoy, title: "Long-term Support", desc: "We don't launch and leave — we're your growth partner." },
  { icon: Zap, title: "Performance First", desc: "Core Web Vitals, accessibility, and SEO baked in from day one." },
] as const;

const processSteps = [
  { n: "01", icon: Compass, title: "Discover", desc: "Deep dive into your business, audience, and goals." },
  { n: "02", icon: Layers, title: "Strategy", desc: "Positioning, messaging, and a plan mapped to outcomes." },
  { n: "03", icon: Palette, title: "Design", desc: "Beautiful, on-brand interfaces refined with real users." },
  { n: "04", icon: Code2, title: "Development", desc: "Robust, fast, accessible builds shipped in sprints." },
  { n: "05", icon: Megaphone, title: "Marketing", desc: "Launch campaigns across paid, organic, and content." },
  { n: "06", icon: Rocket, title: "Launch", desc: "QA, migration, and a launch day that goes flawlessly." },
  { n: "07", icon: Wrench, title: "Support", desc: "Ongoing optimisation, iteration, and 24/7 coverage." },
] as const;

const portfolio = [
  { img: work1, title: "Meridian Realty", cat: "Website", tag: "Real Estate" },
  { img: work2, title: "Atelier Fold", cat: "E-commerce", tag: "Fashion" },
  { img: work3, title: "Northline Studio", cat: "Branding", tag: "Identity" },
  { img: work4, title: "Pulse Analytics", cat: "Web App", tag: "SaaS" },
  { img: work5, title: "Casa Nera", cat: "Marketing", tag: "Restaurant" },
  { img: work6, title: "Apex Motors", cat: "Website", tag: "Automotive" },
] as const;

const categories = ["All", "Website", "E-commerce", "Web App", "Branding", "Marketing"] as const;

const stats = [
  { n: 120, suffix: "+", label: "Projects delivered" },
  { n: 15, suffix: "+", label: "Industries served" },
  { n: 98, suffix: "%", label: "Client satisfaction" },
  { n: 5, suffix: "+", label: "Countries served" },
] as const;

const testimonials = [
  {
    name: "Sarah Whitmore",
    role: "Director, Meridian Realty (AU)",
    initials: "SW",
    rating: 5,
    quote:
      "KDN rebuilt our entire digital presence in six weeks. Enquiries tripled the month after launch — the design and strategy are simply outstanding.",
  },
  {
    name: "Rahul Mehta",
    role: "Founder, Northline Studio (IN)",
    initials: "RM",
    rating: 5,
    quote:
      "A true partner, not a vendor. They challenged our thinking, sharpened our brand, and delivered a website that finally matches our ambition.",
  },
  {
    name: "Emma Clarke",
    role: "CMO, Pulse Analytics (UK)",
    initials: "EC",
    rating: 5,
    quote:
      "Every metric moved in the right direction. Conversion is up 62%, and the team is now on retainer for the next twelve months.",
  },
] as const;

const industries = [
  { icon: Building2, label: "Construction" },
  { icon: HomeIcon, label: "Real Estate" },
  { icon: Car, label: "Automotive" },
  { icon: Stethoscope, label: "Healthcare" },
  { icon: UtensilsCrossed, label: "Restaurants" },
  { icon: ShoppingBag, label: "Retail" },
  { icon: GraduationCap, label: "Education" },
  { icon: Briefcase, label: "Professional" },
] as const;

const faqs = [
  {
    q: "How long does a typical project take?",
    a: "Landing pages ship in 2–3 weeks. Full websites take 4–8 weeks. Brand + web + marketing engagements run 8–12 weeks with a phased launch.",
  },
  {
    q: "Do you work with clients outside Australia?",
    a: "Yes — we run projects across the US, UK, Canada, India, and the UAE. We work asynchronously with a live weekly demo cadence.",
  },
  {
    q: "What do your engagements cost?",
    a: "Projects start from AUD $3,500 for a landing page and scale to AUD $25k+ for full brand, web, and marketing systems. Fixed scope, fixed fee.",
  },
  {
    q: "Will you handle marketing after launch?",
    a: "Absolutely. Most of our clients continue on a monthly retainer for SEO, paid ads, content, and ongoing optimisation.",
  },
  {
    q: "How do we get started?",
    a: "Book a free 30-minute discovery call. We'll audit your current setup, map the opportunity, and give you a plan you can use — with or without us.",
  },
] as const;

const logos = [
  "Meridian", "Northline", "Apex Motors", "Pulse", "Atelier Fold",
  "Casa Nera", "Harborlight", "Kindred Co.", "Vantage Group", "Studio Ora",
] as const;

/* ---------- page ---------- */

function Home() {
  return (
    <div className="overflow-x-hidden">
      <Hero />
      <TrustedBy />
      <Services />
      <WhyUs />
      <Process />
      <Portfolio />
      <Results />
      <Testimonials />
      <CaseStudy />
      <Industries />
      <FAQ />
      <CTA />
    </div>
  );
}

/* ---------- hero ---------- */

function Hero() {
  return (
    <section className="relative -mt-24 flex min-h-[92vh] items-center overflow-hidden pt-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-soft"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[80vh] bg-gradient-radial"
      />
      {/* floating blobs */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-float absolute left-[6%] top-[18%] h-56 w-56 rounded-full opacity-40 blur-3xl" style={{ background: "var(--gradient-brand)" }} />
        <div className="animate-float absolute right-[8%] top-[10%] h-72 w-72 rounded-full opacity-30 blur-3xl [animation-delay:2s]" style={{ background: "var(--gradient-brand)" }} />
        <div className="animate-float absolute bottom-[6%] left-[40%] h-64 w-64 rounded-full opacity-25 blur-3xl [animation-delay:4s]" style={{ background: "var(--gradient-brand)" }} />
      </div>

      <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border bg-white/70 px-3.5 py-1.5 text-xs font-medium text-ink-soft backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
            </span>
            Now booking Q1 2026 · Melbourne · Worldwide
          </div>

          <h1 className="mt-6 font-display text-[clamp(2.6rem,6vw,5.25rem)] font-bold leading-[1.02] tracking-tight">
            We build <span className="text-gradient-brand">websites</span> <br className="hidden sm:block" />
            that grow businesses.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
            KDN Creative Solutions is a premium digital studio pairing beautiful
            design with performance marketing — so ambitious brands ship faster
            and grow further.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/contact"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white shadow-brand transition-transform hover:-translate-y-0.5"
            >
              <span
                aria-hidden
                className="absolute inset-0 -z-0 translate-y-full bg-gradient-brand transition-transform duration-500 group-hover:translate-y-0"
              />
              <span className="relative z-10">Get free consultation</span>
              <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 rounded-full border bg-white px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
            >
              View portfolio
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6">
            {[
              { k: "120+", v: "Launches" },
              { k: "5.0★", v: "Client rating" },
              { k: "7yr", v: "In business" },
            ].map((s) => (
              <div key={s.v}>
                <dt className="font-display text-2xl font-bold">{s.k}</dt>
                <dd className="mt-1 text-xs text-ink-soft">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* right visual */}
        <div className="relative">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] shadow-brand">
            <img
              src={heroBg}
              alt="Abstract premium purple 3D shapes"
              width={1920}
              height={1280}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
          </div>
          {/* floating glass cards */}
          <div className="glass absolute -left-6 top-10 flex items-center gap-3 rounded-2xl p-4 shadow-soft">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-brand text-white">
              <LineChart className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-ink-soft">Organic traffic</p>
              <p className="font-display font-bold">+248%</p>
            </div>
          </div>
          <div className="glass absolute -bottom-6 right-2 flex items-center gap-3 rounded-2xl p-4 shadow-soft">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-ink text-white">
              <Star className="h-5 w-5 fill-white" />
            </div>
            <div>
              <p className="text-xs text-ink-soft">Client rating</p>
              <p className="font-display font-bold">5.0 / 5.0</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- sections ---------- */

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border bg-white px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand">
      <span className="h-1.5 w-1.5 rounded-full bg-brand" />
      {children}
    </span>
  );
}

function TrustedBy() {
  const doubled = [...logos, ...logos];
  return (
    <section className="border-y bg-surface-muted py-12">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <p className="text-center text-xs font-medium uppercase tracking-[0.2em] text-ink-soft">
          Trusted by ambitious brands · Australia · US · UK · Canada · India
        </p>
        <div className="relative mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
          <div className="animate-marquee flex w-max items-center gap-14">
            {doubled.map((name, i) => (
              <span
                key={i}
                className="whitespace-nowrap font-display text-2xl font-semibold text-ink/40 transition-colors hover:text-ink"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <SectionLabel>What we do</SectionLabel>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              A full-stack studio, built for growth.
            </h2>
          </div>
          <p className="max-w-md text-ink-soft">
            From strategy to launch to scale — one team, one clear playbook,
            and a serious obsession with results.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <article
              key={s.title}
              className="group relative overflow-hidden rounded-3xl border bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-brand/40 hover:shadow-brand"
            >
              <span className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-brand-soft opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-white transition-colors duration-500 group-hover:bg-gradient-brand">
                  <s.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-6 font-display text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.desc}</p>
                <div className="mt-6 flex items-center gap-1 text-xs font-semibold text-brand opacity-0 transition-all duration-300 group-hover:opacity-100">
                  Learn more <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
              </div>
              <span className="absolute right-4 top-4 font-display text-xs font-semibold text-ink-soft/40">
                0{i + 1}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 text-white sm:py-32">
      <div aria-hidden className="absolute inset-0 opacity-30">
        <div className="animate-blob absolute -left-20 top-20 h-96 w-96 bg-gradient-brand blur-3xl" />
        <div className="animate-blob absolute -right-32 bottom-0 h-[500px] w-[500px] bg-gradient-brand blur-3xl [animation-delay:3s]" />
      </div>

      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="max-w-3xl">
          <SectionLabel>Why KDN</SectionLabel>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Boutique craft. <span className="text-gradient-brand">Agency firepower.</span>
          </h2>
          <p className="mt-4 text-white/70">
            We're small enough to care about every pixel, and structured enough
            to run campaigns across three continents without dropping a beat.
          </p>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/5 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.map((w) => (
            <div key={w.title} className="group relative bg-ink p-7 transition-colors hover:bg-white/[0.03]">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-white/5 text-brand transition-all group-hover:bg-gradient-brand group-hover:text-white">
                <w.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold">{w.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{w.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <SectionLabel>How we work</SectionLabel>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            A calm, deliberate process.
          </h2>
          <p className="mt-4 text-ink-soft">
            Seven steps. Zero surprises. Every engagement moves through the same
            proven system — refined over 120+ launches.
          </p>
        </div>

        <div className="relative mt-16">
          <div aria-hidden className="pointer-events-none absolute left-0 right-0 top-16 hidden h-px bg-gradient-to-r from-transparent via-brand/40 to-transparent md:block" />
          <ol className="grid gap-6 md:grid-cols-4 lg:grid-cols-7">
            {processSteps.map((s) => (
              <li key={s.n} className="relative">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-full border-2 border-brand/20 bg-white shadow-soft">
                  <s.icon className="h-5 w-5 text-brand" />
                </div>
                <div className="mt-4 text-center">
                  <p className="font-display text-xs font-bold text-brand">{s.n}</p>
                  <h3 className="mt-1 font-display text-base font-semibold">{s.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  const [cat, setCat] = useState<(typeof categories)[number]>("All");
  const filtered = cat === "All" ? portfolio : portfolio.filter((p) => p.cat === cat);

  return (
    <section className="bg-surface-muted py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <SectionLabel>Selected work</SectionLabel>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Work we're proud of.
            </h2>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                  cat === c
                    ? "border-ink bg-ink text-white"
                    : "border-transparent bg-white text-ink-soft hover:border-ink/10"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <article
              key={p.title}
              className="group relative animate-fade-up overflow-hidden rounded-3xl bg-white shadow-soft"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  width={1200}
                  height={900}
                  className="h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/0 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute inset-x-5 bottom-5 flex translate-y-4 items-center justify-between opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink">
                    {p.tag}
                  </span>
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-brand text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between p-5">
                <div>
                  <h3 className="font-display text-lg font-semibold">{p.title}</h3>
                  <p className="text-xs text-ink-soft">{p.cat} · {p.tag}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Results() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid gap-10 rounded-[2.5rem] bg-gradient-brand p-10 text-white shadow-brand sm:p-14 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <SectionLabel>The numbers</SectionLabel>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Results, not fluff.
            </h2>
            <p className="mt-4 max-w-md text-white/80">
              We measure success in revenue, leads, and rankings — not vanity
              metrics. Here's what our partnership looks like in numbers.
            </p>
          </div>
          <dl className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl bg-white/10 p-5 backdrop-blur">
                <dt className="font-display text-4xl font-bold sm:text-5xl">
                  <Counter to={s.n} suffix={s.suffix} />
                </dt>
                <dd className="mt-2 text-xs uppercase tracking-widest text-white/70">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <SectionLabel>Loved by clients</SectionLabel>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Words from the people we build for.
          </h2>
        </div>
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="relative flex flex-col rounded-3xl border bg-white p-8 transition-all hover:-translate-y-1 hover:shadow-brand"
            >
              <div className="flex items-center gap-0.5 text-brand">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-5 flex-1 text-lg leading-relaxed">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3 border-t pt-5">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-brand font-display text-sm font-bold text-white">
                  {t.initials}
                </div>
                <div>
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-xs text-ink-soft">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function CaseStudy() {
  return (
    <section className="bg-surface-muted py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <SectionLabel>Case study</SectionLabel>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            From invisible to industry leader.
          </h2>
        </div>
        <div className="mt-12 grid gap-8 rounded-3xl bg-white p-8 shadow-soft sm:p-10 lg:grid-cols-[1.1fr_1fr]">
          <div className="grid gap-6 sm:grid-cols-2">
            {[
              { label: "Challenge", body: "Meridian Realty had a dated site, no organic traffic, and paid campaigns bleeding cash." },
              { label: "Our Solution", body: "Rebrand, new website, restructured Google Ads, and an SEO content engine." },
              { label: "Timeline", body: "Full launch in 6 weeks. Ongoing retainer since April 2024." },
              { label: "Result", body: "3× enquiries, 248% organic growth, 42% lower cost per lead." },
            ].map((b) => (
              <div key={b.label} className="rounded-2xl border bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-brand">
                  {b.label}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink">{b.body}</p>
              </div>
            ))}
          </div>
          <div className="relative overflow-hidden rounded-2xl">
            <img
              src={work1}
              alt="Meridian Realty case study"
              width={1200}
              height={900}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-4 bottom-4">
              <Link
                to="/case-studies"
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink"
              >
                Read the full study <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Industries() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <SectionLabel>Industries</SectionLabel>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Built for ambitious businesses.
          </h2>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {industries.map((i) => (
            <div
              key={i.label}
              className="group flex flex-col items-start gap-4 rounded-2xl border bg-white p-6 transition-all hover:-translate-y-1 hover:border-brand/40 hover:shadow-soft"
            >
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand transition-colors group-hover:bg-gradient-brand group-hover:text-white">
                <i.icon className="h-5 w-5" />
              </div>
              <p className="font-semibold">{i.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="bg-surface-muted py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <div className="text-center">
          <SectionLabel>FAQ</SectionLabel>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Answers, up front.
          </h2>
        </div>
        <div className="mt-14 divide-y overflow-hidden rounded-3xl border bg-white">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="grid w-full grid-cols-[1fr_auto] items-center gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-lg font-semibold">{f.q}</span>
                  <span
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all ${
                      isOpen ? "rotate-45 border-brand bg-brand text-white" : ""
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
                <div
                  className={`grid overflow-hidden px-6 transition-all duration-500 ${
                    isOpen ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr] pb-0"
                  }`}
                >
                  <p className="min-h-0 max-w-2xl text-sm leading-relaxed text-ink-soft">
                    {f.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="px-6 pb-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-ink p-10 text-white sm:p-16">
          <div aria-hidden className="absolute inset-0 opacity-50">
            <div className="animate-blob absolute -left-20 -top-20 h-96 w-96 bg-gradient-brand blur-3xl" />
            <div className="animate-blob absolute -right-24 -bottom-24 h-[480px] w-[480px] bg-gradient-brand blur-3xl [animation-delay:2.5s]" />
          </div>
          <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <SectionLabel>Let's talk</SectionLabel>
              <h2 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
                Let's build something <span className="text-gradient-brand">amazing</span> together.
              </h2>
              <p className="mt-4 max-w-lg text-white/70">
                Book a free 30-minute call. We'll audit your current setup, map
                the opportunity, and share a plan you can actually use.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Link
                to="/contact"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
              >
                Book free consultation
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-4 text-sm font-semibold text-white backdrop-blur hover:bg-white/10"
              >
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
