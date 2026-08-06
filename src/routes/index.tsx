import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, useCallback } from "react";
import { FadeIn, FadeInStagger } from "@/components/ui/fade-in";
import ProcessSection from "@/components/site/ProcessSection";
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
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import heroSectionImg from "@/assets/Herosection.png";
import hero from "@assets/hero.png";
import samvadcare from "@/assets/samvadd-care.jpeg";
import act from "@/assets/act.png";
import kaya from "@/assets/kaya.png";
import dapatel from "@/assets/DA-patel.jpeg";
import sapatel from "@/assets/SA-patel.jpeg";
import pateltraders from "@/assets/Patel-traders.jpeg";
import astrorudrax from "@/assets/astrorudrax.jpeg";
import school from "@/assets/school.jpeg";
import fitbee from "@/assets/fitbee.jpeg";
import kiddos from "@/assets/kiddos.jpeg";
import jims from "@/assets/jims.png";
import aht from "@/assets/aht.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KDN Creative Solutions | Websites, Ads & SEO That Grow Revenue" },
      {
        name: "description",
        content:
          "KDN Creative Solutions designs websites and runs Meta Ads, Google Ads, and SEO for growth-focused businesses worldwide. See real results from real clients.",
      },
      {
        name: "keywords",
        content:
          "digital growth agency, website design and development agency, Meta Ads management agency, Google Ads agency, SEO agency, full-service digital marketing agency",
      },
      { property: "og:title", content: "KDN Creative Solutions | Websites, Ads & SEO That Grow Revenue" },
      {
        property: "og:description",
        content: "KDN Creative Solutions designs websites and runs Meta Ads, Google Ads, and SEO for growth-focused businesses worldwide. See real results from real clients.",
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
  { icon: Code2, title: "Website Development", desc: "Fast, conversion-built websites engineered on modern technology, not templates." },
  { icon: Palette, title: "UI/UX Design", desc: "Interfaces designed to turn a visitor's first three seconds into a booked enquiry." },
  { icon: Search, title: "SEO", desc: "Rank for the searches that already have buying intent, and keep the traffic once you've earned it." },
  { icon: Target, title: "Meta Ads", desc: "Facebook and Instagram funnels built around a real offer, a clean account, and creative that stops the scroll." },
  { icon: Megaphone, title: "Google Ads", desc: "Search, Performance Max, and retargeting structured to capture demand that already exists." },
  { icon: Share2, title: "Social Media Management", desc: "Content systems and reels built to compound followers into customers, not just impressions." },
  { icon: Sparkles, title: "Brand Identity", desc: "A visual system and voice distinctive enough to be recognised without the logo." },
  { icon: PenTool, title: "Content Creation", desc: "Reels, shoots, and copy built around retention and conversion, not just output volume." },
] as const;

const whyUs = [
  { icon: LineChart, title: "Results-Driven", desc: "Every deliverable ties back to a KPI you actually track: leads, bookings, revenue, rankings." },
  { icon: Heart, title: "One Accountable Team", desc: "Designers, marketers, and developers working from the same brief, not handed off between vendors." },
  { icon: CheckCircle2, title: "Radical Transparency", desc: "Weekly updates, clear milestones, and access to the same numbers we're looking at." },
  { icon: Timer, title: "Built for Speed", desc: "Sprints measured in days, structured to launch fast without cutting corners." },
  { icon: Wallet, title: "Scoped to Your Reality", desc: "Every engagement is quoted around your actual budget and goals, not a fixed package." },
  { icon: Globe2, title: "Cross-Market Experience", desc: "Campaigns built and corrected for currency, locale, and market conditions, wherever your customers are." },
  { icon: LifeBuoy, title: "Long-Term Partnership", desc: "Most engagements continue past launch, because growth isn't a one-time event." },
  { icon: Zap, title: "Performance-First Engineering", desc: "Core Web Vitals, accessibility, and SEO are structural decisions, not an afterthought." },
] as const;

const processSteps = [
  { n: "01", icon: Compass, title: "Discover", desc: "Deep dive into your business, audience, and goals." },
  { n: "02", icon: Layers, title: "Strategy", desc: "Positioning, messaging, and a plan mapped to outcomes." },
  { n: "03", icon: Palette, title: "Design", desc: "Beautiful, on-brand interfaces refined with real users." },
  { n: "04", icon: Code2, title: "Development", desc: "Robust, fast, accessible builds shipped in sprints." },
  { n: "05", icon: Megaphone, title: "Marketing", desc: "Launch campaigns across paid, organic, and content." },
  { n: "06", icon: Rocket, title: "Launch", desc: "QA, migration, and a launch day that goes flawlessly." },
  { n: "07", icon: Wrench, title: "Support", desc: "Ongoing optimisation, iteration, and continued support." },
] as const;

