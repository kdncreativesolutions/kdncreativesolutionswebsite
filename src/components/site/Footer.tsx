import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Instagram, Linkedin, Facebook, Send, Mail, MapPin, Clock } from "lucide-react";
import logoWhite from "../../assets/logo-white.png";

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
            <div className="flex items-center">
              <img src={logoWhite} alt="KDN Creative Solutions" className="h-12 w-auto max-w-[200px] object-contain" />
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              A boutique digital studio building premium websites, brands, and
              performance marketing for ambitious businesses in Australia and
              worldwide.
            </p>
            {/* <form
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
            </form> */}
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/50">
              Studio
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li><Link to="/about" className="text-white/80 hover:text-white">About</Link></li>
              <li><Link to="/services" className="text-white/80 hover:text-white">Services</Link></li>
              <li><Link to="/portfolio" className="text-white/80 hover:text-white">Our Work</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/50">
              Services
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li><Link to="/services" className="text-white/80 hover:text-white">Web Design & Development</Link></li>
              <li><Link to="/services" className="text-white/80 hover:text-white">Brand Identity</Link></li>
              <li><Link to="/services" className="text-white/80 hover:text-white">SEO & Google Ads</Link></li>
              <li><Link to="/services" className="text-white/80 hover:text-white">Meta Ads & Social Media</Link></li>
              <li><Link to="/services" className="text-white/80 hover:text-white">Content & Strategy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/50">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href="mailto:kdncreativesolutions@gmail.com" className="inline-flex items-center gap-2 text-white/80 hover:text-white">
                  <Mail className="h-4 w-4 text-white/60" />
                  kdncreativesolutions@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+61423180092" className="inline-flex items-center gap-2 text-white/80 hover:text-white">
                  <img src="https://flagcdn.com/w40/au.png" alt="AU" width="24" height="18" />
                  +61 423 180 092
                </a>
              </li>
              <li>
                <a href="tel:+919427180139" className="inline-flex items-center gap-2 text-white/80 hover:text-white">
                  <img src="https://flagcdn.com/w40/in.png" alt="IN" width="24" height="18" />
                  +91 94271 80139
                </a>
              </li>
              <li>
                <a
                  href="https://maps.google.com/?q=85+burrumarra+Avenue+ngunnawal+ACT+2913"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2 text-white/80 hover:text-white"
                >
                  <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-white/60" />
                  <span>85 burrumarra Avenue ngunnawal ACT 2913</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2 text-white/60">
                <Clock className="h-4 w-4 text-white/40" />
                <span>Mon – Fri · 9:00 – 18:00 AEST</span>
              </li>
            </ul>
            <div className="mt-5 flex items-center gap-2">
              <a
                href="https://www.instagram.com/kdn_creative_solutions"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 transition-colors hover:bg-white hover:text-ink"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com/company/kdn-creative-solutions"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 transition-colors hover:bg-white hover:text-ink"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://www.facebook.com/share/1QAcB24iWV/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 transition-colors hover:bg-white hover:text-ink"
              >
                <Facebook className="h-4 w-4" />
              </a>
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
