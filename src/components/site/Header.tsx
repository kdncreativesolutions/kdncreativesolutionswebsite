import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import logoBlack from "../../assets/logo-black.png";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Our Work" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 w-full ${scrolled
          ? "bg-white/85 border-b border-black/5 shadow-soft backdrop-blur-xl py-3.5"
          : "bg-transparent py-5"
        }`}
    >
      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 sm:px-8 transition-all duration-300">
        {/* Left Side: Logo */}
        <div className="flex flex-1 justify-start">
          <Link to="/" className="flex min-w-0 items-center">
            <img src={logoBlack} alt="KDN Creative Solutions" className="h-10 w-auto max-w-[180px] object-contain" />
          </Link>
        </div>

        {/* Middle: Navigation Links */}
        <ul className="hidden items-center justify-center gap-1 lg:flex">
          {NAV.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-ink-soft transition-colors hover:text-brand data-[status=active]:bg-brand-soft data-[status=active]:text-brand"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right Side: Action Button & Mobile Toggle */}
        <div className="flex flex-1 justify-end items-center gap-2">
          <Link
            to="/contact"
            className="group hidden items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm font-medium text-white transition-all hover:bg-brand sm:inline-flex"
          >
            Book a call
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
          <button
            type="button"
            aria-label="Toggle menu"
            className="grid h-9 w-9 place-items-center rounded-full border bg-white lg:hidden cursor-pointer"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="absolute inset-x-0 top-full border-b bg-white/95 backdrop-blur-xl p-6 shadow-soft lg:hidden">
          <ul className="grid gap-1">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-2.5 text-sm font-medium text-ink hover:bg-brand-soft"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="mt-2">
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="block rounded-xl bg-ink px-3 py-3 text-center text-sm font-semibold text-white"
              >
                Book a free call
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
