import { motion } from "framer-motion";

const headers = ["Cohort", "Deadline", "Starts", "Ends"];

export default function Table({ rows }) {
  return (
    <motion.div
      className="mt-10 overflow-hidden rounded-3xl border border-zinc-700/60 bg-[#1a1a1a]"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      {/* Desktop table */}
      <div className="hidden sm:block">
        <div className="grid grid-cols-4 border-b border-zinc-800 px-4 py-3 text-xs uppercase tracking-widest text-zinc-500">
          {headers.map((h) => <span key={h}>{h}</span>)}
        </div>
        {rows.map((r) => (
          <div
            key={r[0]}
            className="grid grid-cols-4 border-b border-zinc-900 px-4 py-4 text-sm text-zinc-300 last:border-b-0"
          >
            <span className="font-bold text-white">
              <i className="mr-2 inline-block h-2 w-2 rounded-full bg-yellow-300" />
              {r[0]}
            </span>
            <span>{r[1]}</span>
            <span>{r[2]}</span>
            <span>{r[3]}</span>
          </div>
        ))}
      </div>

      {/* Mobile card layout */}
      <div className="divide-y divide-zinc-900 sm:hidden">
        {rows.map((r) => (
          <div key={r[0]} className="p-4 space-y-2">
            <div className="flex items-center gap-2">
              <i className="inline-block h-2 w-2 shrink-0 rounded-full bg-yellow-300" />
              <span className="font-syne font-bold text-white text-sm">{r[0]}</span>
            </div>
            <div className="grid grid-cols-3 gap-1 pl-4">
              {headers.slice(1).map((h, idx) => (
                <div key={h}>
                  <p className="text-[10px] uppercase tracking-widest text-zinc-500">{h}</p>
                  <p className="text-xs text-zinc-300 mt-0.5">{r[idx + 1]}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
