import { motion } from "framer-motion";
import SectionIntro from "../ui/SectionIntro";

const points = [
  ["Month 1", "Foundation", "Marketing, AI, content, design, and video basics."],
  ["Month 2", "Strategy Sprint", "Social, ads, SEO, reporting, and account thinking."],
  ["Month 3", "Live Agency", "Client rotations, portfolio, Demo Day, and interviews."],
  ["Months 4-6", "Advanced", "Specialise in performance, content, SEO, or brand strategy."],
];

export default function Journey() {
  return (
    <section className="bg-[#151515] py-14 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-5">
        <SectionIntro
          label="Journey"
          title="Six Months Can Change Your Direction."
          highlight="Six"
        />

        {/* Desktop layout — horizontal */}
        <div className="relative hidden md:grid md:grid-cols-4 gap-8">
          <motion.div
            className="absolute left-0 top-8 h-px border-t border-dashed border-yellow-300"
            initial={{ width: 0 }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.1 }}
          />
          {points.map((p, i) => (
            <motion.div
              key={p[0]}
              className="relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              {i === 3 && (
                <span className="mb-3 inline-flex rounded-full bg-yellow-300 px-3 py-1 text-xs font-bold text-black">
                  → Advanced Program
                </span>
              )}
              <div
                className={`flex h-16 w-16 items-center justify-center rounded-full font-syne text-xl font-extrabold ${i === 3 ? "bg-yellow-300 text-black" : "bg-violet-700 text-white"}`}
              >
                {i + 1}
              </div>
              <p className="mt-2 text-xs font-bold uppercase tracking-widest text-yellow-300/70">{p[0]}</p>
              <h3 className="mt-1 font-syne text-xl font-bold text-white">{p[1]}</h3>
              <p className="mt-2 text-sm text-zinc-400">{p[2]}</p>
            </motion.div>
          ))}
        </div>

        {/* Mobile layout — vertical with connecting line */}
        <div className="relative flex flex-col gap-0 md:hidden">
          {points.map((p, i) => (
            <motion.div
              key={p[0]}
              className="relative flex gap-4"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
            >
              {/* Left column: circle + line */}
              <div className="flex flex-col items-center">
                <div
                  className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-syne text-base font-extrabold ${i === 3 ? "bg-yellow-300 text-black" : "bg-violet-700 text-white"}`}
                >
                  {i + 1}
                </div>
                {i < points.length - 1 && (
                  <div className="w-px flex-1 border-l-2 border-dashed border-yellow-300/40 my-1" />
                )}
              </div>

              {/* Right column: content */}
              <div className={`pb-8 ${i === points.length - 1 ? "pb-0" : ""}`}>
                {i === 3 && (
                  <span className="mb-2 inline-flex rounded-full bg-yellow-300 px-3 py-1 text-xs font-bold text-black">
                    → Advanced Program
                  </span>
                )}
                <p className="text-xs font-bold uppercase tracking-widest text-yellow-300/70">{p[0]}</p>
                <h3 className="mt-1 font-syne text-lg font-bold text-white">{p[1]}</h3>
                <p className="mt-1 text-sm text-zinc-400">{p[2]}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
