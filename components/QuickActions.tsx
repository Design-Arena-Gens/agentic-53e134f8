"use client";

import { motion } from "framer-motion";
import { PaperAirplaneIcon, UserGroupIcon, MegaphoneIcon } from "@heroicons/react/24/outline";

const actions = [
  {
    icon: PaperAirplaneIcon,
    label: "Deploy multi-channel burst",
    description: "Balance tone, auto-generate copy, push to Creator Desk with QA checks.",
    cta: "Launch play"
  },
  {
    icon: UserGroupIcon,
    label: "Influencer affinity scan",
    description: "Agent cross-maps Bharat Life Care values with micro-health influencers.",
    cta: "Run scan"
  },
  {
    icon: MegaphoneIcon,
    label: "Crisis response mode",
    description: "Trigger escalation shield, ready PR scripts & notify CX squad.",
    cta: "Arm failsafe"
  }
];

export function QuickActions() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className="rounded-3xl border border-white/10 bg-gradient-to-r from-brand-500/20 via-brand-700/20 to-indigo-500/20 p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-200">Agent macros</p>
          <h2 className="font-display text-2xl text-white">Rapid launchpad</h2>
        </div>
        <button className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white hover:border-white/40 hover:bg-white/20">
          Customize macros
        </button>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {actions.map((action) => (
          <motion.button
            key={action.label}
            whileHover={{ scale: 1.02 }}
            className="group flex flex-col items-start gap-4 rounded-2xl border border-white/20 bg-black/40 p-5 text-left text-white transition"
          >
            <span className="rounded-full border border-white/20 bg-white/10 p-3 text-white/80 transition group-hover:border-white/40 group-hover:bg-white/20">
              <action.icon className="h-6 w-6" />
            </span>
            <div className="space-y-2">
              <p className="font-semibold text-lg">{action.label}</p>
              <p className="text-sm text-white/70">{action.description}</p>
            </div>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70 transition group-hover:border-white/40 group-hover:bg-white/20">
              {action.cta}
            </span>
          </motion.button>
        ))}
      </div>
    </motion.section>
  );
}
