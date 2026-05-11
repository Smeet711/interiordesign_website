import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  { label: "Home", href: "#hero" },
  { label: "Reels", href: "#reels" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Before/After", href: "#before-after" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-3 left-1/2 -translate-x-1/2 z-50 w-[min(96%,1100px)]"
    >
      <div
        className={`glass rounded-full px-4 sm:px-6 py-3 flex items-center justify-between transition-all ${
          scrolled ? "shadow-card" : "shadow-soft"
        }`}
      >
        <a href="#hero" className="flex items-center gap-2">
          <span className="w-9 h-9 rounded-full gradient-instagram grid place-items-center text-primary-foreground font-bold text-sm">
            R
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">
            RAS<span className="text-primary">.</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-3 py-1.5 rounded-full text-sm text-muted-foreground hover:text-foreground hover:bg-secondary/70 transition"
            >
              {l.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 rounded-full gradient-warm text-primary-foreground px-4 py-2 text-sm font-medium shadow-soft hover:shadow-float transition-all hover:-translate-y-0.5"
        >
          Get Quote
        </a>

        <button
          onClick={() => setOpen((s) => !s)}
          className="md:hidden w-9 h-9 grid place-items-center rounded-full bg-secondary/70"
          aria-label="Menu"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden mt-2 glass rounded-3xl p-3 flex flex-col"
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="px-4 py-2.5 rounded-2xl text-sm hover:bg-secondary/70"
            >
              {l.label}
            </a>
          ))}
        </motion.div>
      )}
    </motion.nav>
  );
}
