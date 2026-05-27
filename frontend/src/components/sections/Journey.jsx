import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import SectionIntro from "../ui/SectionIntro";

const milestones = [
  {
    label: "Month 1",
    title: "Foundation",
    description:
      "Start with the essentials. You'll learn marketing fundamentals, AI tools, content creation, graphic design, and video production basics — everything you need to hit the ground running in a real agency environment.",
    tag: null,
  },
  {
    label: "Month 2",
    title: "Strategy Sprint",
    description:
      "Go deep on performance. Master social media strategy, paid ads, SEO, analytics dashboards, and account management thinking — the skills that turn learners into practitioners.",
    tag: null,
  },
  {
    label: "Month 3",
    title: "Live Agency",
    description:
      "Work on real client briefs. Rotate through agency roles, build your portfolio, present on Demo Day, and prepare for industry interviews — all in a live, high-pressure environment.",
    tag: null,
  },
  {
    label: "Months 4–6",
    title: "Advanced Specialisation",
    description:
      "Choose your lane. Specialise in Performance Marketing, Content Strategy, SEO, or Brand Strategy — and go deep with mentorship, advanced projects, and real-world accountability.",
    tag: "Advanced Program",
  },
];

function MilestoneCard({ milestone, index, side }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const isLeft = side === "left";

  return (
    <div
      ref={ref}
      className={`relative flex w-full items-center ${isLeft ? "flex-row" : "flex-row-reverse"} gap-0`}
    >
      {/* Card */}
      <motion.div
        className={`w-[calc(50%-2.5rem)] ${isLeft ? "text-right pr-8" : "text-left pl-8"}`}
        initial={{ opacity: 0, x: isLeft ? -48 : 48 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
      >
        <div
          className={`inline-block rounded-xl border border-zinc-700/50 bg-[#1a1a1a] p-6 shadow-lg ${isLeft ? "text-right" : "text-left"}`}
        >
          {milestone.tag && (
            <span className="mb-3 inline-flex rounded-full bg-yellow-300 px-3 py-1 text-xs font-bold tracking-wide text-black">
              → {milestone.tag}
            </span>
          )}
          <p className="mb-1 font-syne text-sm font-bold uppercase tracking-widest text-yellow-300">
            {milestone.label}
          </p>
          <h3 className="font-syne text-xl font-extrabold text-white">
            {milestone.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            {milestone.description}
          </p>
        </div>
      </motion.div>

      {/* Center dot */}
      <div className="relative z-10 flex w-20 shrink-0 items-center justify-center">
        <motion.div
          className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-yellow-300 bg-[#151515] font-syne text-sm font-extrabold text-yellow-300"
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.4, ease: "backOut", delay: 0 }}
        >
          {index + 1}
        </motion.div>
      </div>

      {/* Spacer for the other side */}
      <div className="w-[calc(50%-2.5rem)]" />
    </div>
  );
}

/* Mobile vertical list */
function MobileMilestone({ milestone, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      className="relative flex gap-4"
      initial={{ opacity: 0, x: -28 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
    >
      {/* Left: dot + line */}
      <div className="flex flex-col items-center">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-yellow-300 bg-[#151515] font-syne text-sm font-extrabold text-yellow-300">
          {index + 1}
        </div>
        {index < milestones.length - 1 && (
          <div className="my-1 w-px flex-1 border-l-2 border-dashed border-yellow-300/30" />
        )}
      </div>

      {/* Right: content */}
      <div className={`pb-8 ${index === milestones.length - 1 ? "pb-0" : ""}`}>
        {milestone.tag && (
          <span className="mb-2 inline-flex rounded-full bg-yellow-300 px-3 py-1 text-xs font-bold text-black">
            → {milestone.tag}
          </span>
        )}
        <p className="text-xs font-bold uppercase tracking-widest text-yellow-300">
          {milestone.label}
        </p>
        <h3 className="mt-1 font-syne text-lg font-bold text-white">
          {milestone.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
          {milestone.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function Journey() {
  const lineRef = useRef(null);
  const lineInView = useInView(lineRef, { once: true, margin: "-100px" });

  return (
    <section className="bg-[#151515] py-14 md:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionIntro
          label="Journey"
          title="Six Months Can Change Your Direction."
          highlight="Six"
          align="center"
        />

        {/* Desktop: alternating timeline */}
        <div ref={lineRef} className="relative hidden md:block">
          {/* Center vertical line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-zinc-800" />
          <motion.div
            className="absolute left-1/2 top-0 w-px -translate-x-1/2 origin-top bg-yellow-300/40"
            initial={{ scaleY: 0 }}
            animate={lineInView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            style={{ height: "100%" }}
          />

          <div className="flex flex-col gap-14">
            {milestones.map((m, i) => (
              <MilestoneCard
                key={m.label}
                milestone={m}
                index={i}
                side={i % 2 === 0 ? "left" : "right"}
              />
            ))}
          </div>
        </div>

        {/* Mobile: vertical list */}
        <div className="relative flex flex-col gap-0 md:hidden">
          {milestones.map((m, i) => (
            <MobileMilestone key={m.label} milestone={m} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
