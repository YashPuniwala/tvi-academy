import { motion } from "framer-motion";
import { img } from "../../data/images";

export default function AuthLayout({ children, visual, flip }) {
  return (
    <main
      className={`grid min-h-screen bg-[#0f0f0f] md:grid-cols-[.9fr_1.1fr] ${flip ? "md:grid-cols-[.9fr_1.1fr]" : ""}`}
    >
      <section
        className={`relative flex min-h-[55vh] items-center overflow-hidden p-8 md:min-h-screen md:p-14 ${flip ? "md:order-2" : ""}`}
      >
        <img
          src={flip ? img.signup : img.darkOffice}
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-[#0f0f0f]/50" />
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="absolute h-2 w-2 rounded-full bg-white/80"
            style={{ left: `${20 + i * 20}%`, top: `${30 + i * 16}%` }}
            animate={{ y: [0, -18, 0] }}
            transition={{ duration: 4, delay: i * 0.7, repeat: Infinity }}
          />
        ))}
        <motion.div
          className="relative max-w-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {visual}
        </motion.div>
      </section>
      <section className="flex items-center justify-center p-8 md:p-14">
        {children}
      </section>
    </main>
  );
}
