import { useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import * as Accordion from "@radix-ui/react-accordion";
import * as Tabs from "@radix-ui/react-tabs";
import { Check, ChevronDown, Target } from "lucide-react";
import Button from "../../components/common/Button";
import CharHeadline from "../../components/ui/CharHeadline";
import SectionIntro from "../../components/ui/SectionIntro";
import Table from "../../components/ui/Table";
import ToolsTicker from "../../components/sections/ToolsTicker";
import { useEnroll } from "../../context/EnrollContext";
import {
  programData,
  foundationCurriculum,
  advancedCurriculum,
} from "../../data/programData";
import WordHeadline from "../../components/ui/WordHeadline";

function InfoColumn({ title, items, dir }) {
  return (
    <motion.div
      className="rounded-2xl sm:rounded-3xl border border-zinc-700/60 bg-[#111111] p-6 sm:p-8"
      initial={{ opacity: 0, x: dir === "left" ? -60 : 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
    >
      <h3 className="font-syne text-2xl sm:text-3xl font-bold text-white">
        {title}
      </h3>
      <div className="mt-5 sm:mt-6 space-y-3 sm:space-y-4">
        {items.map((i) => (
          <p key={i} className="flex gap-3 text-sm sm:text-base text-zinc-300">
            <Check className="shrink-0 text-yellow-300 mt-0.5" size={16} />
            {i}
          </p>
        ))}
      </div>
    </motion.div>
  );
}

function Curriculum({ groups }) {
  return (
    <Accordion.Root
      type="single"
      collapsible
      defaultValue="0"
      className="space-y-3 sm:space-y-4"
    >
      {groups.map((g, i) => (
        <Accordion.Item
          key={g[0]}
          value={`${i}`}
          className="overflow-hidden rounded-2xl sm:rounded-3xl border border-zinc-700/60 bg-[#1a1a1a]"
        >
          <Accordion.Trigger className="flex w-full items-center justify-between p-4 sm:p-6 text-left font-syne text-lg sm:text-2xl font-bold text-white">
            <span>{g[0]}</span>
            <ChevronDown className="shrink-0 transition-transform duration-200 [[data-state=open]_&]:rotate-180" />
          </Accordion.Trigger>
          <Accordion.Content asChild>
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              className="px-4 sm:px-6 pb-4 sm:pb-6"
            >
              <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2">
                {g[1].map((w, idx) => (
                  <motion.div
                    key={w[0]}
                    className="group relative rounded-xl sm:rounded-2xl border border-zinc-700/60 bg-[#111111] p-4 sm:p-5 hover:border-yellow-300"
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.08 }}
                  >
                    <span className="rounded-full bg-yellow-300 px-3 py-1 text-xs font-bold text-black">
                      {w[0]}
                    </span>
                    <h4 className="mt-3 sm:mt-4 font-syne text-lg sm:text-xl font-bold text-white">
                      {w[1]}
                    </h4>
                    <p className="mt-2 text-sm text-zinc-400">{w[2]}</p>
                    <span className="mt-3 sm:mt-4 inline-flex rounded-full border border-zinc-700 px-3 py-1 text-xs text-zinc-300">
                      {w[3]}
                    </span>
                  </motion.div>
                ))}
              </div>
              {g[2] && (
                <p className="mt-4 sm:mt-5 border-l-4 border-yellow-300 pl-4 text-sm sm:text-base text-zinc-300">
                  {g[2]}
                </p>
              )}
            </motion.div>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}

function Outcomes({ advanced }) {
  const items = advanced
    ? [
        [
          "Senior Track",
          "Specialist role readiness",
          "Prepare for deeper marketing ownership through a focused specialisation portfolio.",
        ],
      ]
    : [
        [
          "Pathway A",
          "Placement through hiring partner network",
          "Present your portfolio to the hiring network and relevant brand partners.",
        ],
        [
          "Pathway B",
          "Freelance launch",
          "Use TVI business development support to shape services, outreach, proposals, and first client conversations.",
        ],
        [
          "Pathway C",
          "TVI Founders Office",
          "Top 2 students per cohort may be offered a 12-month paid role inside The Viral Ideas.",
        ],
      ];
  return (
    <section className="bg-[#151515] py-14 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-5">
        <SectionIntro
          label="Outcomes"
          title="What This Opens Up."
          highlight="Opens"
        />
        <div
          className={`grid gap-4 sm:gap-6 ${advanced ? "md:grid-cols-1" : "grid-cols-1 sm:grid-cols-3"}`}
        >
          {items.map((o, i) => (
            <motion.div
              key={o[0]}
              className="rounded-2xl sm:rounded-3xl border border-zinc-700/60 bg-[#111111] p-5 sm:p-7"
              initial={{ opacity: 0, y: 40, scale: 0.93 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
            >
              <div className="mb-4 sm:mb-5 inline-flex rounded-xl sm:rounded-2xl bg-yellow-300 p-2.5 sm:p-3 text-black">
                <Target size={18} />
              </div>
              <p className="font-bold text-yellow-300">{o[0]}</p>
              <h3 className="mt-2 font-syne text-xl sm:text-2xl font-bold text-white">
                {o[1]}
              </h3>
              <p className="mt-2 sm:mt-3 text-sm sm:text-base text-zinc-400">
                {o[2]}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TimelineSteps({ color }) {
  const steps = ["Application", "Admissions Call", "Campus Review", "Offer"];
  return (
    <>
      {/* Desktop horizontal */}
      <div className="relative hidden md:grid md:grid-cols-4 gap-6">
        <motion.div
          className="absolute left-0 top-5 h-px bg-yellow-300"
          initial={{ width: 0 }}
          whileInView={{ width: "100%" }}
          viewport={{ once: true }}
        />
        {steps.map((s, i) => (
          <motion.div
            key={s}
            className="relative"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-full font-bold ${color === "yellow" ? "bg-yellow-300 text-black" : "bg-violet-700 text-white"}`}
            >
              {i + 1}
            </div>
            <h4 className="mt-4 font-syne text-xl font-bold text-white">{s}</h4>
          </motion.div>
        ))}
      </div>

      {/* Mobile vertical */}
      <div className="flex flex-col gap-0 md:hidden">
        {steps.map((s, i) => (
          <motion.div
            key={s}
            className="flex gap-4"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="flex flex-col items-center">
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${color === "yellow" ? "bg-yellow-300 text-black" : "bg-violet-700 text-white"}`}
              >
                {i + 1}
              </div>
              {i < steps.length - 1 && (
                <div className="w-px flex-1 bg-yellow-300/30 my-1" />
              )}
            </div>
            <div className={`pb-6 ${i === steps.length - 1 ? "pb-0" : ""}`}>
              <h4 className="font-syne text-lg font-bold text-white pt-1">
                {s}
              </h4>
            </div>
          </motion.div>
        ))}
      </div>
    </>
  );
}

export default function ProgramDetail() {
  const { id } = useParams();
  const key = id === "advanced" ? "advanced" : "foundation";
  const data = programData[key];
  const { openEnroll } = useEnroll();
  const [track, setTrack] = useState("Performance Marketing");
  const curriculum =
    key === "foundation" ? foundationCurriculum : advancedCurriculum[track];

  return (
    <main>
      {/* Hero */}
      <section className="relative flex min-h-[70vh] sm:min-h-screen items-center overflow-hidden bg-[#0f0f0f] pt-16 sm:pt-24">
        <motion.div
          className="absolute right-0 top-0 h-full w-full bg-cover bg-center md:w-1/2"
          style={{
            backgroundImage: `linear-gradient(90deg,#0f0f0f,rgba(15,15,15,.2)),url(${data.image})`,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-5 py-10 sm:py-0">
          <motion.span
            className={`inline-flex rounded-full px-3 sm:px-4 py-1.5 sm:py-2 text-xs font-bold ${key === "foundation" ? "bg-yellow-300 text-black" : "bg-violet-700 text-yellow-100"}`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {data.badge}
          </motion.span>
          <WordHeadline
            text={data.name}
            highlight=""
            className="mt-4 sm:mt-6 max-w-5xl text-3xl sm:text-5xl md:text-7xl leading-[0.95]"
            stagger={0.12}
          />
          <motion.div
            className="mt-4 sm:mt-6 flex flex-wrap gap-2"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            {data.meta.map((m) => (
              <span
                key={m}
                className="rounded-full border border-zinc-700/60 bg-[#111111]/60 px-3 py-1 text-xs sm:text-sm text-zinc-200"
              >
                {m}
              </span>
            ))}
          </motion.div>
          <Button
            className="mt-6 sm:mt-8"
            onClick={() => openEnroll(data.program)}
          >
            Apply Now
          </Button>
        </div>
      </section>

      {/* Who it's for + Graduate as */}
      <section className="bg-[#151515] py-14 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-5 sm:gap-8 px-4 sm:px-5 grid-cols-1 md:grid-cols-2">
          <InfoColumn title="Who This Is For" items={data.suited} dir="left" />
          <InfoColumn
            title="What You Graduate As"
            items={data.graduate}
            dir="right"
          />
        </div>
      </section>

      {/* Curriculum — sticky left + scrolling right on desktop */}
      <section className="bg-[#0f0f0f] py-14 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-5">
          {/* Mobile/tablet: normal layout */}
          <div className="block lg:hidden">
            <SectionIntro
              label="Curriculum"
              title="The Full Curriculum."
              highlight="Full"
            />
            {key === "advanced" && (
              <Tabs.Root
                value={track}
                onValueChange={setTrack}
                className="mb-5 sm:mb-6"
              >
                <Tabs.List className="flex flex-wrap gap-2 sm:gap-3">
                  {Object.keys(advancedCurriculum).map((t) => (
                    <Tabs.Trigger
                      key={t}
                      value={t}
                      className="border-b-2 border-transparent px-2 py-2.5 text-sm text-zinc-300 data-[state=active]:border-yellow-300 data-[state=active]:text-yellow-300"
                    >
                      {t}
                    </Tabs.Trigger>
                  ))}
                </Tabs.List>
              </Tabs.Root>
            )}
            <Curriculum groups={curriculum} />
          </div>

          {/* Desktop: sticky left + scrolling right */}
          <div className="hidden lg:flex gap-12 items-start">
            {/* Sticky left sidebar */}
            <div className="w-72 shrink-0 sticky top-28 self-start">
              <span className="inline-flex rounded-full border border-zinc-700 px-3 py-1 text-xs uppercase tracking-widest text-zinc-400">
                Curriculum
              </span>
              <WordHeadline
                text="The Full Curriculum."
                highlight="Full"
                className="mt-4 text-4xl"
              />
              {key === "advanced" && (
                <div className="mt-6 flex flex-col gap-2">
                  <p className="text-xs uppercase tracking-widest text-zinc-500 mb-1">
                    Select Track
                  </p>
                  {Object.keys(advancedCurriculum).map((t) => (
                    <button
                      key={t}
                      onClick={() => setTrack(t)}
                      className={`text-left rounded-xl border px-4 py-2.5 text-sm transition ${track === t ? "border-yellow-300 text-yellow-300 bg-yellow-300/5" : "border-zinc-800 text-zinc-400 hover:border-zinc-600"}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              )}
              <Button
                className="mt-8 w-full"
                onClick={() => openEnroll(data.program)}
              >
                Apply Now
              </Button>
            </div>

            {/* Scrolling right content */}
            <div className="flex-1 min-w-0">
              <Curriculum groups={curriculum} />
            </div>
          </div>
        </div>
      </section>

      <ToolsTicker filtered={data.tools} />
      <Outcomes advanced={key === "advanced"} />

      {/* Admission Details */}
      <section className="bg-[#0f0f0f] py-14 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-5">
          <SectionIntro
            label="Admission Details"
            title="Your Next Steps."
            highlight="Next"
          />
          <TimelineSteps color={key === "foundation" ? "yellow" : "purple"} />
          <Table rows={data.rows} />
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#151515] py-14 md:py-24">
        <motion.div
          className="mx-auto max-w-4xl px-4 sm:px-5 text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring" }}
        >
          <WordHeadline
            text="Ready to Start?"
            highlight="Start"
            className="text-4xl sm:text-5xl md:text-7xl"
          />
          <Button
            className="mt-6 sm:mt-8"
            onClick={() => openEnroll(data.program)}
          >
            Apply Now
          </Button>
        </motion.div>
      </section>
    </main>
  );
}
