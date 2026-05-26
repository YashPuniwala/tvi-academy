import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import Button from "../common/Button";
import { img } from "../../data/images";
import { foundationFeatures, tracks } from "../../data/programData";

/* Animates title word-by-word when inView = true */
function AnimatedTitle({ text, inView }) {
  const words = text.split(" ");
  return (
    <h3 className="mt-3 font-syne text-xl font-extrabold leading-tight text-white sm:text-2xl md:text-3xl lg:text-4xl">
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          className="mr-[0.2em] inline-block"
          initial={{ opacity: 0, y: 22, filter: "blur(4px)" }}
          animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{
            duration: 0.45,
            delay: 0.15 + i * 0.06,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {word}
        </motion.span>
      ))}
    </h3>
  );
}

export default function ProgramCard({ type, listing = false }) {
  const isFoundation = type === "foundation";
  const [track, setTrack] = useState(Object.keys(tracks)[0]);

  const cardRef = useRef(null);
  const inView = useInView(cardRef, { once: true, margin: "-8%" });

  const title = isFoundation
    ? "TVI Foundation Program in AI-Native Marketing"
    : "TVI Advanced Specialisation Program";

  const content = (
    <>
      <motion.div
        className={`inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest ${isFoundation ? "bg-yellow-300 text-black" : "bg-violet-700 text-yellow-100"}`}
        initial={{ opacity: 0, x: -16 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        {isFoundation
          ? listing ? "Program 01 · Foundation" : "Program 01"
          : listing ? "Program 02 · Advanced" : "Program 02"}
      </motion.div>

      <AnimatedTitle text={title} inView={inView} />

      <motion.div
        className="mt-3 flex flex-wrap gap-1.5 sm:gap-2"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.4, delay: 0.5 }}
      >
        {(isFoundation
          ? ["3 Months", "Mon-Sat, 10am-5pm", "Full-Time, Varanasi", listing ? "25 to 30 Students" : ""]
          : ["3 Months", "Mon-Sat, 10am-5pm", "Full-Time, Varanasi", listing ? "15 to 20 Students" : ""]
        )
          .filter(Boolean)
          .map((m) => (
            <span
              key={m}
              className="rounded-full border border-zinc-700 px-2.5 py-0.5 text-xs text-zinc-300"
            >
              {m}
            </span>
          ))}
      </motion.div>

      <motion.p
        className="mt-3 text-xs leading-relaxed text-zinc-400 sm:text-sm"
        initial={{ opacity: 0, y: 12 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.4, delay: 0.55 }}
      >
        {isFoundation
          ? "For ambitious beginners who want the full marketing stack, AI fluency, and a portfolio made inside a working agency."
          : "For Foundation alumni and working professionals ready to specialise in a high-leverage marketing track."}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.4, delay: 0.65 }}
      >
        {isFoundation ? (
          <div className="mt-4 space-y-2">
            {foundationFeatures.map((f) => (
              <p key={f} className="flex gap-2 text-xs text-zinc-300 sm:text-sm">
                <Check className="mt-0.5 shrink-0 text-yellow-300" size={14} />
                {f}
              </p>
            ))}
            <div className="flex flex-wrap gap-1.5 pt-1.5">
              {["Month 1: Foundations", "Month 2: Strategy Sprint", "Month 3: Live Agency Sprint"].map((p) => (
                <span
                  key={p}
                  className="rounded-full bg-violet-950 px-2.5 py-0.5 text-xs text-violet-100"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-4">
            <div className="flex flex-wrap gap-1.5">
              {Object.keys(tracks).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={(e) => { e.preventDefault(); setTrack(t); }}
                  className={`rounded-full border px-2.5 py-1 text-xs transition hover:border-yellow-300 ${track === t ? "border-yellow-300 text-yellow-300" : "border-zinc-700 text-zinc-400"}`}
                >
                  {t}
                </button>
              ))}
            </div>
            <motion.p
              key={track}
              className="mt-3 rounded-xl border border-zinc-700/60 bg-[#111111] p-3 text-xs text-zinc-300 sm:rounded-2xl sm:p-4 sm:text-sm"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
            >
              {tracks[track]}
            </motion.p>
          </div>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.4, delay: 0.75 }}
      >
        <Button variant={isFoundation ? "yellow" : "purple"} className="mt-5">
          View Full Program <ArrowRight size={16} />
        </Button>
      </motion.div>
    </>
  );

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{
        y: -5,
        boxShadow: `0 24px 70px ${isFoundation ? "rgba(250,204,21,.12)" : "rgba(109,40,217,.22)"}`,
      }}
      className="group overflow-hidden rounded-2xl border border-zinc-700/60 bg-[#1a1a1a] transition sm:rounded-[2rem] hover:border-zinc-600"
    >
      <Link
        to={`/programs/${type}`}
        className={`grid ${isFoundation ? "md:grid-cols-[.82fr_1fr]" : "md:grid-cols-[1fr_.82fr]"}`}
      >
        {isFoundation && (
          <div className="hidden md:block overflow-hidden">
            <img
              src={img.laptop}
              alt="Analytics dashboard on laptop"
              className="h-full min-h-[360px] w-full object-cover transition duration-700 group-hover:scale-105"
            />
          </div>
        )}
        <div className={`p-5 sm:p-7 md:p-9 ${listing ? "border-t-4 border-yellow-300" : ""}`}>
          {content}
        </div>
        {!isFoundation && (
          <div className="hidden md:block overflow-hidden">
            <img
              src={img.focused}
              alt="Professional working at desk"
              className="h-full min-h-[360px] w-full object-cover transition duration-700 group-hover:scale-105"
            />
          </div>
        )}
      </Link>
    </motion.div>
  );
}
