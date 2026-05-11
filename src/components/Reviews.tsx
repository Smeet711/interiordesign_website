import { motion, AnimatePresence } from "framer-motion";
import { Heart, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

const reviews = [
  {
    name: "ananya_sharma",
    color: "from-pink-400 to-orange-300",
    text: "RAS turned our 2BHK into a magazine cover. Every guest asks who designed it ✨",
    likes: 412,
  },
  {
    name: "vikram.r",
    color: "from-purple-400 to-blue-400",
    text: "Process was smooth, deadlines respected, and the kitchen — chef's kiss 🍳💛",
    likes: 287,
  },
  {
    name: "priya.designs",
    color: "from-green-400 to-teal-400",
    text: "They listened, then went 10x beyond. Our bedroom feels like a boutique hotel.",
    likes: 539,
  },
  {
    name: "kabir_m",
    color: "from-yellow-400 to-rose-400",
    text: "Honestly the best money we've spent on the house. Worth every rupee. 🙌",
    likes: 198,
  },
];

export function Reviews() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % reviews.length), 4500);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="reviews" className="py-20 px-4 sm:px-6 bg-secondary/30">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold mb-2">
            Loved by clients
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold">
            Real <span className="text-gradient-warm">comments</span>
          </h2>
        </motion.div>

        <div className="relative h-[260px] sm:h-[220px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.96 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 bg-card rounded-3xl shadow-card p-6 sm:p-8 flex flex-col"
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className={`w-12 h-12 rounded-full bg-gradient-to-br ${reviews[i].color} grid place-items-center text-white font-bold shadow-soft`}
                >
                  {reviews[i].name[0].toUpperCase()}
                </div>
                <div>
                  <p className="font-semibold text-sm">@{reviews[i].name}</p>
                  <p className="text-xs text-muted-foreground">2 days ago</p>
                </div>
              </div>
              <p className="text-base sm:text-lg leading-relaxed flex-1">
                {reviews[i].text}
              </p>
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground mt-4">
                <Heart className="w-4 h-4 text-primary" fill="currentColor" />
                <span>{reviews[i].likes} likes · Reply</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-3 mt-6">
          <button
            onClick={() => setI((x) => (x - 1 + reviews.length) % reviews.length)}
            className="w-10 h-10 rounded-full bg-card border border-border grid place-items-center hover:bg-secondary"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex gap-1.5">
            {reviews.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setI(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  idx === i ? "w-6 bg-primary" : "w-1.5 bg-border"
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => setI((x) => (x + 1) % reviews.length)}
            className="w-10 h-10 rounded-full bg-card border border-border grid place-items-center hover:bg-secondary"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
