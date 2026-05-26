import { motion } from "framer-motion";
import WordHeadline from "../ui/WordHeadline";
import Button from "../common/Button";
import ProgramQuickLinks from "./ProgramQuickLinks";
import { useEnroll } from "../../context/EnrollContext";

export default function FinalCTA({ text = "Ready to Build Your Career in Marketing?" }) {
  const { openEnroll } = useEnroll();
  return (
    <section className="bg-[#151515] py-14 md:py-24">
      <motion.div
        className="mx-auto max-w-5xl px-4 sm:px-5 text-center"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <WordHeadline
          text={text}
          highlight={text.includes("Marketing") ? "Marketing" : "Agency"}
          className="text-3xl sm:text-4xl md:text-7xl"
        />
        <p className="mx-auto mt-4 sm:mt-5 max-w-2xl text-sm sm:text-base text-zinc-400 leading-relaxed">
          Cohort 01 begins September 2026. Applications are open for students
          ready to learn inside a working agency.
        </p>
        <Button className="mt-6 sm:mt-8" onClick={() => openEnroll()}>
          Enroll Now
        </Button>
        <div className="flex justify-center">
          <ProgramQuickLinks />
        </div>
      </motion.div>
    </section>
  );
}
