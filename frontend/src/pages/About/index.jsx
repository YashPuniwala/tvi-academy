import { motion } from "framer-motion";
import SectionIntro from "../../components/ui/SectionIntro";
import MotionImage from "../../components/ui/MotionImage";
import Label from "../../components/common/Label";
import WordHeadline from "../../components/ui/WordHeadline";
import StatsBar from "../../components/sections/StatsBar";
import Pillars from "../../components/sections/Pillars";
import AgencyTrack from "../../components/sections/AgencyTrack";
import FinalCTA from "../../components/sections/FinalCTA";
import { img } from "../../data/images";

export default function About() {
  return (
    <main className="pt-16 sm:pt-24">
      <section className="bg-[#0f0f0f] py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-5">
          <SectionIntro
            label="About Us"
            title="Six Years of Doing the Work. Now Teaching It."
            highlight="Teaching"
          />
          <MotionImage src={img.office} alt="agency office" />
        </div>
      </section>

      <section className="bg-[#151515] py-14 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 sm:gap-12 px-4 sm:px-5 md:grid-cols-[.9fr_1.1fr]">
          <blockquote className="border-l-4 border-yellow-300 pl-5 sm:pl-6 font-syne text-2xl sm:text-4xl font-extrabold leading-tight text-white">
            We've helped 200+ brands grow. Now we're teaching exactly how.
          </blockquote>
          <div className="space-y-4 sm:space-y-5">
            {[
              "The Viral Ideas began in 2019 in Varanasi as a digital marketing agency for ambitious brands that needed creative and performance work without Delhi or Bangalore overhead.",
              "Across six years, the team has built ads at scale, edited thousands of reels, ranked websites on Google, launched brands from zero, and supported founders across India.",
              "TVI Academy exists because we kept seeing talented students with hunger but without access to agency-grade training, tools, and mentorship.",
              "Our mission is to help eastern UP talent build tier-1 skills without the cost and disruption of migration.",
            ].map((p, i) => (
              <motion.p
                key={p}
                className="text-sm sm:text-lg leading-7 sm:leading-8 text-zinc-400"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
              >
                {p}
              </motion.p>
            ))}
          </div>
        </div>
      </section>

      <StatsBar />

      <section className="bg-[#0f0f0f] py-14 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-8 sm:gap-12 px-4 sm:px-5 md:grid-cols-2">
          <MotionImage src={img.varanasi} alt="Varanasi cityscape" />
          <div>
            <Label>Why Varanasi</Label>
            <WordHeadline
              text="Tier-1 Skills Should Not Require Migration."
              highlight="Tier-1"
              className="text-3xl sm:text-4xl md:text-6xl"
            />
            <p className="mt-5 sm:mt-6 text-sm sm:text-lg leading-7 sm:leading-8 text-zinc-400">
              Most strong training ecosystems sit in Delhi or Bangalore. TVI
              Academy was built here because eastern UP has millions of driven
              students who deserve serious skills, agency exposure, and modern
              tools without leaving home.
            </p>
          </div>
        </div>
      </section>

      <Pillars />
      <AgencyTrack />
      <FinalCTA text="Come See the Agency. Then Decide." />
    </main>
  );
}
