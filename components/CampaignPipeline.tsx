"use client";

import { motion } from "framer-motion";
import { campaigns } from "@/lib/mock-data";
import { classNames } from "@/lib/utils";

const statusPalette: Record<string, string> = {
  Ideation: "border-brand-200/30 bg-brand-500/10 text-brand-100",
  Production: "border-accent/30 bg-accent/10 text-accent",
  Scheduled: "border-emerald-200/30 bg-emerald-500/10 text-emerald-200",
  Live: "border-sky-200/30 bg-sky-500/10 text-sky-200",
  Completed: "border-slate-200/20 bg-slate-500/10 text-slate-200"
};

const statusLaneOrder = ["Ideation", "Production", "Scheduled", "Live", "Completed"];

const lanes = statusLaneOrder.map((status) => ({
  status,
  items: campaigns.filter((campaign) => campaign.status === status)
}));

export function CampaignPipeline() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="rounded-3xl border border-white/10 bg-white/[0.05] p-6"
    >
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Campaign Pipeline</p>
          <h2 className="font-display text-2xl text-white">Operational map</h2>
        </div>
        <button className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:border-brand-400/50 hover:bg-brand-500/20">
          Generate next sprint roadmap
        </button>
      </header>
      <div className="mt-6 grid gap-5 lg:grid-cols-5">
        {lanes.map((lane) => (
          <div key={lane.status} className="space-y-4 rounded-2xl bg-slate-900/60 p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white/80">{lane.status}</h3>
              <span className="rounded-full bg-white/10 px-2 py-1 text-xs text-white/70">
                {lane.items.length}
              </span>
            </div>
            <div className="space-y-4">
              {lane.items.length === 0 && (
                <p className="rounded-xl border border-dashed border-white/10 p-4 text-xs text-white/40">
                  Awaiting agent recommendations.
                </p>
              )}
              {lane.items.map((campaign) => (
                <div
                  key={campaign.id}
                  className={classNames(
                    "space-y-3 rounded-xl border p-4",
                    statusPalette[campaign.status]
                  )}
                >
                  <div>
                    <p className="text-sm font-semibold">{campaign.name}</p>
                    <p className="text-xs text-white/60">{campaign.objective}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs">
                    <span className="rounded-full border border-white/20 bg-white/10 px-2 py-1">
                      {campaign.primaryChannel}
                    </span>
                    {campaign.contentPillars.map((pillar) => (
                      <span
                        key={pillar}
                        className="rounded-full border border-white/20 bg-white/10 px-2 py-1"
                      >
                        {pillar}
                      </span>
                    ))}
                  </div>
                  <ul className="space-y-1 text-xs text-white/70">
                    {campaign.kpis.map((kpi) => (
                      <li key={kpi}>• {kpi}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
