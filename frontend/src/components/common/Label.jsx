import { motion } from "framer-motion";

export default function Label({ children }) {
  return (
    <motion.div
      className="mb-4 inline-flex items-center gap-2 rounded-full border border-yellow-400/40 bg-yellow-400/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-yellow-300"
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45 }}
    >
      <span className="h-2 w-2 rounded-full bg-yellow-300" /> {children}
    </motion.div>
  );
}
