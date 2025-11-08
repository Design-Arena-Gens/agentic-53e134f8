"use client";

import { motion } from "framer-motion";

const insights = [
  {
    title: "Engagement velocity",
    value: "12.4%",
    delta: "+3.2% vs last 7 days",
    insight: "Instagram Reels & Doctor Insights synergy leading the spike."
  },
  {
    title: "Lead acquisition",
    value: "1,321",
    delta: "+18% qualified consultations",
    insight: "WhatsApp nurture flows driving clinic walk-ins."
  },
  {
    title: "Brand sentiment",
    value: "0.82",
    delta: "Stable, +0.02 from escalations closure",
    insight: "Community camp narratives improving trust in underserved clusters."
  }
];

const heatmapData = [
  { hour: "06", instagram: 32, facebook: 18, linkedin: 8, youtube: 12 },
  { hour: "09", instagram: 45, facebook: 26, linkedin: 54, youtube: 24 },
  { hour: "12", instagram: 38, facebook: 41, linkedin: 30, youtube: 34 },
  { hour: "15", instagram: 50, facebook: 45, linkedin: 26, youtube: 40 },
  { hour: "18", instagram: 68, facebook: 60, linkedin: 24, youtube: 62 },
  { hour: "21", instagram: 72, facebook: 58, linkedin: 16, youtube: 28 }
];

const platforms = ["instagram", "facebook", "linkedin", "youtube"] as const;
const platformColors: Record<(typeof platforms)[number], string> = {
  instagram: "bg-gradient-to-r from-pink-500/70 to-purple-500/70",
  facebook: "bg-gradient-to-r from-blue-500/70 to-blue-700/70",
  linkedin: "bg-gradient-to-r from-sky-500/70 to-cyan-500/70",
  youtube: "bg-gradient-to-r from-red-500/70 to-orange-500/70"
};

export function InsightsPanel() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className="rounded-3xl border border-white/10 bg-white/5 p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Insight cloud</p>
          <h2 className="font-display text-2xl text-white">Health of the ecosystem</h2>
        </div>
        <button className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70 hover:border-brand-400/60 hover:bg-brand-500/20">
          Schedule weekly audit
        </button>
      </div>
      <div className="mt-6 grid gap-5 lg:grid-cols-[1.2fr,1fr]">
        <div className="space-y-4">
          {insights.map((item) => (
            <motion.div
              key={item.title}
              whileHover={{ translateY: -4 }}
              className="rounded-2xl border border-white/10 bg-black/40 p-5"
            >
              <p className="text-xs uppercase tracking-wide text-white/60">{item.title}</p>
              <div className="mt-3 flex items-end justify-between">
                <p className="font-display text-4xl text-white">{item.value}</p>
                <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs text-emerald-100">
                  {item.delta}
                </span>
              </div>
              <p className="mt-3 text-sm text-white/70">{item.insight}</p>
            </motion.div>
          ))}
        </div>
        <div className="rounded-2xl border border-white/10 bg-black/40 p-5 text-white/60">
          <p className="text-sm font-semibold text-white/80">Activation heatmap</p>
          <div className="mt-4 grid grid-cols-[auto,1fr] gap-3 text-xs">
            <div />
            <div className="grid grid-cols-4 gap-2 text-center text-[11px] uppercase tracking-wider text-white/40">
              {platforms.map((platform) => (
                <span key={platform}>{platform}</span>
              ))}
            </div>
            {heatmapData.map((row) => (
              <FragmentRow key={row.hour} row={row} />
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}

function FragmentRow({
  row
}: {
  row: { hour: string; instagram: number; facebook: number; linkedin: number; youtube: number };
}) {
  return (
    <>
      <span className="text-sm text-white/50">{row.hour}:00</span>
      <div className="grid grid-cols-4 gap-2">
        {platforms.map((platform) => {
          const value = row[platform];
          return (
            <div key={platform} className="relative h-14 overflow-hidden rounded-lg border border-white/10">
              <div
                className={`${platformColors[platform]} absolute inset-0`}
                style={{ opacity: Math.max(0.15, value / 100) }}
              />
              <span className="relative flex h-full items-center justify-center text-xs text-white/70">
                {value}
              </span>
            </div>
          );
        })}
      </div>
    </>
  );
}
