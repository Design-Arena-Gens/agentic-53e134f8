"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { posts } from "@/lib/mock-data";
import { getPublishingIntel } from "@/lib/ai";

const platformPalette: Record<string, string> = {
  Instagram: "from-pink-500/40 via-purple-500/30 to-indigo-500/30",
  Facebook: "from-blue-500/40 via-blue-600/30 to-indigo-500/30",
  LinkedIn: "from-sky-500/40 via-sky-600/30 to-cyan-500/30",
  YouTube: "from-rose-500/40 via-orange-500/30 to-red-500/30",
  Twitter: "from-cyan-500/40 via-blue-500/30 to-sky-500/30"
};

const formatConfidence = (value: number) => `${Math.round(value)}% cohersion`;

export function ChannelIntel() {
  const intel = useMemo(() => getPublishingIntel(posts), []);

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className="rounded-3xl border border-white/10 bg-slate-900/70 p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Channel intelligence</p>
          <h2 className="font-display text-2xl text-white">Cadence tuning</h2>
        </div>
        <button className="rounded-full border border-brand-400/30 bg-brand-500/10 px-4 py-2 text-sm text-brand-100 hover:border-brand-400/60 hover:bg-brand-500/20">
          Deploy optimisation
        </button>
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {intel.map((item) => (
          <motion.div
            key={item.platform}
            whileHover={{ scale: 1.02 }}
            className="rounded-2xl border border-white/10 bg-white/5 p-4"
          >
            <div
              className={`rounded-xl bg-gradient-to-r ${platformPalette[item.platform] ?? "from-brand-500/30 to-brand-700/30"} p-4 text-white`}
            >
              <div className="flex items-center justify-between text-sm">
                <p className="uppercase tracking-wide">{item.platform}</p>
                <span className="rounded-full bg-black/30 px-3 py-1 text-xs">
                  {formatConfidence(item.confidence)}
                </span>
              </div>
              <p className="mt-3 text-sm text-white/80">{item.recommendation}</p>
            </div>
            <div className="mt-3 rounded-xl border border-white/10 bg-black/40 p-3 text-xs text-white/60">
              <p className="font-semibold text-white/80">Agent Play</p>
              <p>
                Auto-adjust queue timing, update Creator Desk asset briefs, and sync CRM follow-up if
                KPIs shift.
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
