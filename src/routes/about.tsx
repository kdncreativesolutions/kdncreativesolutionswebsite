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
import neerImage from "@/assets/Neer.jpeg";
import krushilImage from "@/assets/Krushil.jpeg";
import dhruvImage from "@/assets/Dhruv.png";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About KDN Creative Solutions | Digital Growth Agency" },
      {
        name: "description",
        content: "KDN Creative Solutions is a full-service digital growth agency — websites, branding, SEO, and paid ads under one accountable team, built for ambitious businesses."
      },
      {
        name: "keywords",
        content: "about KDN Creative Solutions, digital marketing agency team, full-service digital growth agency"
      },
      { property: "og:title", content: "About KDN Creative Solutions | Digital Growth Agency" },
      {
        property: "og:description",
        content: "KDN Creative Solutions is a full-service digital growth agency — websites, branding, SEO, and paid ads under one accountable team, built for ambitious businesses."
      },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

const features = [
  { k: "One Team", v: "One team across strategy, design, development, and paid media — no hand-offs between agencies, and no lost context between them." },
  { k: "Client-Ready", v: "Client-ready deliverables — polished strategy documents built to be acted on, not rough notes left for someone else to interpret." },
  { k: "Budget-Realistic", v: "Budget-realistic campaigns — every account is checked for currency, locale, and spend fit for its actual market before a dollar is spent." },
  { k: "Long-Term Partnership", v: "Long-term partnership — most clients stay on for ongoing optimisation, because a launch is a starting line, not a finish line." },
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
      <section className="mx-auto max-w-7xl px-6 pt-10 pb-16 sm:px-8 sm:pt-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8 items-center">
          {/* Left Column: Text & Hero Features */}
          <FadeIn className="lg:col-span-7 space-y-6" yOffset={40} duration={0.8}>
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft border border-brand/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-brand mb-2">
                <span className="h-1.5 w-1.5 rounded-full bg-brand animate-ping" /> About KDN
              </span>
              <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7.5xl text-ink">
                A Full-Stack Team, <br />
                Built for <br />
                <span className="relative inline-block text-brand">
                  Ambitious Businesses
                  <span className="absolute left-0 bottom-2 h-2.5 w-full bg-brand/10 -z-10 rounded-full" />
                </span>
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-ink-soft mt-6">
                KDN Creative Solutions exists for one reason: too many businesses are paying for marketing that was never built to compound. A website from one vendor, ads from another, content from a third - none of them talking to each other, none of them accountable for the number that actually matters. KDN was built to close that gap: one team across strategy, design, development, and performance marketing, moving from a single plan instead of three disconnected briefs.
              </p>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-soft mb-6">
                Delivering end-to-end campaign management, strategy, and creative for clients built across Melbourne, Canberra, and Sydney, and India — and structured to run projects for flooring showrooms, driving schools, restaurants, wellness platforms, and retail brands at the same time, without any of them losing the attention their business deserves.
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
      <section className="bg-surface-muted py-16 border-t border-b border-slate-100">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 sm:px-8 lg:grid-cols-2 items-start">
          <FadeIn className="space-y-6">
            <div>
              <h2 className="font-display text-4xl font-bold tracking-tight text-ink">How KDN Works</h2>
              <div className="space-y-6 text-base leading-relaxed text-ink-soft mt-6">
                <p>
                  Every engagement runs on the same seven-step system — Discover, Strategy, Design, Development, Marketing, Launch, Support — refined across 25+ launches. The system exists so nothing depends on memory, and every client gets the same rigor whether it's their first project or their fifth.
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
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{f.v}</p>
                  </div>
                </FadeIn>
              ))}
            </FadeInStagger>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <FadeIn>
            <div className="mx-auto max-w-2xl text-center">
              <SectionLabel>Our Leadership</SectionLabel>
              <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
                Meet Our Leadership
              </h2>
              <p className="mt-4 text-ink-soft text-sm sm:text-base leading-relaxed">
                The experts leading KDN's vision and helping your business grow.
              </p>
            </div>
          </FadeIn>
          
          <FadeInStagger className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                name: "Krushil Patel",
                role: "Founder",
                bio: "Krushil Patel is the Founder of KDN Creative Solutions. With a vision to empower businesses through innovation and creativity, he established the company to deliver high-quality digital solutions. His leadership is focused on building lasting client relationships, driving innovation, and helping businesses achieve sustainable growth in the digital landscape.",
                image: krushilImage
              },
              {
                name: "Neer Patel",
                role: "Chief Executive Officer (CEO) & Marketing Expert",
                bio: "Neer Patel is the Chief Executive Officer (CEO) of KDN Creative Solutions, leading the company's vision, innovation, and growth. With expertise in digital marketing, performance advertising, website development, SEO, and brand strategy, he helps businesses build a strong digital presence and achieve measurable results through data-driven solutions.",
                image: neerImage
              },
              {
                name: "Dhruv Patel",
                role: "Co-Founder & Creative Director",
                bio: "Dhruv Patel is the Co-Founder and Creative Director of KDN Creative Solutions, leading creative strategy and digital execution. With expertise in graphic design, video production, website design, and branding, he transforms ideas into engaging digital experiences. He also contributes to business development, client relationships, sales strategy, and Meta Ads management, helping businesses strengthen their brand presence, connect with their audiences, and achieve meaningful growth.",
                image: dhruvImage
              },
            ].map((member) => (
              <FadeIn key={member.name}>
                <div className="group flex flex-col overflow-hidden rounded-[2rem] border bg-white shadow-soft transition-all duration-300 hover:shadow-lg hover:border-brand/20 h-full">
                  <div className="relative aspect-[6/5] overflow-hidden bg-slate-50">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-102"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/20 to-transparent" />
                  </div>
                  <div className="p-6 sm:p-8 flex-1 flex flex-col">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-ink leading-tight">
                        {member.name}
                      </h3>
                      <p className="mt-1.5 text-sm font-semibold text-brand">
                        {member.role}
                      </p>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-ink-soft flex-1">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </FadeInStagger>
        </div>
      </section>

      {/* Let's Talk CTA Section */}
      <section className="px-6 pb-16 sm:px-8 pt-12">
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


