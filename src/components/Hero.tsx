import { motion } from "framer-motion";
import { Grid3x3, MessageCircle, BadgeCheck, Sparkles } from "lucide-react";
import profile from "@/assets/profile.jpg";

const stats = [
  { value: "250+", label: "Projects" },
  { value: "180+", label: "Clients" },
  { value: "8 yrs", label: "Experience" },
];

export function Hero() {
  return (
    <section
      id="hero"
      className="relative pt-32 pb-20 px-4 sm:px-6 overflow-hidden gradient-hero"
    >
      {/* Floating decorative blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-primary/10 blur-3xl animate-float" />
        <div
          className="absolute top-40 -right-24 w-80 h-80 rounded-full bg-accent/40 blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="relative max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row items-center gap-8 md:gap-14"
        >
          {/* Profile image with Instagram-style ring */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="relative shrink-0 animate-float"
          >
            <div className="p-1.5 rounded-full gradient-instagram shadow-glow">
              <div className="p-1 rounded-full bg-background">
                <img
                  src={profile}
                  alt="RAS Design Studio founder"
                  width={160}
                  height={160}
                  className="w-32 h-32 sm:w-40 sm:h-40 rounded-full object-cover"
                />
              </div>
            </div>
            <div className="absolute -bottom-1 -right-1 bg-card rounded-full p-1.5 shadow-card">
              <BadgeCheck className="w-5 h-5 text-primary" fill="currentColor" stroke="white" />
            </div>
          </motion.div>

          {/* Profile info */}
          <div className="flex-1 text-center md:text-left">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-card/60 backdrop-blur text-xs font-medium text-primary mb-3 border border-border"
            >
              <Sparkles className="w-3 h-3" /> Available for new projects
            </motion.div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.05] mb-3">
              RAS Design <span className="text-gradient-warm">Studio</span>
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground mb-6 max-w-md mx-auto md:mx-0">
              Creating aesthetic living spaces — interior design that feels like
              your favourite scroll.
            </p>

            {/* Stats - Instagram style */}
            <div className="flex justify-center md:justify-start gap-6 sm:gap-10 mb-7">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="text-center md:text-left"
                >
                  <div className="text-xl sm:text-2xl font-bold font-display">
                    {s.value}
                  </div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">
                    {s.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                href="#portfolio"
                className="inline-flex items-center justify-center gap-2 rounded-full gradient-warm text-primary-foreground px-6 py-3 font-medium shadow-float"
              >
                <Grid3x3 className="w-4 h-4" /> View Portfolio
              </motion.a>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                href="https://wa.me/910000000000"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-card border border-border px-6 py-3 font-medium hover:bg-secondary transition-all"
              >
                <MessageCircle className="w-4 h-4 text-[color:var(--whatsapp)]" />
                Chat on WhatsApp
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
