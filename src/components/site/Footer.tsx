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
        <div className="grid gap-8 sm:gap-10 lg:grid-cols-[1.5fr_0.8fr_1.4fr_1.3fr] lg:gap-12 items-start">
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
              <li><Link to="/blog" className="text-white/80 hover:text-white">Blog</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/50">
              Services
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li><Link to="/services" className="text-white/80 hover:text-white">Website Design & Development</Link></li>
              <li><Link to="/services" className="text-white/80 hover:text-white">Brand Strategy & Identity</Link></li>
              <li><Link to="/services" className="text-white/80 hover:text-white">SEO</Link></li>
              <li><Link to="/services" className="text-white/80 hover:text-white">Meta Ads</Link></li>
              <li><Link to="/services" className="text-white/80 hover:text-white">Google Ads</Link></li>
              <li><Link to="/services" className="text-white/80 hover:text-white">Content & Social Media</Link></li>
            </ul>
          </div>

          <div className="lg:justify-self-end">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/50">
              Contact
            </h4>
            <ul className="mt-4 space-y-4 text-sm">
              {/* Email */}
              <li>
                <a href="mailto:kdncreativesolutions@gmail.com" className="inline-flex items-center gap-2 text-white/80 hover:text-white font-medium">
                  <Mail className="h-4 w-4 text-brand" />
                  kdncreativesolutions@gmail.com
                </a>
              </li>

              {/* India Contact & Location */}
              <li className="pt-2 space-y-2">
                <div className="flex items-center gap-2.5 mb-3">
                  <img src="https://flagcdn.com/w40/in.png" alt="India" className="h-4 w-6 object-cover rounded-[2px]" />
                  {/* <span className="h-4 w-[1px] bg-white/20" /> */}
                  <a href="tel:+919427180139" className="font-semibold text-white hover:text-brand transition-colors">
                    +91 9427180139
                  </a>
                </div>
                <a
                  href="https://maps.google.com/?q=Shayona+city,+R+C+Technical+Road,+Ghatlodia,+Ahmedabad,+380061"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 text-xs leading-relaxed text-white/70 hover:text-white"
                >
                  <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-white/50" />
                  <span>Shayona city, R C Technical Road, Ghatlodia, Ahmedabad, 380061</span>
                </a>
              </li>

              {/* Australia Contact & Location */}
              <li className="pt-2 space-y-2">
                <div className="flex items-center gap-2.5 mb-3">
                  <img src="https://flagcdn.com/w40/au.png" alt="Australia" className="h-4 w-6 object-cover rounded-[2px]" />
                  <span className="h-4 w-[1px] bg-white/20" />
                  <a
                    href="https://wa.me/61423180092"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#25D366] transition-colors"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 448 512"
                      fill="currentColor"
                      className="h-5 w-5 text-[#25D366]"
                    >
                      <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
                    </svg>
                    +61 423 180 092
                  </a>
                </div>
                <a
                  href="https://maps.google.com/?q=85+burrumarra+Avenue+ngunnawal+ACT+2913"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 text-xs leading-relaxed text-white/70 hover:text-white"
                >
                  <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-white/50" />
                  <span>85 burrumarra Avenue ngunnawal ACT 2913</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2 text-white/60 mt-1">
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
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link>
            <a href="#top" className="inline-flex items-center gap-1 hover:text-white">
              Back to top <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
