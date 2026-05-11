import { Instagram, MessageCircle, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="px-4 sm:px-6 pb-24 md:pb-10 pt-10 border-t border-border">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-6 items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-full gradient-instagram grid place-items-center text-primary-foreground font-bold text-xs">
            R
          </span>
          <span className="font-display font-semibold">RAS Design Studio</span>
        </div>

        <p className="text-sm text-muted-foreground text-center">
          © {new Date().getFullYear()} RAS Design Studio. Crafted with love.
        </p>

        <div className="flex items-center gap-2">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="w-9 h-9 rounded-full bg-secondary grid place-items-center hover:bg-accent"
            aria-label="Instagram"
          >
            <Instagram className="w-4 h-4" />
          </a>
          <a
            href="https://wa.me/910000000000"
            className="w-9 h-9 rounded-full bg-secondary grid place-items-center hover:bg-accent"
            aria-label="WhatsApp"
          >
            <MessageCircle className="w-4 h-4" />
          </a>
          <a
            href="mailto:hello@ras.studio"
            className="w-9 h-9 rounded-full bg-secondary grid place-items-center hover:bg-accent"
            aria-label="Email"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
