import { motion } from "framer-motion";
import { useRef, useState, useCallback, useEffect } from "react";
import { MoveHorizontal } from "lucide-react";
import before from "@/assets/before.jpg";
import after from "@/assets/after.jpg";

export function BeforeAfter() {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);

  const update = useCallback((clientX: number) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, p)));
  }, []);

  useEffect(() => {
    if (!dragging) return;
    const onMove = (e: MouseEvent | TouchEvent) => {
      const x = "touches" in e ? e.touches[0].clientX : e.clientX;
      update(x);
    };
    const onUp = () => setDragging(false);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("touchmove", onMove);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("touchend", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("touchend", onUp);
    };
  }, [dragging, update]);

  return (
    <section id="before-after" className="py-20 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold mb-2">
            Transformation
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold mb-3">
            Before <span className="text-gradient-warm">→</span> After
          </h2>
          <p className="text-muted-foreground">Drag the slider. Watch a space come alive.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          ref={ref}
          className="relative aspect-[4/3] sm:aspect-[16/10] rounded-3xl overflow-hidden shadow-float select-none cursor-ew-resize"
          onMouseDown={(e) => {
            setDragging(true);
            update(e.clientX);
          }}
          onTouchStart={(e) => {
            setDragging(true);
            update(e.touches[0].clientX);
          }}
        >
          <img
            src={after}
            alt="After"
            className="absolute inset-0 w-full h-full object-cover"
            draggable={false}
          />
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ width: `${pos}%` }}
          >
            <img
              src={before}
              alt="Before"
              className="absolute inset-0 h-full object-cover"
              style={{ width: `${100 / (pos / 100)}%`, maxWidth: "none" }}
              draggable={false}
            />
          </div>

          <span className="absolute top-4 left-4 px-3 py-1 rounded-full glass-dark text-white text-xs font-medium">
            BEFORE
          </span>
          <span className="absolute top-4 right-4 px-3 py-1 rounded-full glass-dark text-white text-xs font-medium">
            AFTER
          </span>

          {/* Slider handle */}
          <div
            className="absolute top-0 bottom-0 w-[3px] bg-white shadow-glow pointer-events-none"
            style={{ left: `${pos}%` }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass shadow-float grid place-items-center">
              <MoveHorizontal className="w-5 h-5 text-foreground" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
