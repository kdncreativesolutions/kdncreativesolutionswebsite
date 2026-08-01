import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { FadeIn, FadeInStagger } from "@/components/ui/fade-in";
import {
  Compass,
  Layers,
  Palette,
  Code2,
  Megaphone,
  Rocket,
  Wrench,
  ArrowUpRight,
  TrendingUp,
  Star,
  Activity,
  ArrowUpFromLine
} from "lucide-react";

// Inline Custom Premium SVGs to represent the 3D icons at the bottom of each card

function DiscoverSvg() {
  return (
    <svg viewBox="0 0 100 100" className="w-16 h-16 select-none pointer-events-none transition-transform duration-500 group-hover:scale-110 drop-shadow-[0_8px_16px_rgba(94,23,235,0.18)]">
      <defs>
        <linearGradient id="svgBrandGrad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A855F7" />
          <stop offset="100%" stopColor="#5E17EB" />
        </linearGradient>
      </defs>
      {/* Handle */}
      <rect x="58" y="58" width="10" height="28" rx="5" transform="rotate(-45 58 58)" fill="url(#svgBrandGrad)" />
      {/* Rim */}
      <circle cx="42" cy="42" r="22" stroke="url(#svgBrandGrad)" strokeWidth="6" fill="#F3E8FF" fillOpacity="0.4" />
      {/* Inner glass highlight */}
      <circle cx="42" cy="42" r="16" fill="white" fillOpacity="0.2" />
      <path d="M32 32C35 29 40 29 43 32" stroke="white" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.7" />
    </svg>
  );
}

