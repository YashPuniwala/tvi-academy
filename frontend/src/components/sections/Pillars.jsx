import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import SectionIntro from "../ui/SectionIntro";
import { yellow } from "../../data/constants";

export default function Pillars() {
  return (
    <section className="bg-[#151515] py-14 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-5">
        <SectionIntro
          label="Three Pillars"
          title="Real Agency. Real Clients. Real Mentors."
          highlight="Real"
        />
        <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-3">
          {["Real Agency", "Real Clients", "Real Mentors"].map((p, i) => (
            <motion.div
              key={p}
              className="rounded-2xl sm:rounded-3xl border border-zinc-700/60 bg-[#111111] p-6 sm:p-8"
              initial={{ opacity: 0, rotateY: -35, y: 30 }}
              whileInView={{ opacity: 1, rotateY: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              whileHover={{ y: -8, borderColor: yellow }}
            >
              <div className="mb-4 sm:mb-6 inline-flex rounded-xl sm:rounded-2xl bg-yellow-300 p-2.5 sm:p-3 text-black">
                <ShieldCheck size={18} />
              </div>
              <h3 className="font-syne text-xl sm:text-2xl font-bold text-white">{p}</h3>
              <p className="mt-2 sm:mt-3 text-sm sm:text-base text-zinc-400">
                Training that happens in the same environment where campaigns,
                edits, reports, and client decisions happen.
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
