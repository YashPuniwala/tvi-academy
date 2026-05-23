import { motion } from "framer-motion";

export default function CharHeadline({ text, className = "" }) {
  return (
    <h1
      className={`font-syne font-extrabold tracking-tight text-white ${className}`}
    >
      {text.split("").map((ch, i) => (
        <motion.span
          key={`${ch}-${i}`}
          className="inline-block"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.03, duration: 0.35 }}
        >
          {ch === " " ? "\u00a0" : ch}
        </motion.span>
      ))}
    </h1>
  );
}
