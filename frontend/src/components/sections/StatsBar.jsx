import { motion } from "framer-motion";
import Counter from "../common/Counter";

const stats = [
  [6, "Years Running the Agency"],
  [200, "Brands Grown Across India"],
  [1000, "Students Trained"],
  [25, "AI Tools Taught"],
];

export default function StatsBar() {
  return (
    <section className="border-t border-yellow-300 bg-[#151515] py-8 sm:py-10">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 sm:px-5 sm:gap-6 md:grid-cols-4">
        {stats.map(([num, label], i) => (
          <motion.div
            key={label}
            className="border-l border-zinc-800 pl-4 sm:pl-5"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
          >
            <div className="font-syne text-3xl font-extrabold text-yellow-300 sm:text-4xl md:text-5xl">
              <Counter to={num} />
            </div>
            <div className="mt-1 sm:mt-2 text-xs sm:text-sm uppercase tracking-widest text-zinc-400 leading-tight">
              {label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
