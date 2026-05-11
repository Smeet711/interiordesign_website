import { motion } from "framer-motion";
import { MessageCircle, Phone, FileText } from "lucide-react";

export function StickyContactBar() {
  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.2 }}
      className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 w-[min(96%,500px)] md:hidden"
    >
      <div className="glass rounded-full p-1.5 shadow-float flex items-center gap-1">
        <a
          href="https://wa.me/910000000000"
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-[color:var(--whatsapp)] text-white text-sm font-semibold"
        >
          <MessageCircle className="w-4 h-4" /> WhatsApp
        </a>
        <a
          href="tel:+910000000000"
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-card text-sm font-semibold"
        >
          <Phone className="w-4 h-4 text-primary" /> Call
        </a>
        <a
          href="#contact"
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-full gradient-warm text-primary-foreground text-sm font-semibold"
        >
          <FileText className="w-4 h-4" /> Quote
        </a>
      </div>
    </motion.div>
  );
}