const portfolio = [
  { id: "astrorudrax", img: astrorudrax, title: "Astrorudrax", cat: "Wellness & Spiritual Services", tag: "Spiritual Wellness" },
  { id: "aht-homes", img: aht, title: "AHT Homes", cat: "Construction & Custom Home Building", tag: "Home Builder" },
  { id: "kaya-driving-school", img: kaya, title: "KAYA Driving School", cat: "Website Development & Digital Marketing", tag: "Website & Digital Marketing" },
  { id: "act-roadside-mechanics", img: act, title: "ACT Roadside Mechanics", cat: "Website Development & Digital Marketing", tag: "Website & Digital Marketing" },
  { id: "samvaad-care", img: samvadcare, title: "Samvaad Care", cat: "Healthcare & Mental Wellness", tag: "Tele-Wellness" },
  { id: "jims-flooring", img: jims, title: "Jim's Flooring", cat: "Home Improvement & Flooring", tag: "Flooring" },
  // { id: "kiddos-style", img: kiddos, title: "Kiddos Style", cat: "Fashion & Retail", tag: "Kids Retail" },
  // { id: "dr-dhruva", img: dapatel, title: "Dr. Dhruva Patel", cat: "Website Development & Digital Marketing", tag: "Healthcare" },
  // { id: "fitknee", img: fitbee, title: "Fit Knee", cat: "Website Development & Digital Marketing", tag: "Fitness" },
  // { id: "school-kdncreative", img: school, title: "School Website", cat: "Website Development & Digital Marketing", tag: "Education" },
  // { id: "sujala-patel", img: sapatel, title: "S A Patel", cat: "Website Development & Digital Marketing", tag: "Personal Brand" },
  // { id: "patel-traders", img: pateltraders, title: "Patel Traders", cat: "Website Development & Digital Marketing", tag: "Trading" },
] as const;

const categories = ["All", "Website Development & Digital Marketing", "Healthcare & Mental Wellness", "Home Improvement & Flooring", "Wellness & Spiritual Services", "Construction & Custom Home Building"] as const;

const stats = [
  { n: 25, suffix: "+", label: "Projects Delivered" },
  { n: 20, suffix: "+", label: "Happy Clients" },
  { n: 8, suffix: "+", label: "Industries Served" },
] as const;

const testimonials = [
  {
    name: "ACT Roadside Mechanics",
    role: "Mobile Mechanic & Roadside Assistance",
    initials: "ARM",
    rating: 5,
    quote:
      "KDN turned our online presence into a proper lead-generation system. With better content, targeted campaigns, and a clear strategy, we're reaching more Canberra customers and generating consistent enquiries.",
  },
  {
    name: "Astrorudrax",
    role: "Astrology, Numerology & Vastu",
    initials: "AR",
    rating: 5,
    quote:
      "KDN gave our brand the digital direction it was missing. From content and creative strategy to targeted marketing, we've built a stronger online presence and are connecting with the right audience consistently.",
  },
  {
    name: "Jim's Flooring",
    role: "Flooring & Home Improvement",
    initials: "JF",
    rating: 5,
    quote:
      "From zero qualified leads to a consistent, cost-efficient flow of enquiries within weeks — after we rebuilt the account structure the previous set-up had gotten wrong.",
  },
  {
    name: "KAYA Driving School",
    role: "Automotive Driving School",
    initials: "KS",
    rating: 5,
    quote:
      "A 22-page strategy document turned scattered ad spend into a system we could actually track — and finally see which campaigns were driving real bookings.",
  },
] as const;

const industries = [
  { icon: Building2, label: "Flooring & Home Improvement" },
  { icon: Car, label: "Automotive & Driving Schools" },
  { icon: HomeIcon, label: "Home Renovation & Interior Fit-Outs" },
  { icon: Stethoscope, label: "Health & Wellness" },
  { icon: UtensilsCrossed, label: "Restaurants & Hospitality" },
  { icon: ShoppingBag, label: "Retail & Fashion" },
  { icon: Palette, label: "Art & Home Décor" },
  { icon: GraduationCap, label: "Education" },
  { icon: Briefcase, label: "Professional Services" },
] as const;

