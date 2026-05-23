import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function MotionImage({
  src,
  alt,
  from = "left",
  className = "",
}) {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-28, 28]);

  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 ${className}`}
      initial={{
        opacity: 0,
        x: from === "left" ? -80 : 80,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{ once: true }}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <motion.img
        src={src}
        alt={alt}
        style={{ y }}
        className="h-full min-h-[360px] w-full object-cover"
      />
    </motion.div>
  );
}