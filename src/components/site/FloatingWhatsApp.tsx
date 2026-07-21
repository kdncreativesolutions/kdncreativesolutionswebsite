import { MessageCircle } from "lucide-react";

export function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/61000000000"
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-3 text-white shadow-brand transition-transform hover:scale-[1.03]"
    >
      <span
        aria-hidden
        className="absolute -inset-1 -z-10 rounded-full opacity-70 blur-lg"
        style={{ background: "var(--gradient-brand)" }}
      />
      <MessageCircle className="h-5 w-5" />
      <span className="hidden text-sm font-medium sm:inline">Chat with us</span>
    </a>
  );
}
