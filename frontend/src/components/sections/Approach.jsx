import { motion } from "framer-motion";
import Label from "../common/Label";
import WordHeadline from "../ui/WordHeadline";
import MotionImage from "../ui/MotionImage";
import { img } from "../../data/images";

export default function Approach() {
  return (
    <section id="approach" className="bg-[#0f0f0f] py-14 md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-8 sm:gap-12 px-4 sm:px-5 md:grid-cols-2">
        <motion.div>
          <Label>Our Approach</Label>
          <WordHeadline
            text="Not a Classroom. A Working Agency."
            highlight="Agency"
            className="text-3xl sm:text-4xl md:text-6xl"
          />
          <blockquote className="mt-5 sm:mt-7 border-l-4 border-yellow-300 pl-5 sm:pl-6 font-syne text-lg sm:text-2xl font-bold text-white leading-snug">
            You don't need a degree from somewhere far. You need a portfolio
            from somewhere real.
          </blockquote>
          <div className="mt-6 sm:mt-8 space-y-4 sm:space-y-5">
            {[
              "Real agency environment with live creative, media, SEO, and brand workflows.",
              "Real client briefs from Month 1, not simulated classroom assignments.",
              "Real practitioner mentors who ship campaigns for brands every week.",
            ].map((b, i) => (
              <motion.p
                key={b}
                className="flex gap-3 text-sm sm:text-base text-zinc-300"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <span className="mt-1.5 h-2 w-2 shrink-0 rotate-45 bg-yellow-300" />
                {b}
              </motion.p>
            ))}
          </div>
        </motion.div>
        <MotionImage src={img.agency} alt="team collaboration" from="right" />
      </div>
    </section>
  );
}
