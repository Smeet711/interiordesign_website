import { motion } from "framer-motion";
import { MapPin, ExternalLink } from "lucide-react";

export function LocationSection() {
  return (
    <section className="py-20 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card rounded-3xl shadow-card overflow-hidden grid md:grid-cols-2"
        >
          <div className="relative h-64 md:h-auto bg-secondary">
            <iframe
              title="Studio location"
              src="https://www.openstreetmap.org/export/embed.html?bbox=72.8%2C19.0%2C72.9%2C19.1&amp;layer=mapnik"
              className="absolute inset-0 w-full h-full grayscale-[20%]"
              loading="lazy"
            />
          </div>
          <div className="p-8 sm:p-10 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 text-primary font-semibold text-xs uppercase tracking-[0.2em] mb-3">
              <MapPin className="w-4 h-4" /> Visit our studio
            </div>
            <h3 className="font-display text-3xl font-bold mb-2">RAS Design Studio</h3>
            <p className="text-muted-foreground mb-6">
              Bandra West, Mumbai, India
              <br />
              Open Mon — Sat · 10am to 7pm
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Bandra+West+Mumbai"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 self-start rounded-full gradient-warm text-primary-foreground px-5 py-2.5 text-sm font-medium shadow-soft hover:shadow-float transition-all"
            >
              Open in Google Maps <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
