import { motion } from "framer-motion";
import { ArrowRight, BriefcaseBusiness, Target, Users } from "lucide-react";
import SectionIntro from "../ui/SectionIntro";
import { img } from "../../data/images";

const items = [
  [
    "Real Agency",
    img.office,
    BriefcaseBusiness,
    "Learn inside live campaign rituals, client workrooms, and creative review loops.",
  ],
  [
    "Real Clients",
    img.presenting,
    Target,
    "Move from practice briefs to managed client sprints with real budgets and reporting.",
  ],
  [
    "Real Mentors",
    img.mentor,
    Users,
    "Get coached by people running ads, SEO, video, and brand work every week.",
  ],
];

export default function HowYouLearn() {
  return (
    <section className="bg-[#151515] py-14 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-5">
        <SectionIntro
          label="How You Learn"
          title="Built Around Real Work."
          highlight="Real"
        />
        <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-3">
          {items.map(([title, image, Icon, copy], i) => (
            <motion.div
              key={title}
              className="group overflow-hidden rounded-2xl sm:rounded-3xl border border-zinc-700/60 bg-[#111111] hover:border-yellow-300"
              initial={{ opacity: 0, y: 60, scale: 0.92 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, type: "spring" }}
              whileHover={{
                y: -8,
                boxShadow: "0 24px 60px rgba(250,204,21,.14)",
              }}
            >
              <div className="relative h-44 sm:h-60">
                <img
                  src={image}
                  alt={title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute left-4 sm:left-5 top-4 sm:top-5 rounded-xl sm:rounded-2xl bg-yellow-300 p-2.5 sm:p-3 text-black">
                  <Icon size={18} />
                </div>
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="font-syne text-xl sm:text-2xl font-bold text-white">
                  {title}
                </h3>
                <p className="mt-2 sm:mt-3 text-sm sm:text-base text-zinc-400">{copy}</p>
                <span className="mt-4 sm:mt-5 inline-flex items-center text-sm font-bold text-yellow-300">
                  Learn More{" "}
                  <ArrowRight className="ml-1 h-4 w-4 transition group-hover:translate-x-1.5" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
