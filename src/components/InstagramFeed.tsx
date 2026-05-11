import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import { projects } from "@/lib/portfolio-data";

export function InstagramFeed() {
  const feed = projects.slice(0, 6);
  return (
    <section className="py-20 px-4 sm:px-6 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 mb-3">
            <Instagram className="w-5 h-5 text-gradient-instagram" />
            <span className="font-semibold">@rasdesignstudio</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold mb-4">From the gram</h2>
        </motion.div>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 sm:gap-3">
          {feed.map((p, i) => (
            <motion.a
              key={p.id}
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.04 }}
              className="relative aspect-square overflow-hidden rounded-2xl group shadow-soft"
            >
              <img
                src={p.image}
                alt={p.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/60 via-orange-400/40 to-yellow-300/40 opacity-0 group-hover:opacity-100 transition-opacity grid place-items-center">
                <Instagram className="w-7 h-7 text-white" />
              </div>
            </motion.a>
          ))}
        </div>

        <div className="text-center mt-8">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full gradient-instagram text-white font-medium shadow-float hover:-translate-y-0.5 transition-all"
          >
            <Instagram className="w-4 h-4" /> Follow on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
