import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Phone, MapPin, Clock, MessageCircle, ArrowUpRight, Check, ChevronDown } from "lucide-react";
import emailjs from "@emailjs/browser";
import { FadeIn } from "@/components/ui/fade-in";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact KDN Creative Solutions | Free Digital Marketing Consultation" },
      { name: "description", content: "Book a free consultation with KDN Creative Solutions. Web design, SEO, Meta Ads & Google Ads for businesses across Australia and India." },
      { name: "keywords", content: "contact digital marketing agency, book free consultation, KDN Creative Solutions contact" },
      { property: "og:title", content: "Contact KDN Creative Solutions | Free Digital Marketing Consultation" },
      { property: "og:description", content: "Book a free consultation with KDN Creative Solutions. Web design, SEO, Meta Ads & Google Ads for businesses across Australia and India." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

const serviceOptions = [
  "Website Development",
  "UI/UX Design",
  "SEO",
  "Meta Ads",
  "Google Ads",
  "Social Media Management",
  "Brand Identity",
  "Content Creation",
  "Full Digital Marketing Package",
  "Not sure yet"
];

const budgetOptions = [
  "Under $500",
  "$500-$1000",
  "$1000-$1500",
  "Above $1500",
  "Not sure let's discuss"
];

function Contact() {
  const [sent, setSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "",
    budget: "Under $500",
    message: ""
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    } else if (form.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    if (!form.company.trim()) {
      newErrors.company = "Company/brand is required";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(form.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required";
    }

    if (!form.service) {
      newErrors.service = "Please select a service";
    }

    if (!form.message.trim()) {
      newErrors.message = "Message is required";
    } else if (form.message.trim().length < 10) {
      newErrors.message = "Please tell us a bit more (minimum 10 characters)";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSelectChange = (field: "service" | "budget", val: string) => {
    setForm((prev) => ({ ...prev, [field]: val }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (validate()) {
      setIsSubmitting(true);
      setSubmitError(null);

      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        console.error("EmailJS credentials are missing in env");
        setSubmitError("Email configuration is missing. Please contact hello@kdncreativesolutions.com directly.");
        setIsSubmitting(false);
        return;
      }

      try {
        const result = await emailjs.send(
          serviceId,
          templateId,
          {
            name: form.name,
            company: form.company,
            email: form.email,
            phone: form.phone,
            service: form.service,
            budget: form.budget,
            message: form.message,
          },
          publicKey
        );

        if (result.status === 200) {
          setSent(true);
        } else {
          throw new Error("Failure code from email service");
        }
      } catch (err: any) {
        console.error("Failed to send email via EmailJS:", err);
        setSubmitError(
          err?.text || "Failed to send inquiry. Please check your network connection and try again."
        );
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <div>
      <section className="mx-auto max-w-7xl px-6 py-10 sm:px-8 sm:py-10">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_1fr]">
          <FadeIn yOffset={40} duration={0.8}>
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border bg-white px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" /> Let's talk
              </span>
              <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl">
                Tell Us About <span className="text-gradient-brand">Your Project</span>
              </h1>
              <p className="mt-6 max-w-lg text-lg text-ink-soft">
                Fill in a few details and we'll be in touch within one business
                day — usually much sooner.
              </p>

              <ul className="mt-10 space-y-5">
                {[
                  { icon: Mail, l: "Email", v: "kdncreativesolutions@gmail.com", href: "mailto:kdncreativesolutions@gmail.com" },
                  { icon: Phone, l: "Phone (AU)", v: "+61 423 180 092", href: "tel:+61423180092" },
                  { icon: Phone, l: "Phone (IN)", v: "+91 94271 80139", href: "tel:+919427180139" },
                  { icon: MessageCircle, l: "WhatsApp", v: "Chat with us on WhatsApp", href: "https://wa.me/61423180092" },
                  { icon: MapPin, l: "Studio", v: "85 burrumarra Avenue ngunnawal ACT 2913", href: "https://maps.google.com/?q=85+burrumarra+Avenue+ngunnawal+ACT+2913" },
                  { icon: Clock, l: "Hours", v: "Mon – Fri, 9:00 – 18:00 AEST" },
                ].map((i) => (
                  <li key={i.l} className="flex items-start gap-4">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
                      <i.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-ink-soft">{i.l}</p>
                      {i.href ? (
                        <a
                          href={i.href}
                          target={i.href.startsWith("http") ? "_blank" : undefined}
                          rel={i.href.startsWith("http") ? "noreferrer" : undefined}
                          className="font-medium hover:text-brand transition-colors"
                        >
                          {i.v}
                        </a>
                      ) : (
                        <p className="font-medium">{i.v}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          <FadeIn yOffset={40} delay={0.2} duration={0.8}>
            <div className="rounded-[2rem] border bg-white p-6 shadow-soft sm:p-10">
              {sent ? (
                <div className="flex min-h-96 flex-col items-center justify-center text-center animate-fade-in">
                  <div className="grid h-14 w-14 place-items-center rounded-full bg-gradient-brand text-white shadow-brand animate-scale-up">
                    <Check className="h-6 w-6" />
                  </div>
                  <h2 className="mt-6 font-display text-2xl font-bold text-ink">Thanks — we got it.</h2>
                  <p className="mt-2 max-w-sm text-ink-soft">
                    We'll reply within one business day. In the meantime, check
                    out our latest work.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="grid gap-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      label="Name"
                      name="name"
                      placeholder="Your name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      error={errors.name}
                      disabled={isSubmitting}
                    />
                    <Field
                      label="Company"
                      name="company"
                      placeholder="Company / brand"
                      required
                      value={form.company}
                      onChange={handleChange}
                      error={errors.company}
                      disabled={isSubmitting}
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      label="Email"
                      name="email"
                      type="email"
                      placeholder="you@company.com"
                      required
                      value={form.email}
                      onChange={handleChange}
                      error={errors.email}
                      disabled={isSubmitting}
                    />
                    <Field
                      label="Phone"
                      name="phone"
                      placeholder="Your phone number"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      error={errors.phone}
                      disabled={isSubmitting}
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <CustomSelect
                      label="Service"
                      value={form.service}
                      placeholder="Select your services"
                      options={serviceOptions}
                      onChange={(val) => handleSelectChange("service", val)}
                      required
                      error={errors.service}
                      disabled={isSubmitting}
                    />
                    <CustomSelect
                      label="Budget"
                      value={form.budget}
                      options={budgetOptions}
                      onChange={(val) => handleSelectChange("budget", val)}
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-widest text-ink-soft flex items-center gap-1">
                      Tell us about your project <span className="text-red-500 font-bold">*</span>
                    </label>
                    <textarea
                      name="message"
                      rows={5}
                      value={form.message}
                      disabled={isSubmitting}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) {
                          setErrors((prev) => ({ ...prev, message: "" }));
                        }
                      }}
                      placeholder="Goals, timeline, links to inspiration…"
                      className={`mt-2 w-full resize-none rounded-2xl border bg-white px-4 py-3 text-sm focus:outline-none transition-colors ${errors.message
                        ? "border-red-500 focus:border-red-500 bg-red-50/20"
                        : "border-slate-200 focus:border-brand"
                        } ${isSubmitting ? "opacity-60 cursor-not-allowed bg-slate-50" : ""}`}
                    />
                    {errors.message && <span className="mt-1 block text-xs font-medium text-red-500">{errors.message}</span>}
                  </div>
                  <button
                    disabled={isSubmitting}
                    className={`group mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 text-sm font-semibold text-white shadow-brand transition-transform hover:-translate-y-0.5 hover:bg-brand cursor-pointer ${isSubmitting ? "opacity-75 cursor-not-allowed" : ""
                      }`}
                  >
                    {isSubmitting ? "Sending enquiry..." : "Send enquiry"}
                    {!isSubmitting && (
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    )}
                  </button>
                  {submitError && (
                    <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-800 animate-fade-in">
                      {submitError}
                    </div>
                  )}
                  <p className="text-center text-xs text-ink-soft">
                    We reply within one business day. No spam, ever.
                  </p>
                </form>
              )}
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}

function CustomSelect({
  label,
  value,
  options,
  onChange,
  required,
  disabled,
  placeholder,
  error,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (val: string) => void;
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
  error?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <label className="text-xs font-semibold uppercase tracking-widest text-ink-soft flex items-center gap-1">
        {label} {required && <span className="text-red-500 font-bold">*</span>}
      </label>

      {/* Selector Box */}
      <button
        type="button"
        disabled={disabled}
        onClick={() => !disabled && setIsOpen(!isOpen)}
        className={`mt-2 w-full flex items-center justify-between rounded-2xl border bg-white px-4 py-3 text-sm font-medium focus:border-brand focus:outline-none cursor-pointer transition-colors ${
          error
            ? "border-red-500 focus:border-red-500 bg-red-50/20"
            : "border-slate-200"
        } ${disabled
            ? "opacity-60 cursor-not-allowed bg-slate-50 hover:border-slate-200"
            : "hover:border-brand/40"
          }`}
      >
        <span className={value ? "text-ink" : "text-ink-soft font-normal"}>
          {value || placeholder || "Select..."}
        </span>
        <ChevronDown className={`h-4 w-4 text-ink-soft transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {/* Dropdown Options */}
      {isOpen && !disabled && (
        <>
          {/* Backdrop to close list when clicked outside */}
          <div className="fixed inset-0 z-30" onClick={() => setIsOpen(false)} />

          <ul className="absolute left-0 right-0 mt-2 max-h-60 overflow-y-auto rounded-2xl border border-slate-100 bg-white p-2 shadow-xl z-40 animate-fade-in focus:outline-none">
            {options.map((opt) => (
              <li key={opt}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt);
                    setIsOpen(false);
                  }}
                  className={`w-full text-left rounded-xl px-3 py-2 text-sm transition-colors cursor-pointer ${value === opt
                    ? "bg-brand text-white font-semibold"
                    : "text-ink hover:bg-slate-50"
                    }`}
                >
                  {opt}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
      {error && <span className="mt-1 block text-xs font-medium text-red-500">{error}</span>}
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
  value,
  onChange,
  error,
  disabled,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  disabled?: boolean;
}) {
  return (
    <div>
      <label className="text-xs font-semibold uppercase tracking-widest text-ink-soft flex items-center gap-1">
        {label} {required && <span className="text-red-500 font-bold">*</span>}
      </label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={`mt-2 w-full rounded-2xl border bg-white px-4 py-3 text-sm focus:outline-none transition-colors ${error
          ? "border-red-500 focus:border-red-500 bg-red-50/20"
          : "border-slate-200 focus:border-brand"
          } ${disabled ? "opacity-60 cursor-not-allowed bg-slate-50" : ""}`}
      />
      {error && <span className="mt-1 block text-xs font-medium text-red-500">{error}</span>}
    </div>
  );
}

