"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { posts, campaigns } from "@/lib/mock-data";
import { classNames, formatDate } from "@/lib/utils";
import { recommendPillarIdeas } from "@/lib/ai";

const statusColors: Record<string, string> = {
  Draft: "bg-white/10 border-white/20 text-white/80",
  Review: "bg-amber-500/10 border-amber-400/40 text-amber-200",
  Approved: "bg-emerald-500/10 border-emerald-400/40 text-emerald-200",
  Published: "bg-sky-500/10 border-sky-400/40 text-sky-200"
};

export function ContentCalendar() {
  const enrichedPosts = useMemo(
    () =>
      posts.map((post) => ({
        ...post,
        campaignName: campaigns.find((campaign) => campaign.id === post.campaignId)?.name ?? "—",
        ideas: recommendPillarIdeas(post.pillar)
      })),
    []
  );

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6 }}
      className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-6"
    >
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Publishing Runway</p>
          <h2 className="font-display text-2xl text-white">Unified calendar</h2>
        </div>
        <div className="flex gap-2 text-xs">
          <button className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-white/80 hover:border-brand-400/40 hover:bg-brand-500/10">
            Auto-balance cadence
          </button>
          <button className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-white/80 hover:border-accent/40 hover:bg-accent/10">
            Sync to Creator Desk
          </button>
        </div>
      </header>
      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        {enrichedPosts.map((post) => (
          <motion.div
            key={post.id}
            whileHover={{ scale: 1.01 }}
            className={classNames(
              "flex flex-col justify-between rounded-2xl border p-4 transition",
              statusColors[post.status]
            )}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wide text-white/60">{post.platform}</p>
                  <h3 className="font-semibold text-white">{post.campaignName}</h3>
                </div>
                <span className="rounded-full bg-black/20 px-2 py-1 text-xs text-white/70">
                  {post.assetType}
                </span>
              </div>
              <p className="text-sm text-white/80">{post.caption}</p>
              <div className="flex flex-wrap items-center gap-2 text-xs text-white/60">
                <span className="rounded-full bg-black/30 px-2 py-1">{post.pillar}</span>
                <span className="rounded-full bg-black/30 px-2 py-1">Publish · {formatDate(post.publishAt)}</span>
                <span className="rounded-full bg-black/30 px-2 py-1">Status · {post.status}</span>
              </div>
            </div>
            <div className="mt-4 rounded-xl border border-white/10 bg-black/20 p-3 text-xs text-white/70">
              <p className="font-semibold text-white/80">Agent spark</p>
              <p>{post.aiNotes}</p>
              <p className="mt-2 font-semibold text-white/70">Next moves</p>
              <ul className="mt-1 space-y-1">
                {post.ideas.slice(0, 2).map((idea) => (
                  <li key={idea} className="leading-tight">
                    • {idea}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