const faqs = [
  {
    q: "How long does a typical project take?",
    a: "Landing pages ship in 2–3 weeks. Full websites take 4–8 weeks. Combined brand, website, and marketing engagements run 8–12 weeks with a phased launch.",
  },
  {
    q: "Do you work with businesses outside Australia and India?",
    a: "Yes. The team is built across Melbourne, Canberra, Sydney, and India, and runs campaigns for businesses in those markets and beyond, working asynchronously with a live weekly update cadence.",
  },
  {
    q: "What does an engagement cost?",
    a: "Every project is scoped individually around your goals and budget — from a single landing page to a full brand, website, and marketing system. Book a free consultation for a tailored quote, no obligation.",
  },
  {
    q: "Will you handle marketing after launch?",
    a: "Most clients move to an ongoing retainer covering SEO, paid ads, content, and continued optimisation once the initial build or campaign is live.",
  },
  {
    q: "How do we get started?",
    a: "Book a free 30-minute discovery call. The team audits your current setup, maps the opportunity, and hands you a plan you can use — with or without KDN.",
  },
] as const;

const logos = [
  "AHT Homes",
  "AstroRudrax",
  "Samvaad Care",
  "Kaya Driving School",
  "K S Automotive",
  "ACT Roadside Mechanics",
  "Jims Flooring",
  "Rich Wood Homes",
  "S. A. Patel",
  "Patel Traders",
  "AarogyaOne",
] as const;

/* ---------- page ---------- */

