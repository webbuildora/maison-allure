import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

export function FloatingWhatsApp() {
  return (
    <motion.a
      href="https://wa.me/32470000000"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.08 }}
      className="fixed bottom-6 right-6 z-40 size-14 md:size-16 rounded-full bg-gradient-gold shadow-gold flex items-center justify-center text-primary"
      aria-label="WhatsApp inquiry"
    >
      <MessageCircle className="size-6 md:size-7" />
      <span className="absolute inset-0 rounded-full border border-gold animate-ping opacity-40" />
    </motion.a>
  );
}
