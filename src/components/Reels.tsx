import { motion, AnimatePresence } from "framer-motion";
import { Play, X, Heart, MessageCircle, Send } from "lucide-react";
import { useState } from "react";
import { projects } from "@/lib/portfolio-data";

const reels = projects.slice(0, 6);

export function Reels() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="reels" className="py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="flex items-end justify-between mb-8"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold mb-2">
              Featured
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold">Reels & stories</h2>
          </div>
          <span className="text-sm text-muted-foreground hidden sm:block">
            Swipe →
          </span>
        </motion.div>

        <div className="flex gap-4 overflow-x-auto scrollbar-hide -mx-4 px-4 pb-4 snap-x snap-mandatory">
          {reels.map((r, i) => (
            <motion.button
              key={r.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -6 }}
              onClick={() => setActive(i)}
              className="relative shrink-0 w-[180px] sm:w-[220px] aspect-[9/16] rounded-3xl overflow-hidden snap-start shadow-card group"
            >
              <img
                src={r.image}
                alt={r.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30" />

              {/* Play button */}
              <div className="absolute inset-0 grid place-items-center">
                <div className="relative">
                  <span className="absolute inset-0 rounded-full bg-white/40 animate-pulse-ring" />
                  <span className="relative w-12 h-12 grid place-items-center rounded-full glass shadow-float">
                    <Play className="w-5 h-5 text-foreground translate-x-0.5" fill="currentColor" />
                  </span>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-3 text-left">
                <p className="text-white text-sm font-semibold leading-tight">
                  {r.title}
                </p>
                <p className="text-white/80 text-xs mt-0.5">{r.category}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Reel modal */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-md grid place-items-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[380px] aspect-[9/16] rounded-3xl overflow-hidden shadow-float"
            >
              <img
                src={reels[active].image}
                alt={reels[active].title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />

              <button
                onClick={() => setActive(null)}
                className="absolute top-3 right-3 w-9 h-9 grid place-items-center rounded-full glass-dark text-white"
              >
                <X size={18} />
              </button>

              <div className="absolute right-3 bottom-24 flex flex-col gap-4 text-white">
                <button className="flex flex-col items-center gap-1">
                  <Heart className="w-7 h-7" />
                  <span className="text-xs">{reels[active].likes}</span>
                </button>
                <button className="flex flex-col items-center gap-1">
                  <MessageCircle className="w-7 h-7" />
                  <span className="text-xs">42</span>
                </button>
                <button className="flex flex-col items-center gap-1">
                  <Send className="w-7 h-7" />
                </button>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <p className="font-semibold">@rasdesignstudio</p>
                <p className="text-sm text-white/80 mt-1 pr-14">
                  {reels[active].description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
