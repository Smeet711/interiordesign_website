import { motion, AnimatePresence } from "framer-motion";
import { Heart, MessageCircle, Send, X, Bookmark, ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";
import { categories, projects, type Category, type Project } from "@/lib/portfolio-data";

export function Portfolio() {
  const [active, setActive] = useState<Category>("All");
  const [open, setOpen] = useState<Project | null>(null);

  const filtered = useMemo(
    () => (active === "All" ? projects : projects.filter((p) => p.category === active)),
    [active],
  );

  const openIndex = open ? filtered.findIndex((p) => p.id === open.id) : -1;
  const next = () => openIndex >= 0 && setOpen(filtered[(openIndex + 1) % filtered.length]);
  const prev = () =>
    openIndex >= 0 &&
    setOpen(filtered[(openIndex - 1 + filtered.length) % filtered.length]);

  return (
    <section id="portfolio" className="py-20 px-4 sm:px-6 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold mb-2">
            Portfolio
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold mb-4">
            Spaces we <span className="text-gradient-warm">love</span>
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            A curated grid of homes, kitchens and personal corners — each one
            crafted with intention.
          </p>
        </motion.div>

        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                active === c
                  ? "gradient-warm text-primary-foreground shadow-float"
                  : "bg-card border border-border text-foreground hover:bg-secondary"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Masonry grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 [column-fill:_balance]">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.div
                layout
                key={p.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: (i % 8) * 0.04 }}
                className="mb-4 break-inside-avoid"
              >
                <button
                  onClick={() => setOpen(p)}
                  className="group relative w-full overflow-hidden rounded-3xl shadow-soft hover:shadow-float transition-all duration-500 hover:-translate-y-1 block"
                >
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                      p.tall ? "aspect-[3/4]" : "aspect-square"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-left translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <p className="text-white font-semibold text-sm">{p.title}</p>
                    <div className="flex items-center gap-3 text-white/90 text-xs mt-1">
                      <span className="flex items-center gap-1">
                        <Heart className="w-3 h-3" fill="currentColor" /> {p.likes}
                      </span>
                      <span>· {p.category}</span>
                    </div>
                  </div>
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Project modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-md grid place-items-center p-3 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl bg-card rounded-3xl overflow-hidden shadow-float grid md:grid-cols-[1.3fr_1fr] max-h-[90vh]"
            >
              <div className="relative bg-black">
                <img
                  src={open.image}
                  alt={open.title}
                  className="w-full h-64 md:h-full object-cover"
                />
                <button
                  onClick={prev}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass-dark text-white grid place-items-center"
                >
                  <ChevronLeft />
                </button>
                <button
                  onClick={next}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass-dark text-white grid place-items-center"
                >
                  <ChevronRight />
                </button>
              </div>

              <div className="p-5 sm:p-6 flex flex-col overflow-y-auto">
                <div className="flex items-center gap-3 pb-4 border-b border-border">
                  <div className="w-10 h-10 rounded-full gradient-instagram p-[2px]">
                    <div className="w-full h-full rounded-full bg-card grid place-items-center text-sm font-bold">
                      R
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-sm">rasdesignstudio</p>
                    <p className="text-xs text-muted-foreground">{open.category}</p>
                  </div>
                  <button
                    onClick={() => setOpen(null)}
                    className="w-9 h-9 rounded-full bg-secondary grid place-items-center"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="py-4 flex-1">
                  <h3 className="font-display text-2xl font-bold mb-2">{open.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {open.description}
                  </p>
                </div>

                <div className="border-t border-border pt-3">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex gap-4">
                      <Heart className="w-6 h-6 text-primary" fill="currentColor" />
                      <MessageCircle className="w-6 h-6" />
                      <Send className="w-6 h-6" />
                    </div>
                    <Bookmark className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-semibold">{open.likes.toLocaleString()} likes</p>
                  <a
                    href="https://wa.me/910000000000"
                    className="mt-3 block text-center w-full rounded-full gradient-warm text-primary-foreground py-2.5 text-sm font-medium"
                  >
                    Enquire about this design
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
