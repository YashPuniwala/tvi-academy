import { motion } from "framer-motion";

export default function WordHeadline({ text, className = "", highlight = "", as: Tag = "h2" }) {
  const words = text.split(" ");
  return (
    <Tag
      className={`font-syne font-extrabold tracking-tight text-white ${className}`}
    >
      {words.map((word, i) => {
        const clean = word.replace(/[.?]/g, "");
        const isHi =
          highlight &&
          clean
            .toLowerCase()
            .includes(highlight.toLowerCase().replace(/[.?]/g, ""));
        return (
          <motion.span
            key={`${word}-${i}`}
            className={`mr-[0.22em] inline-block ${isHi ? "text-yellow-300" : ""}`}
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.55,
              delay: i * 0.065,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
        );
      })}
    </Tag>
  );
}