function StrategySvg() {
  return (
    <svg viewBox="0 0 100 100" className="w-16 h-16 select-none pointer-events-none transition-transform duration-500 group-hover:scale-110 drop-shadow-[0_8px_16px_rgba(94,23,235,0.18)]">
      {/* Outer Ring */}
      <circle cx="50" cy="50" r="32" stroke="url(#svgBrandGrad)" strokeWidth="4" fill="#F3E8FF" fillOpacity="0.3" />
      {/* Middle Ring */}
      <circle cx="50" cy="50" r="22" stroke="url(#svgBrandGrad)" strokeWidth="3" fill="none" />
      {/* Bullseye */}
      <circle cx="50" cy="50" r="12" fill="url(#svgBrandGrad)" />
      {/* Arrow */}
      <path d="M22 78L42 58" stroke="url(#svgBrandGrad)" strokeWidth="5" strokeLinecap="round" />
      <path d="M42 58L34 54M42 58L46 66" stroke="url(#svgBrandGrad)" strokeWidth="5" strokeLinecap="round" />
      <path d="M16 84L22 78" stroke="#D8B4FE" strokeWidth="4" />
      {/* Feathers */}
      <path d="M12 88L15 80M12 88L20 85" stroke="#D8B4FE" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function DesignSvg() {
  return (
    <svg viewBox="0 0 100 100" className="w-16 h-16 select-none pointer-events-none transition-transform duration-500 group-hover:scale-110 drop-shadow-[0_8px_16px_rgba(94,23,235,0.18)]">
      {/* Anchor Line */}
      <path d="M20 70C35 50 65 50 80 70" stroke="url(#svgBrandGrad)" strokeWidth="3" strokeDasharray="4 4" fill="none" />
      {/* Anchor Point Box */}
      <rect x="46" y="54" width="8" height="8" fill="white" stroke="url(#svgBrandGrad)" strokeWidth="2.5" />
      {/* Left Handle Dot */}
      <circle cx="20" cy="70" r="4" fill="url(#svgBrandGrad)" />
      {/* Right Handle Dot */}
      <circle cx="80" cy="70" r="4" fill="url(#svgBrandGrad)" />
      {/* Pen Nib */}
      <path d="M50 20L32 50L45 52L50 62L55 52L68 50L50 20Z" fill="url(#svgBrandGrad)" />
      <circle cx="50" cy="42" r="2.5" fill="white" />
      <path d="M50 44V54" stroke="white" strokeWidth="1.5" />
    </svg>
  );
}

function DevelopmentSvg() {
  return (
    <svg viewBox="0 0 100 100" className="w-16 h-16 select-none pointer-events-none transition-transform duration-500 group-hover:scale-110 drop-shadow-[0_8px_16px_rgba(94,23,235,0.18)]">
      {/* Screen Outer */}
      <rect x="20" y="24" width="60" height="40" rx="4" fill="#1E1B4B" stroke="url(#svgBrandGrad)" strokeWidth="4" />
      {/* Keyboard Base */}
      <path d="M12 64H88C88 64 86 76 80 76H20C14 76 12 64 12 64Z" fill="url(#svgBrandGrad)" />
      {/* Trackpad */}
      <rect x="42" y="68" width="16" height="5" rx="1.5" fill="#E9D5FF" />
      {/* Code display inside screen */}
      <text x="32" y="48" fill="#F3E8FF" fontSize="18" fontWeight="bold" fontFamily="monospace">&lt;/&gt;</text>
    </svg>
  );
}

function MarketingSvg() {
  return (
    <svg viewBox="0 0 100 100" className="w-16 h-16 select-none pointer-events-none transition-transform duration-500 group-hover:scale-110 drop-shadow-[0_8px_16px_rgba(94,23,235,0.18)]">
      {/* Chart Bars */}
      <rect x="20" y="58" width="10" height="16" rx="2" fill="url(#svgBrandGrad)" />
      <rect x="36" y="46" width="10" height="28" rx="2" fill="url(#svgBrandGrad)" />
      <rect x="52" y="32" width="10" height="42" rx="2" fill="url(#svgBrandGrad)" />
      <rect x="68" y="20" width="10" height="54" rx="2" fill="url(#svgBrandGrad)" />
      {/* Axis line */}
      <path d="M14 74H84" stroke="url(#svgBrandGrad)" strokeWidth="3" strokeLinecap="round" />
      {/* Rising Trend Arrow */}
      <path d="M16 62C30 50 50 30 78 24" stroke="#A855F7" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M78 24L68 22M78 24L74 34" stroke="#A855F7" strokeWidth="4" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function LaunchSvg() {
  return (
    <svg viewBox="0 0 100 100" className="w-16 h-16 select-none pointer-events-none transition-transform duration-500 group-hover:scale-110 drop-shadow-[0_8px_16px_rgba(94,23,235,0.18)]">
      {/* Fire trail */}
      <path d="M50 68C42 76 46 88 50 92C54 88 58 76 50 68Z" fill="#F59E0B" />
      <path d="M50 72C46 78 48 84 50 87C52 84 54 78 50 72Z" fill="#EF4444" />
      {/* Rocket Wings */}
      <path d="M32 58L22 66V50L32 44V58Z" fill="url(#svgBrandGrad)" />
      <path d="M68 58L78 66V50L68 44V58Z" fill="url(#svgBrandGrad)" />
      {/* Rocket Body */}
      <path d="M50 14C50 14 34 32 34 58H66C66 58 50 32 50 14Z" fill="url(#svgBrandGrad)" />
      {/* Window */}
      <circle cx="50" cy="38" r="6" fill="white" stroke="url(#svgBrandGrad)" strokeWidth="2" />
      <circle cx="50" cy="38" r="3" fill="#E9D5FF" />
    </svg>
  );
}

function SupportSvg() {
  return (
    <svg viewBox="0 0 100 100" className="w-16 h-16 select-none pointer-events-none transition-transform duration-500 group-hover:scale-110 drop-shadow-[0_8px_16px_rgba(94,23,235,0.18)]">
      {/* Headband */}
      <path d="M22 52C22 30 34 20 50 20C66 20 78 30 78 52" stroke="url(#svgBrandGrad)" strokeWidth="6" strokeLinecap="round" fill="none" />
      {/* Left Ear Pad */}
      <rect x="16" y="46" width="10" height="24" rx="5" fill="url(#svgBrandGrad)" />
      <rect x="22" y="50" width="4" height="16" rx="2" fill="#E9D5FF" />
      {/* Right Ear Pad */}
      <rect x="74" y="46" width="10" height="24" rx="5" fill="url(#svgBrandGrad)" />
      <rect x="74" y="50" width="4" height="16" rx="2" fill="#E9D5FF" />
      {/* Mic */}
      <path d="M22 66C22 76 34 80 40 80" stroke="url(#svgBrandGrad)" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <circle cx="42" cy="80" r="3.5" fill="url(#svgBrandGrad)" />
    </svg>
  );
}

// Process steps static data
const processSteps = [
  {
    n: "01",
    icon: Compass,
    title: "Discover",
    desc: "A deep audit of your business, your audience, and what \"growth\" actually needs to mean for you.",
    illustration: DiscoverSvg
  },
  {
    n: "02",
    icon: Layers,
    title: "Strategy",
    desc: "Positioning, messaging, and a plan mapped directly to the outcome you're paying for.",
    illustration: StrategySvg
  },
  {
    n: "03",
    icon: Palette,
    title: "Design",
    desc: "Interfaces built around how real users actually behave, not what looks good in a mockup.",
    illustration: DesignSvg
  },
  {
    n: "04",
    icon: Code2,
    title: "Development",
    desc: "Fast, accessible builds shipped in sprints, with no surprise scope creep.",
    illustration: DevelopmentSvg
  },
  {
    n: "05",
    icon: Megaphone,
    title: "Marketing",
    desc: "Paid, organic, and content campaigns launched together instead of in sequence.",
    illustration: MarketingSvg
  },
  {
    n: "06",
    icon: Rocket,
    title: "Launch",
    desc: "QA, migration, and a go-live day with nothing left to chance.",
    illustration: LaunchSvg
  },
  {
    n: "07",
    icon: Wrench,
    title: "Support",
    desc: "Ongoing optimisation once the data starts coming in — because that's when the real work starts.",
    illustration: SupportSvg
  }
] as const;

export default function ProcessSection() {
  return (
    <>
      {/* NEW UI: Desktop & Laptop (Hidden on mobile/tablet) */}
      <section className="relative bg-white py-16 sm:py-20 overflow-hidden hidden lg:block">

        {/* Decorative Left Wavy Path & Glowing Dot */}
        <div aria-hidden className="absolute left-[-2%] top-[15%] w-[25%] h-[35%] pointer-events-none hidden xl:block z-0 select-none">
          <svg viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <path d="M0,50 C80,30 120,150 200,100 C240,75 260,110 300,110" stroke="#E9D5FF" strokeWidth="2.5" strokeDasharray="6 6" />
            <circle cx="200" cy="100" r="6" fill="#5E17EB" />
            <circle cx="200" cy="100" r="14" stroke="#5E17EB" strokeWidth="2" strokeOpacity="0.3" className="animate-pulse" />
          </svg>
        </div>

        {/* Decorative Right Sleek Paper Airplane */}
        <div aria-hidden className="absolute right-[4%] top-[12%] w-[12%] h-[15%] pointer-events-none hidden xl:block z-0 select-none">
          <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-[0_12px_24px_rgba(94,23,235,0.25)] animate-float-vertical">
            <path d="M10 60 L110 10 L80 110 L60 80 Z" fill="#5E17EB" />
            <path d="M110 10 L60 80 L60 65 Z" fill="#7C3AED" />
            <path d="M110 10 L10 60 L60 65 Z" fill="#A78BFA" fillOpacity="0.6" />
            {/* Dashed trail */}
            <path d="M100 120 C105 100 110 60 110 10" stroke="#E9D5FF" strokeWidth="2" strokeDasharray="4 4" />
          </svg>
        </div>

        <div className="mx-auto max-w-7xl px-6 sm:px-8 relative z-10">

          {/* Section Header */}
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand-soft px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              How we work
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-ink sm:text-5.5xl leading-tight">
              How We Work — <span className="bg-gradient-to-r from-brand to-pink-500 bg-clip-text text-transparent">Our Process</span>
            </h2>
            <p className="mt-4 text-ink-soft text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
              Seven steps, refined across 120+ launches, with no step skipped to hit a deadline.
            </p>
          </div>

          {/* 7-Step Horizontal Row on Desktop */}
          <div className="mt-16 relative">

            {/* Main Horizontal Connector Line (Behind circular badges) */}
            <div aria-hidden className="absolute top-[28px] left-[7%] right-[7%] h-[2px] bg-brand/15 -z-10" />

            {/* Cards Grid */}
            <div className="grid grid-cols-7 gap-3">
              {processSteps.map((step, idx) => {
                const isLast = idx === processSteps.length - 1;

                return (
                  <motion.div
                    key={step.n}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.6, delay: idx * 0.1, ease: "easeOut" }}
                    className="group relative flex flex-col justify-between items-center bg-white border border-slate-100 rounded-3xl p-5 shadow-soft hover:shadow-lg hover:border-brand/20 hover:scale-[1.02] transition-all duration-300 h-full min-h-[350px] text-center"
                  >

                    {/* Top connector line */}
                    {!isLast && (
                      <div
                        aria-hidden
                        className="absolute top-[28px] right-[-14px] h-2.5 w-2.5 rounded-full border-2 border-brand/40 bg-white z-20 translate-x-1/2 -translate-y-1/2"
                      />
                    )}

                    {/* Header Badge */}
                    <div className="relative">
                      <div className="grid h-14 w-14 place-items-center rounded-full bg-brand text-white shadow-soft transition-transform duration-500 group-hover:rotate-[360deg]">
                        <step.icon className="h-6 w-6 stroke-[2]" />
                      </div>
                    </div>

                    {/* Content (Title & Description) */}
                    <div className="my-5 flex-1 flex flex-col justify-center">
                      <span className="font-display text-xs font-bold text-brand">{step.n}</span>
                      <h3 className="mt-1 font-display text-base font-bold text-ink leading-tight">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-[11px] leading-relaxed text-ink-soft">
                        {step.desc}
                      </p>
                    </div>

                    {/* Bottom Premium 3D-Like Illustration */}
                    <div className="h-20 flex items-center justify-center">
                      <step.illustration />
                    </div>

                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* OLD UI: Mobile & Tablet (Hidden on desktop/laptop) */}
      <section className="bg-white py-16 sm:py-20 lg:hidden">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <FadeIn>
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand-soft px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                How we work
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                How We Work — Our Process
              </h2>
              <p className="mt-4 text-ink-soft text-sm leading-relaxed">
                Seven steps, refined across 120+ launches, with no step skipped to hit a deadline.
              </p>
            </div>
          </FadeIn>

          <div className="relative mt-16">
            <div aria-hidden className="pointer-events-none absolute left-0 right-0 top-16 hidden h-px bg-gradient-to-r from-transparent via-brand/40 to-transparent md:block" />
            <FadeInStagger speed={0.12} className="grid gap-6 md:grid-cols-4">
              {processSteps.map((s) => (
                <FadeIn key={s.n} className="relative">
                  <div className="mx-auto grid h-14 w-14 place-items-center rounded-full border-2 border-brand/20 bg-white shadow-soft">
                    <s.icon className="h-5 w-5 text-brand" />
                  </div>
                  <div className="mt-4 text-center">
                    <p className="font-display text-xs font-bold text-brand">{s.n}</p>
                    <h3 className="mt-1 font-display text-base font-semibold text-ink">{s.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">{s.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </FadeInStagger>
          </div>
        </div>
      </section>
    </>
  );
}
