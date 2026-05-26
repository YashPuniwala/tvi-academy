import { motion } from "framer-motion";
import SectionIntro from "../ui/SectionIntro";
import Table from "../ui/Table";

const rows = [
  ["Foundation Cohort 01", "15 August 2026", "1 September 2026", "30 November 2026"],
  ["Advanced Cohort 01", "15 December 2026", "5 January 2027", "5 April 2027"],
  ["Foundation Cohort 02", "15 December 2026", "5 January 2027", "5 April 2027"],
];

export default function Admissions() {
  return (
    <section id="admissions" className="bg-[#0f0f0f] py-14 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-5">
        <SectionIntro
          label="Admissions"
          title="Four Steps. No Confusion."
          highlight="Four"
        />
        <div className="grid gap-3 sm:gap-5 grid-cols-1 sm:grid-cols-2">
          {[
            "Apply Online",
            "Admissions Call",
            "Campus Visit or Test",
            "Offer and Onboarding",
          ].map((s, i) => (
            <motion.div
              key={s}
              className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-zinc-700/60 bg-[#1a1a1a] p-5 sm:p-7"
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <span className="absolute -right-4 -top-8 font-syne text-9xl font-extrabold text-white/[0.03]">
                0{i + 1}
              </span>
              <p className="text-sm font-bold text-yellow-300">0{i + 1}</p>
              <h3 className="mt-2 sm:mt-3 font-syne text-xl sm:text-2xl font-bold text-white">
                {s}
              </h3>
              <p className="mt-1 sm:mt-2 text-sm sm:text-base text-zinc-400">
                A clear admissions touchpoint designed to understand your goals
                and fit.
              </p>
            </motion.div>
          ))}
        </div>
        <Table rows={rows} />
      </div>
    </section>
  );
}