function Home() {
  return (
    <div className="overflow-x-hidden">
      <Hero />
      <TrustedBy />
      <Services />
      <WhyUs />
      {/* <Process /> */}
      <ProcessSection />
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
    <section className="relative -mt-28 flex min-h-[92vh] items-center overflow-hidden pt-40 pb-16">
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

      <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 sm:px-8 lg:grid-cols-[1.28fr_0.72fr] lg:items-center">
        <FadeIn yOffset={40} duration={0.8}>
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border bg-white/70 px-3.5 py-1.5 text-xs font-medium text-ink-soft backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
              </span>
              Full-Service Digital Growth Partner — Serving Clients Worldwide
            </div>

            <h1 className="mt-6 font-display text-[clamp(2.6rem,6vw,5.25rem)] font-bold leading-[1.02] tracking-tight">
              Your Website Should Be <br className="hidden sm:block" />
              <span className="text-gradient-brand">Working As Hard</span> <br />
              As You Do.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
              Your all-in-one digital marketing agency for websites, SEO, Google Ads, Meta Ads, and content. KDN Creative Solutions builds systems that attract, convert, and grow your business online.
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
                <span className="relative z-10">Book a Free Growth Consultation</span>
                <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 rounded-full border bg-white px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
              >
                See Real Client Results
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6">
              {[
                { k: "25+", v: "Launches" },
                { k: "5.0★", v: "Client Rating" },
                { k: "8+", v: "Industries Served" },
              ].map((s) => (
                <div key={s.v}>
                  <dt className="font-display text-2xl font-bold">{s.k}</dt>
                  <dd className="mt-1 text-xs text-ink-soft">{s.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </FadeIn>

        {/* right visual */}
        <FadeIn yOffset={40} delay={0.2} duration={0.8} className="relative w-full">
          <div className="relative flex min-h-[420px] w-full items-center justify-center lg:min-h-[500px]">
            {/* Main growth arrow background visual */}
            <img
              src={heroSectionImg}
              alt="KDN Creative Solutions — digital growth upward arrow"
              className="w-full max-w-none scale-110 object-contain drop-shadow-2xl sm:scale-125 lg:scale-140 lg:translate-x-6"
            />

            {/* Top float card - Average Organic Traffic Growth */}
            <div className="glass absolute right-[1%] top-[19%] z-10 flex items-center gap-3 rounded-2xl p-3.5 shadow-soft animate-float-vertical [animation-delay:0.5s]">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-brand text-white shadow-sm">
                <LineChart className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-ink-soft">Average Organic Traffic Growth</p>
                <p className="font-display text-base font-bold text-ink">+248%</p>
              </div>
            </div>

            {/* Bottom float card - Client rating */}
            <div className="glass absolute bottom-[12%] left-[12%] z-10 flex items-center gap-3 rounded-2xl p-3.5 shadow-soft animate-float-vertical [animation-delay:2s]">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-ink text-white shadow-sm">
                <Star className="h-5 w-5 fill-white" />
              </div>
              <div>
                <p className="text-xs text-ink-soft">Client rating</p>
                <p className="font-display text-base font-bold text-ink">5.0 / 5.0</p>
              </div>
            </div>
          </div>
        </FadeIn>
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
      <FadeIn>
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <p className="text-center text-xs font-medium uppercase tracking-[0.2em] text-ink-soft">
            Trusted by ambitious brands across Australia, India, US, UK and Canada.
          </p>
          <div className="relative mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
            <div className="animate-marquee flex w-max items-center gap-14">
              {doubled.map((name, i) => (
                <span
                  key={i}
                  className="whitespace-nowrap font-display text-2xl font-semibold text-ink/40 transition-colors hover:text-brand"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}

function Services() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <FadeIn>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <SectionLabel>What we do</SectionLabel>
              <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                What KDN Does — Services Overview
              </h2>
            </div>
            <p className="max-w-md text-ink-soft mb-5">
              Strategy, design, and performance marketing, handled by one accountable team instead of three disconnected vendors. Each line below links through to the full Services page.
            </p>
          </div>
        </FadeIn>

        <FadeInStagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <FadeIn key={s.title} className="h-full">
              <Link
                to="/services"
                className="group relative block overflow-hidden rounded-3xl border bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-brand/40 hover:shadow-brand h-full"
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
              </Link>
            </FadeIn>
          ))}
        </FadeInStagger>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-ink py-16 text-white sm:py-20">
      <div aria-hidden className="absolute inset-0 opacity-30">
        <div className="animate-blob absolute -left-20 top-20 h-96 w-96 bg-gradient-brand blur-3xl" />
        <div className="animate-blob absolute -right-32 bottom-0 h-[500px] w-[500px] bg-gradient-brand blur-3xl [animation-delay:3s]" />
      </div>

      <div className="mx-auto max-w-7xl px-6 sm:px-8 relative z-10">
        <FadeIn>
          <div className="max-w-3xl">
            <SectionLabel>Why KDN</SectionLabel>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Why Businesses <span className="text-gradient-brand">Choose KDN</span>
            </h2>
            <p className="mt-4 text-white/70">
              Every deliverable here is built to be checked against a number, not a vibe.
            </p>
          </div>
        </FadeIn>

        <FadeInStagger className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/5 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.map((w) => (
            <FadeIn key={w.title}>
              <div className="group relative bg-ink p-7 transition-colors hover:bg-white/[0.03] h-full">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-white/5 text-brand transition-all group-hover:bg-gradient-brand group-hover:text-white">
                  <w.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{w.desc}</p>
              </div>
            </FadeIn>
          ))}
        </FadeInStagger>
      </div>
    </section>
  );
}

// function Process() {
//   return (
//     <section className="py-24 sm:py-32">
//       <div className="mx-auto max-w-7xl px-6 sm:px-8">
//         <FadeIn>
//           <div className="mx-auto max-w-2xl text-center">
//             <SectionLabel>How we work</SectionLabel>
//             <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
//               How We Work — Our Process
//             </h2>
//             <p className="mt-4 text-ink-soft">
//               Seven steps, zero surprises. Every engagement moves through the same proven system, refined over 120+ launches.
//             </p>
//           </div>
//         </FadeIn>

//         <div className="relative mt-16">
//           <div aria-hidden className="pointer-events-none absolute left-0 right-0 top-16 hidden h-px bg-gradient-to-r from-transparent via-brand/40 to-transparent md:block" />
//           <FadeInStagger speed={0.12} className="grid gap-6 md:grid-cols-4 lg:grid-cols-7">
//             {processSteps.map((s) => (
//               <FadeIn key={s.n} className="relative">
//                 <div className="mx-auto grid h-14 w-14 place-items-center rounded-full border-2 border-brand/20 bg-white shadow-soft">
//                   <s.icon className="h-5 w-5 text-brand" />
//                 </div>
//                 <div className="mt-4 text-center">
//                   <p className="font-display text-xs font-bold text-brand">{s.n}</p>
//                   <h3 className="mt-1 font-display text-base font-semibold">{s.title}</h3>
//                   <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">{s.desc}</p>
//                 </div>
//               </FadeIn>
//             ))}
//           </FadeInStagger>
//         </div>
//       </div>
//     </section>
//   );
// }

function Portfolio() {
  const [cat, setCat] = useState<(typeof categories)[number]>("All");
  const filtered = cat === "All" ? portfolio : portfolio.filter((p) => p.cat === cat);

  return (
    <section className="bg-surface-muted py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <FadeIn>
          <div className="flex flex-col gap-10">
            <div className="max-w-3xl">
              <SectionLabel>Selected work</SectionLabel>
              <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                Work we're proud of.
              </h2>
              <p className="mt-4 text-ink-soft max-w-2xl">
                See how we've helped flooring showrooms, driving schools, wellness brands, restaurants, and retail businesses across Australia and India grow online.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all cursor-pointer shadow-xs ${cat === c
                    ? "border-ink bg-ink text-white"
                    : "border-transparent bg-white text-ink-soft hover:border-ink/10"
                    }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeInStagger key={cat} className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
            <FadeIn key={p.title} xOffset={i % 2 === 0 ? -50 : 50} yOffset={0} duration={0.8}>
              <Link
                to="/portfolio"
                hash={`project-${p.id}`}
                className="group relative block overflow-hidden rounded-3xl bg-white shadow-soft h-full"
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
              </Link>
            </FadeIn>
          ))}
        </FadeInStagger>

        <FadeIn className="mt-12 text-center">
          <Link
            to="/portfolio"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white shadow-brand transition-transform hover:-translate-y-0.5"
          >
            <span
              aria-hidden
              className="absolute inset-0 -z-0 translate-y-full bg-gradient-brand transition-transform duration-500 group-hover:translate-y-0"
            />
            <span className="relative z-10">View Full Portfolio</span>
            <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}

