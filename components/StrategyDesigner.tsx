"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { campaigns, posts } from "@/lib/mock-data";
import { classNames, formatShortDate } from "@/lib/utils";
import type { ContentPillar } from "@/lib/types";

const availablePillars: ContentPillar[] = [
  "Wellness Education",
  "Patient Stories",
  "Doctor Insights",
  "Community Initiatives",
  "Product Launches"
];

const channelLibrary = ["Instagram", "Facebook", "LinkedIn", "YouTube", "Twitter", "WhatsApp"];

const toneOptions = [
  { label: "Trustworthy & Warm", description: "Primary care compass with empathy" },
  { label: "Expert & Insightful", description: "Doctor-led knowledge, rooted in Bharat" },
  { label: "Grassroots & Celebratory", description: "Spotlight communities & patient voices" }
];

export function StrategyDesigner() {
  const [selectedTone, setSelectedTone] = useState(toneOptions[0].label);
  const [selectedChannels, setSelectedChannels] = useState<string[]>(["Instagram", "LinkedIn"]);
  const [pillarBudget, setPillarBudget] = useState<Record<ContentPillar, number>>({
    "Wellness Education": 28,
    "Patient Stories": 22,
    "Doctor Insights": 20,
    "Community Initiatives": 18,
    "Product Launches": 12
  });

  const liveCampaigns = useMemo(() => campaigns.filter((c) => c.status !== "Completed"), []);
  const channelLoads = useMemo(() => {
    const load = selectedChannels.reduce<Record<string, number>>((acc, channel) => {
      acc[channel] = posts.filter((post) => post.platform === channel).length;
      return acc;
    }, {});
    return load;
  }, [selectedChannels]);

  const updateChannelSelection = (channel: string) => {
    setSelectedChannels((prev) =>
      prev.includes(channel) ? prev.filter((item) => item !== channel) : [...prev, channel]
    );
  };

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
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Brand brain</p>
          <h2 className="font-display text-2xl text-white">Strategy designer</h2>
        </div>
        <button className="rounded-full border border-accent/50 bg-accent/20 px-4 py-2 text-sm font-semibold text-accent hover:bg-accent/30">
          Export launch blueprint
        </button>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr,1fr]">
        <div className="space-y-6">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm font-semibold text-white/80">Tone orchestration</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {toneOptions.map((tone) => (
                <button
                  key={tone.label}
                  onClick={() => setSelectedTone(tone.label)}
                  className={classNames(
                    "rounded-2xl border p-3 text-left transition",
                    selectedTone === tone.label
                      ? "border-brand-400 bg-brand-500/20 text-brand-100"
                      : "border-white/10 bg-black/40 text-white/70 hover:border-brand-400/30 hover:bg-brand-500/10"
                  )}
                >
                  <p className="font-semibold">{tone.label}</p>
                  <p className="text-xs text-white/60">{tone.description}</p>
                </button>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm font-semibold text-white/80">Channel choreography</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {channelLibrary.map((channel) => (
                <button
                  key={channel}
                  onClick={() => updateChannelSelection(channel)}
                  className={classNames(
                    "rounded-full border px-4 py-2 text-xs",
                    selectedChannels.includes(channel)
                      ? "border-emerald-400 bg-emerald-500/20 text-emerald-100"
                      : "border-white/10 bg-black/30 text-white/60 hover:border-emerald-400/40 hover:bg-emerald-500/10 hover:text-emerald-100"
                  )}
                >
                  {channel}
                </button>
              ))}
            </div>
            <div className="mt-4 space-y-2 text-xs text-white/60">
              {Object.entries(channelLoads).map(([channel, load]) => (
                <div key={channel} className="flex items-center justify-between">
                  <p>{channel}</p>
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-36 rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-emerald-400"
                        style={{ width: `${Math.min(load * 25, 100)}%` }}
                      />
                    </div>
                    <span>{load} assets</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="space-y-5">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm font-semibold text-white/80">Pillar allocation (30-day grid)</p>
            <div className="mt-4 space-y-3 text-xs text-white/70">
              {availablePillars.map((pillar) => (
                <div key={pillar} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <p>{pillar}</p>
                    <span>{pillarBudget[pillar]}%</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={50}
                    value={pillarBudget[pillar]}
                    onChange={(event) =>
                      setPillarBudget((prev) => ({
                        ...prev,
                        [pillar]: Number(event.target.value)
                      }))
                    }
                    className="w-full accent-brand-400"
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-xs text-white/70">
            <p className="text-sm font-semibold text-white/80">Mission tracker</p>
            <ul className="mt-3 space-y-3">
              {liveCampaigns.map((campaign) => (
                <li
                  key={campaign.id}
                  className="rounded-xl border border-white/10 bg-black/40 p-3 text-white/70"
                >
                  <div className="flex items-center justify-between text-sm text-white/80">
                    <p>{campaign.name}</p>
                    <span className="rounded-full bg-brand-500/20 px-3 py-1 text-xs">
                      {campaign.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-white/60">{campaign.objective}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <span>Launch · {formatShortDate(campaign.start)}</span>
                    <span>Wrap · {formatShortDate(campaign.end)}</span>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-4 rounded-xl border border-brand-400/40 bg-brand-500/10 p-3 text-xs text-brand-100">
              Agent blueprint ready. Deploy &ldquo;{selectedTone}&rdquo; tone for {selectedChannels.length} active
              channels. Amplify {availablePillars.sort((a, b) => pillarBudget[b] - pillarBudget[a])[0]} pillar to lead
              the next burst.
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
