import { motion } from "framer-motion";
import Button from "../common/Button";

export default function Combined({ onClick }) {
  return (
    <motion.div
      className="mt-6 sm:mt-8 rounded-2xl sm:rounded-[2rem] border-l-4 border-yellow-300 bg-violet-950 p-6 sm:p-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <div>
        <h3 className="font-syne text-2xl sm:text-3xl font-extrabold text-white">
          Combined Pathway · 6 Months
        </h3>
        <p className="mt-2 max-w-2xl text-sm sm:text-base text-violet-100 leading-relaxed">
          Move from fundamentals to specialisation with a continuous 6-month
          agency training pathway and admissions benefits for enrolling in both
          programs together.
        </p>
      </div>
      <Button className="shrink-0" onClick={onClick}>
        Ask Admissions
      </Button>
    </motion.div>
  );
}
