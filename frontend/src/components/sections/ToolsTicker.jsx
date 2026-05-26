import { motion } from "framer-motion";
import SectionIntro from "../ui/SectionIntro";

const defaultRows = [
  [
    "ChatGPT",
    "Claude",
    "Gemini",
    "Midjourney",
    "Flux",
    "Ideogram",
    "Runway",
    "ElevenLabs",
    "HeyGen",
    "Pika",
    "Sora",
    "Perplexity",
  ],
  [
    "Canva Pro",
    "Figma",
    "Adobe Photoshop",
    "CapCut",
    "Premiere Pro",
    "DaVinci Resolve",
    "After Effects",
  ],
  [
    "Meta Ads Manager",
    "Google Ads",
    "GA4",
    "SEMrush",
    "Ubersuggest",
    "Looker Studio",
    "Notion",
    "Ahrefs",
    "Screaming Frog",
  ],
];

export default function ToolsTicker({ filtered }) {
  const rows = filtered ? [filtered] : defaultRows;
  return (
    <section className="overflow-hidden bg-[#0f0f0f] py-14 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-5">
        <SectionIntro
          label="Tools"
          title="25+ Tools. One Workflow."
          highlight="25+"
          copy="Students learn tools as part of campaign workflows, not isolated software demos."
        />
      </div>
      <div className="ticker-mask space-y-3 sm:space-y-4">
        {rows.map((r, idx) => (
          <div key={idx} className="flex overflow-hidden">
            <motion.div
              className="flex min-w-max gap-2 sm:gap-3 pr-2 sm:pr-3"
              animate={{ x: idx % 2 ? ["-50%", "0%"] : ["0%", "-50%"] }}
              transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
            >
              {[...r, ...r, ...r].map((t, i) => (
                <span
                  key={`${t}-${i}`}
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-700/60 bg-[#1a1a1a] px-3 sm:px-5 py-2 sm:py-3 text-sm text-zinc-200 whitespace-nowrap"
                >
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full ${idx === 1 ? "bg-violet-500" : idx === 2 ? "bg-zinc-500" : "bg-yellow-300"}`}
                  />
                  {t}
                </span>
              ))}
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
