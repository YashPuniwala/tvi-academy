import { motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";
import SectionIntro from "../ui/SectionIntro";

export default function AgencyTrack() {
  return (
    <section className="bg-[#0f0f0f] py-14 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-5">
        <motion.div
          className="rounded-2xl sm:rounded-[2rem] border border-zinc-700/60 border-t-yellow-300 bg-[#1a1a1a] p-6 sm:p-8"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <SectionIntro
            label="Track Record"
            title="The Agency Has the Reps."
            highlight="Reps"
          />
          <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2">
            {[
              ["200+", "Brands Served"],
              ["Thousands", "Reels Edited"],
              ["Scale", "Meta and Google Campaigns"],
              ["Zero", "Brands Launched from Zero"],
            ].map(([a, b]) => (
              <div key={b} className="flex gap-3 sm:gap-4">
                <BadgeCheck className="text-yellow-300 shrink-0 mt-1" size={20} />
                <div>
                  <h3 className="font-syne text-2xl sm:text-3xl font-bold text-white">
                    {a}
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-400">{b}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
