import { motion } from "framer-motion";
import { ArrowRight, BriefcaseBusiness, Building2, Laptop, Sparkles } from "lucide-react";
import SectionIntro from "../ui/SectionIntro";

const items = [
  ["School Leavers and Graduates", Sparkles],
  ["Final-Year Students", Laptop],
  ["Career Switchers", ArrowRight],
  ["Small Business Owners", Building2],
  ["Working Professionals", BriefcaseBusiness],
];

export default function Personas() {
  return (
    <section className="bg-[#0f0f0f] py-14 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-5">
        <SectionIntro
          label="Who Is This For"
          title="For Builders Outside the Usual Cities."
          highlight="Builders"
        />
        <div className="grid gap-3 sm:gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
          {items.map(([title, Icon], i) => (
            <motion.div
              key={title}
              className="rounded-2xl sm:rounded-3xl border border-zinc-700/60 bg-[#1a1a1a] p-4 sm:p-5 hover:border-yellow-300"
              initial={{ opacity: 0, x: -120 + i * 14, rotate: -4 + i }}
              whileInView={{ opacity: 1, x: 0, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.09, type: "spring" }}
              whileHover={{
                y: -8,
                boxShadow: "0 20px 50px rgba(250,204,21,.12)",
              }}
            >
              <div className="mb-3 sm:mb-5 inline-flex rounded-xl sm:rounded-2xl bg-yellow-300 p-2.5 sm:p-3 text-black">
                <Icon size={18} />
              </div>
              <h3 className="font-syne text-base sm:text-xl font-bold text-white leading-tight">
                {title}
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Driven learners who want marketable skills, agency discipline,
                and a portfolio that can be shown.
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
