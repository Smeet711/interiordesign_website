import { motion, AnimatePresence } from "framer-motion";
import { Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface Msg {
  from: "you" | "ras";
  text: string;
}

const quickOptions = [
  "I want home interior",
  "Need a quotation",
  "Show me kitchens",
  "Book a consultation",
];

const replies: Record<string, string> = {
  "I want home interior":
    "Amazing 🏡 We'd love to help. What's the size of your space (BHK)?",
  "Need a quotation":
    "Sure! Share your city and rough sq.ft — we'll send a tailored estimate within 24h 💌",
  "Show me kitchens":
    "Just scroll up to our portfolio → filter Kitchen 🍳 — and tap any card to see details!",
  "Book a consultation":
    "Wonderful ✨ Tap 'Continue on WhatsApp' below and we'll fix a slot.",
};

export function DMContact() {
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "ras", text: "Hi 👋 Welcome to RAS Design Studio!" },
    { from: "ras", text: "How can we help create your dream space?" },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs]);

  const send = (text: string) => {
    setMsgs((m) => [...m, { from: "you", text }]);
    setTimeout(() => {
      setMsgs((m) => [
        ...m,
        { from: "ras", text: replies[text] ?? "Got it! Continue on WhatsApp to chat live 💬" },
      ]);
    }, 700);
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold mb-2">
            Slide into our DMs
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold mb-3">Let's chat ✨</h2>
          <p className="text-muted-foreground">
            Tap a quick option or message us directly on WhatsApp.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-card rounded-3xl shadow-card overflow-hidden border border-border"
        >
          {/* Header */}
          <div className="flex items-center gap-3 p-4 border-b border-border">
            <div className="w-11 h-11 rounded-full gradient-instagram p-[2px]">
              <div className="w-full h-full rounded-full bg-card grid place-items-center font-bold">
                R
              </div>
            </div>
            <div className="flex-1">
              <p className="font-semibold text-sm">RAS Design Studio</p>
              <p className="text-xs text-[color:var(--whatsapp)] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[color:var(--whatsapp)]" />
                Active now
              </p>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="h-[320px] overflow-y-auto p-4 space-y-2 bg-secondary/30"
          >
            <AnimatePresence initial={false}>
              {msgs.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={`flex ${m.from === "you" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] px-4 py-2.5 text-sm rounded-3xl ${
                      m.from === "you"
                        ? "gradient-warm text-primary-foreground rounded-br-md"
                        : "bg-card text-foreground rounded-bl-md shadow-soft"
                    }`}
                  >
                    {m.text}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Quick options */}
          <div className="p-4 border-t border-border flex flex-wrap gap-2">
            {quickOptions.map((q) => (
              <button
                key={q}
                onClick={() => send(q)}
                className="px-3 py-1.5 rounded-full bg-secondary text-xs font-medium hover:bg-accent transition"
              >
                {q}
              </button>
            ))}
          </div>

          {/* CTA */}
          <a
            href="https://wa.me/910000000000"
            target="_blank"
            rel="noreferrer"
            className="block bg-[color:var(--whatsapp)] text-white text-center py-4 font-semibold hover:brightness-105 transition"
          >
            <Send className="inline w-4 h-4 mr-2" />
            Continue on WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
