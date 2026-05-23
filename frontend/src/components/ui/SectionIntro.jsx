import { motion } from "framer-motion";
import Label from "../common/Label";
import WordHeadline from "./WordHeadline";

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function SectionIntro({ label, title, copy, highlight, align = "left" }) {
  return (
    <div
      className={`mb-7 sm:mb-10 ${align === "center" ? "mx-auto max-w-4xl text-center" : "max-w-4xl"}`}
    >
      <Label>{label}</Label>
      <WordHeadline
        text={title}
        highlight={highlight}
        className="text-2xl sm:text-3xl md:text-5xl"
      />
      {copy && (
        <motion.p
          className={`mt-3 sm:mt-5 text-sm sm:text-base leading-6 sm:leading-8 text-zinc-400 ${align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl"}`}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {copy}
        </motion.p>
      )}
    </div>
  );
}
