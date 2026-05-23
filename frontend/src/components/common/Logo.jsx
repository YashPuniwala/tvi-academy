import { motion } from "framer-motion";

export default function Logo({ className = "" }) {
  return (
    <motion.div
      className={`inline-flex items-center rounded-xl border-2 border-white/80 bg-white p-1 shadow-[0_0_0_1px_#111] ${className}`}
      whileHover={{ scale: 1.03 }}
    >
      <div className="relative flex h-10 w-16 items-center justify-center rounded-md bg-[#5b16c9]">
        <span className="font-syne text-4xl font-extrabold leading-none tracking-tighter text-white">
          tvi
        </span>
        <span className="absolute right-3 top-1.5 h-3 w-3 rounded-full bg-[#d6d600]" />
      </div>
      <span className="px-2 font-syne text-2xl font-extrabold tracking-tight text-black">
        ACADEMY
      </span>
    </motion.div>
  );
}