function Results() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <FadeIn>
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
            <FadeInStagger className="grid grid-cols-2 gap-6 sm:grid-cols-3">
              {stats.map((s) => (
                <FadeIn key={s.label}>
                  <div className="rounded-2xl bg-white/10 p-5 backdrop-blur h-full">
                    <dt className="font-display text-4xl font-bold sm:text-5xl">
                      <Counter to={s.n} suffix={s.suffix} />
                    </dt>
                    <dd className="mt-2 text-xs uppercase tracking-widest text-white/70">
                      {s.label}
                    </dd>
                  </div>
                </FadeIn>
              ))}
            </FadeInStagger>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const prev = () => {
    setCurrentIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  };

  const next = useCallback(() => {
    setCurrentIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1));
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      next();
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused, next]);

  return (
    <section className="py-16 sm:py-20 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <SectionLabel>What Clients Say</SectionLabel>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Client Testimonials
            </h2>
            <p className="mt-4 text-ink-soft text-sm sm:text-base leading-relaxed">
              Read how we've helped growth-focused businesses expand their reach and generate consistent leads.
            </p>
          </div>
        </FadeIn>

        <div
          className="relative mt-12 max-w-3xl mx-auto px-4 sm:px-12"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        // onTouchStart={() => setIsPaused(true)}
        // onTouchEnd={() => setIsPaused(false)}
        >
          {/* Slider Container */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((t) => (
                <div key={t.name} className="w-full shrink-0 px-2 sm:px-4">
                  <figure className="relative flex flex-col rounded-3xl border bg-white p-8 sm:p-10 transition-all shadow-sm hover:shadow-brand min-h-[300px]">
                    <div className="flex items-center gap-1 text-brand">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-current" />
                      ))}
                    </div>
                    <blockquote className="mt-6 flex-1 text-base sm:text-lg leading-relaxed text-ink font-medium">
                      "{t.quote}"
                    </blockquote>
                    <figcaption className="mt-8 flex items-center gap-4 border-t pt-5">
                      <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-brand font-display text-sm font-bold text-white shadow-sm">
                        {t.initials}
                      </div>
                      <div>
                        <p className="font-semibold text-ink text-base">{t.name}</p>
                        <p className="text-xs sm:text-sm text-ink-soft">{t.role}</p>
                      </div>
                    </figcaption>
                  </figure>
                </div>
              ))}
            </div>
          </div>

          {/* Left Arrow Button */}
          <button
            onClick={prev}
            aria-label="Previous Testimonial"
            className="hidden sm:grid absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 sm:-translate-x-4 h-12 w-12 place-items-center rounded-full bg-white border border-gray-200 text-ink shadow-md transition-all hover:bg-brand hover:text-white hover:border-brand focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2 z-10"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          {/* Right Arrow Button */}
          <button
            onClick={next}
            aria-label="Next Testimonial"
            className="hidden sm:grid absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 sm:translate-x-4 h-12 w-12 place-items-center rounded-full bg-white border border-gray-200 text-ink shadow-md transition-all hover:bg-brand hover:text-white hover:border-brand focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2 z-10"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* Navigation Dots */}
          <div className="mt-8 flex justify-center gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${currentIndex === index ? "w-8 bg-brand" : "w-2.5 bg-gray-300 hover:bg-gray-400"
                  }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CaseStudy() {
  return (
    <section className="bg-surface-muted py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <FadeIn>
          <div className="max-w-2xl">
            <SectionLabel>Featured Case Study</SectionLabel>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Building a trusted astrology brand from the ground up.
            </h2>
          </div>
        </FadeIn>
        <div className="mt-12 grid gap-8 rounded-3xl bg-white p-8 shadow-soft sm:p-10 lg:grid-cols-[1.1fr_1fr]">
          <FadeInStagger className="grid gap-6 sm:grid-cols-2">
            {[
              { label: "Challenge", body: "Astrorudrax was a newly established astrology brand with no digital presence and needed consistent bookings." },
              { label: "Our Solution", body: "Designed a premium website, optimised Google Business Profile, and launched Meta Ads." },
              { label: "Timeline", body: "Website completed in 10 Days. Ongoing digital growth campaigns." },
              { label: "Result", body: "+110% online visibility, 300+ qualified leads, and steady consultation enquiries." },
            ].map((b) => (
              <FadeIn key={b.label}>
                <div className="rounded-2xl border bg-white p-5 h-full">
                  <p className="text-xs font-semibold uppercase tracking-widest text-brand">
                    {b.label}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink">{b.body}</p>
                </div>
              </FadeIn>
            ))}
          </FadeInStagger>
          <FadeIn delay={0.2} className="relative overflow-hidden rounded-2xl">
            <div className="h-full w-full min-h-[300px]">
              <img
                src={astrorudrax}
                alt="Astrorudrax case study"
                width={1200}
                height={900}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-4 bottom-4">
                <Link
                  to="/portfolio"
                  hash="project-astrorudrax"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink"
                >
                  Read the full study <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function Industries() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <SectionLabel>Industries</SectionLabel>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Industries Served
            </h2>
          </div>
        </FadeIn>
        <FadeInStagger className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {industries.map((i) => (
            <FadeIn key={i.label}>
              <div className="group flex flex-col items-start gap-4 rounded-2xl border bg-white p-6 transition-all hover:-translate-y-1 hover:border-brand/40 hover:shadow-soft h-full">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand transition-colors group-hover:bg-gradient-brand group-hover:text-white">
                  <i.icon className="h-5 w-5" />
                </div>
                <p className="font-semibold text-ink">{i.label}</p>
              </div>
            </FadeIn>
          ))}
        </FadeInStagger>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="bg-surface-muted py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <FadeIn>
          <div className="text-center">
            <SectionLabel>FAQ</SectionLabel>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Answers, up front.
            </h2>
          </div>
        </FadeIn>
        <FadeIn className="mt-14 divide-y overflow-hidden rounded-3xl border bg-white">
          <div>
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q}>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="grid w-full grid-cols-[1fr_auto] items-center gap-4 px-6 py-5 text-left cursor-pointer"
                  >
                    <span className="font-display text-lg font-semibold text-ink">{f.q}</span>
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all ${isOpen ? "rotate-45 border-brand bg-brand text-white" : ""
                        }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                  <div
                    className={`grid overflow-hidden px-6 transition-all duration-500 ${isOpen ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr] pb-0"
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
        </FadeIn>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="px-6 py-16 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <FadeIn>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-ink p-10 text-white sm:p-16">
            <div aria-hidden className="absolute inset-0 opacity-50">
              <div className="animate-blob absolute -left-20 -top-20 h-96 w-96 bg-gradient-brand blur-3xl" />
              <div className="animate-blob absolute -right-24 -bottom-24 h-[480px] w-[480px] bg-gradient-brand blur-3xl [animation-delay:2.5s]" />
            </div>
            <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
              <div>
                <SectionLabel>Let's talk</SectionLabel>
                <h2 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
                  Let's Build Something <span className="text-gradient-brand">That Grows</span>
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
                  Book a Free Consultation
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
        </FadeIn>
      </div>
    </section>
  );
}
