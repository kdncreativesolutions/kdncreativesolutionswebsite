import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Phone, MapPin, Clock, MessageCircle, ArrowUpRight, Check } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — KDN Creative Solutions" },
      { name: "description", content: "Book a free consultation with KDN Creative Solutions. Melbourne-based, serving clients worldwide." },
      { property: "og:title", content: "Contact — KDN Creative Solutions" },
      { property: "og:description", content: "Book a free consultation." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <div>
      <section className="mx-auto max-w-7xl px-6 pt-24 sm:px-8 sm:pt-32">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border bg-white px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" /> Let's talk
            </span>
            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl">
              Tell us about <span className="text-gradient-brand">your project</span>.
            </h1>
            <p className="mt-6 max-w-lg text-lg text-ink-soft">
              Fill in a few details and we'll be in touch within one business
              day — usually much sooner.
            </p>

            <ul className="mt-10 space-y-5">
              {[
                { icon: Mail, l: "Email", v: "hello@kdncreativesolutions.com" },
                { icon: Phone, l: "Phone", v: "+61 000 000 000" },
                { icon: MessageCircle, l: "WhatsApp", v: "Chat with us on WhatsApp" },
                { icon: MapPin, l: "Studio", v: "Melbourne, Australia" },
                { icon: Clock, l: "Hours", v: "Mon – Fri, 9:00 – 18:00 AEST" },
              ].map((i) => (
                <li key={i.l} className="flex items-start gap-4">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
                    <i.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-ink-soft">{i.l}</p>
                    <p className="font-medium">{i.v}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[2rem] border bg-white p-6 shadow-soft sm:p-10">
            {sent ? (
              <div className="flex min-h-96 flex-col items-center justify-center text-center">
                <div className="grid h-14 w-14 place-items-center rounded-full bg-gradient-brand text-white shadow-brand">
                  <Check className="h-6 w-6" />
                </div>
                <h2 className="mt-6 font-display text-2xl font-bold">Thanks — we got it.</h2>
                <p className="mt-2 max-w-sm text-ink-soft">
                  We'll reply within one business day. In the meantime, check
                  out our latest work.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="grid gap-4"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Name" name="name" placeholder="Your name" />
                  <Field label="Company" name="company" placeholder="Company / brand" />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Email" name="email" type="email" placeholder="you@company.com" required />
                  <Field label="Phone" name="phone" placeholder="Optional" />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-widest text-ink-soft">
                    Budget
                  </label>
                  <select
                    name="budget"
                    className="mt-2 w-full rounded-2xl border bg-white px-4 py-3 text-sm focus:border-brand focus:outline-none"
                  >
                    <option>Under $5k</option>
                    <option>$5k – $15k</option>
                    <option>$15k – $30k</option>
                    <option>$30k+</option>
                    <option>Not sure yet</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-widest text-ink-soft">
                    Tell us about your project
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    required
                    placeholder="Goals, timeline, links to inspiration…"
                    className="mt-2 w-full resize-none rounded-2xl border bg-white px-4 py-3 text-sm focus:border-brand focus:outline-none"
                  />
                </div>
                <button className="group mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 text-sm font-semibold text-white shadow-brand transition-transform hover:-translate-y-0.5 hover:bg-brand">
                  Send enquiry
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
                <p className="text-center text-xs text-ink-soft">
                  We reply within one business day. No spam, ever.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-7xl px-6 pb-24 sm:px-8">
        <div className="overflow-hidden rounded-[2rem] border shadow-soft">
          <iframe
            title="KDN Creative Solutions map"
            src="https://www.openstreetmap.org/export/embed.html?bbox=144.9,-37.9,145.05,-37.7&layer=mapnik"
            className="h-96 w-full"
            loading="lazy"
          />
        </div>
      </section>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="text-xs font-semibold uppercase tracking-widest text-ink-soft">
        {label}
      </label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="mt-2 w-full rounded-2xl border bg-white px-4 py-3 text-sm focus:border-brand focus:outline-none"
      />
    </div>
  );
}
