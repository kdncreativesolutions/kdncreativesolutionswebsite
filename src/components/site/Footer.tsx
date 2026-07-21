import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Instagram, Linkedin, Facebook, Send } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[900px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
        style={{ background: "var(--gradient-brand)" }}
      />
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-24 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-brand font-display font-bold shadow-brand">
                K
              </span>
              <span className="font-display text-lg font-bold">
                KDN Creative Solutions
              </span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              A boutique digital studio building premium websites, brands, and
              performance marketing for ambitious businesses in Australia and
              worldwide.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-6 flex items-center gap-2 rounded-full border border-white/10 bg-white/5 p-1.5 pl-4 backdrop-blur-md"
            >
              <input
                type="email"
                required
                placeholder="you@company.com"
                className="min-w-0 flex-1 bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
              />
              <button className="inline-flex items-center gap-1 rounded-full bg-white px-3.5 py-2 text-sm font-medium text-ink transition-transform hover:scale-[1.02]">
                <Send className="h-3.5 w-3.5" /> Subscribe
              </button>
            </form>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/50">
              Studio
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li><Link to="/about" className="text-white/80 hover:text-white">About</Link></li>
              <li><Link to="/services" className="text-white/80 hover:text-white">Services</Link></li>
              <li><Link to="/portfolio" className="text-white/80 hover:text-white">Portfolio</Link></li>
              <li><Link to="/case-studies" className="text-white/80 hover:text-white">Case Studies</Link></li>
              <li><Link to="/pricing" className="text-white/80 hover:text-white">Pricing</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/50">
              Services
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="text-white/80">Web Design & Development</li>
              <li className="text-white/80">Brand Identity</li>
              <li className="text-white/80">SEO & Google Ads</li>
              <li className="text-white/80">Meta Ads & Social</li>
              <li className="text-white/80">Content & Strategy</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/50">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href="mailto:hello@kdncreativesolutions.com" className="text-white/80 hover:text-white">
                  hello@kdncreativesolutions.com
                </a>
              </li>
              <li>
                <a href="https://wa.me/61000000000" className="text-white/80 hover:text-white">
                  WhatsApp — Chat with us
                </a>
              </li>
              <li className="text-white/60">Melbourne, Australia · Serving worldwide</li>
              <li className="text-white/60">Mon – Fri · 9:00 – 18:00 AEST</li>
            </ul>
            <div className="mt-5 flex items-center gap-2">
              {[Instagram, Linkedin, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="social"
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 transition-colors hover:bg-white hover:text-ink"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} KDN Creative Solutions. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#top" className="inline-flex items-center gap-1 hover:text-white">
              Back to top <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
