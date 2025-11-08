"use client";

import { BoltIcon } from "@heroicons/react/24/outline";
import { motion } from "framer-motion";
import { generateAgentSummary } from "@/lib/ai";
import { campaigns, posts, tasks } from "@/lib/mock-data";

const summary = generateAgentSummary(campaigns, tasks, posts);

export function AgentSummary() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className="relative overflow-hidden rounded-3xl border border-brand-500/30 bg-brand-500/10 p-6 text-sm text-brand-50 shadow-card"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-white/15 p-2 text-white">
            <BoltIcon className="h-5 w-5" />
          </span>
          <div>
            <p className="text-xs uppercase tracking-widest text-white/60">Agent Sync</p>
            <p className="font-display text-xl text-white">{summary.greeting}</p>
          </div>
        </div>
        <div className="flex items-end gap-3">
          <div className="text-right">
            <p className="text-xs uppercase text-white/60">Momentum Score</p>
            <p className="font-display text-4xl text-white">{summary.momentumScore}</p>
          </div>
          <div className="h-14 w-14 rounded-full border border-white/30 bg-white/10">
            <div
              className="h-full rounded-full bg-accent"
              style={{ clipPath: `inset(${100 - summary.momentumScore}% 0 0 0)` }}
            />
          </div>
        </div>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {summary.focus.map((item) => (
          <div key={item} className="rounded-2xl bg-white/10 px-4 py-3 text-sm text-white/90">
            {item}
          </div>
        ))}
        <div className="md:col-span-2 xl:col-span-3 rounded-2xl bg-brand-700/40 px-4 py-4 text-sm text-brand-50">
          <p className="font-semibold tracking-wide text-brand-100">Cadence Intel</p>
          <p className="mt-1 text-brand-50/90">{summary.cadenceInsight}</p>
        </div>
      </div>
      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
    </motion.section>
  );
}
