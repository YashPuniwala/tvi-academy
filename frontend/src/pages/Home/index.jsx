import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Button from "../../components/common/Button";
import WordHeadline from "../../components/ui/WordHeadline";
import StatsBar from "../../components/sections/StatsBar";
import Approach from "../../components/sections/Approach";
import ProgramsFeature from "../../components/sections/ProgramsFeature";
import ToolsTicker from "../../components/sections/ToolsTicker";
import HowYouLearn from "../../components/sections/HowYouLearn";
import Personas from "../../components/sections/Personas";
import Journey from "../../components/sections/Journey";
import Admissions from "../../components/sections/Admissions";
import OpenHouse from "../../components/sections/OpenHouse";
import FinalCTA from "../../components/sections/FinalCTA";
import ProgramQuickLinks from "../../components/sections/ProgramQuickLinks";
import { useEnroll } from "../../context/EnrollContext";
import { img } from "../../data/images";

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Home() {
  const { openEnroll } = useEnroll();
  return (
    <main>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-[#0f0f0f] pt-16 sm:pt-20 md:pt-28">
        {/* Purple glow orb */}
        <div className="pointer-events-none absolute left-[-10%] top-0 h-[350px] w-[350px] rounded-full bg-violet-700/25 blur-[120px] sm:h-[550px] sm:w-[550px]" />
        <div className="pointer-events-none absolute right-[-5%] bottom-0 h-[250px] w-[250px] rounded-full bg-violet-900/20 blur-[100px] sm:h-[400px] sm:w-[400px]" />
        <div className="grain pointer-events-none absolute inset-0 opacity-[0.05]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-5">
          {/* Mobile: stacked. Desktop: side-by-side */}
          <div className="grid items-center gap-6 pb-10 pt-6 sm:gap-8 sm:pb-14 sm:pt-10 md:min-h-[calc(100vh-7rem)] md:grid-cols-[1.35fr_.9fr] md:gap-12">

            {/* Left — text */}
            <div>
              <motion.div
                className="mb-4 inline-flex items-center gap-2 rounded-full border border-zinc-700/60 bg-[#1a1a1a]/80 px-3 py-1.5 text-xs text-zinc-300 sm:mb-5 sm:px-4 sm:py-2 sm:text-sm"
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-yellow-300 sm:h-2 sm:w-2 shrink-0" />
                Now Enrolling · Cohort 01 · September 2026
              </motion.div>

              <WordHeadline
                as="h1"
                text="AI-Native Marketing Training Inside a Real Varanasi Agency."
                highlight="Varanasi"
                className="text-[1.75rem] leading-[1.1] sm:text-4xl md:text-6xl lg:text-7xl"
              />

              <motion.p
                className="mt-4 max-w-xl text-sm leading-6 text-zinc-400 sm:mt-6 sm:text-base sm:leading-7 md:text-lg md:leading-8"
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.3 }}
              >
                TVI Academy is built by The Viral Ideas, a 6-year Varanasi agency
                that has helped 200+ brands grow. Learn on real tools, real
                briefs, and real client accounts.
              </motion.p>

              <motion.div
                className="mt-5 flex flex-col gap-3 sm:mt-7 sm:flex-row"
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.45 }}
              >
                <Button onClick={() => openEnroll()}>
                  Explore Programs <ArrowRight size={16} />
                </Button>
                <Button
                  variant="purple"
                  onClick={() =>
                    document.getElementById("approach")?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  Learn More
                </Button>
              </motion.div>

              <ProgramQuickLinks />
            </div>

            {/* Right — hero image (visible on ALL screens, smaller on mobile) */}
            <div className="relative">
              <motion.div
                className="relative overflow-hidden rounded-2xl border border-zinc-700/50 bg-[#1a1a1a] sm:rounded-3xl"
                initial={{ opacity: 0, x: 60, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              >
                <img
                  src={img.hero}
                  alt="Marketing professionals collaborating in a modern agency"
                  className="h-[200px] w-full object-cover object-center sm:h-[340px] md:h-[500px] lg:h-[580px]"
                />
                {/* Subtle purple overlay at bottom */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-violet-950/40 to-transparent" />
              </motion.div>

              {/* Floating stat badge */}
              <motion.div
                className="absolute -bottom-3 -left-2 rounded-xl border border-yellow-300/40 bg-[#111111]/95 px-3 py-2.5 backdrop-blur sm:-bottom-4 sm:-left-4 sm:rounded-2xl sm:px-4 sm:py-3"
                initial={{ opacity: 0, scale: 0.75, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 1, type: "spring" }}
              >
                <div className="font-syne text-2xl font-extrabold text-yellow-300 sm:text-3xl">200+</div>
                <div className="text-[10px] font-bold text-white sm:text-xs">Brands Grown</div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <StatsBar />
      <Approach />
      <ProgramsFeature />
      <ToolsTicker />
      <HowYouLearn />
      <Personas />
      <Journey />
      <Admissions />
      <OpenHouse />
      <FinalCTA />
    </main>
  );
}
