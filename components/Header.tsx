"use client";

import { motion } from "framer-motion";
import { CalendarDaysIcon, RocketLaunchIcon } from "@heroicons/react/24/outline";

const heroStats = [
  { label: "Active Channels", value: "7", delta: "+3 new initiatives" },
  { label: "Weekly Reach", value: "4.2M", delta: "+18% vs last week" },
  { label: "Leads Secured", value: "1.3K", delta: "+12 quality clinics" }
];

const gradientClass =
  "bg-gradient-to-r from-brand-400/80 via-brand-500/90 to-accent/80 shadow-card";

export function Header() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/40 p-8 backdrop-blur-xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="space-y-7"
      >
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-200/30 bg-brand-500/10 px-3 py-1 text-sm font-medium text-brand-200">
              <RocketLaunchIcon className="h-4 w-4" />
              Bharat Life Care · Cohesive Social Brain
            </span>
            <h1 className="font-display text-4xl md:text-5xl">
              Agent Ojas: End-to-end social media command for Bharat Life Care
            </h1>
            <p className="text-lg text-slate-300">
              Strategic intelligence, automated production, unified command centre. Aligns Bharat
              Life Care messaging with Bharat&apos;s heartbeat across every channel.
            </p>
          </div>
          <div
            className={`${gradientClass} flex max-w-sm items-center gap-4 rounded-2xl border border-white/10 p-5 text-slate-50`}
          >
            <CalendarDaysIcon className="h-12 w-12 text-white/80" />
            <div>
              <p className="text-sm uppercase tracking-wide text-white/60">
                Today&apos;s Mission
              </p>
              <p className="font-display text-xl">
                Prime Heart Health Revival 2.0 campaign for 6PM launch.
              </p>
            </div>
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-3">
          {heroStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/5 bg-white/[0.03] p-5 shadow-inner"
            >
              <p className="text-sm text-slate-300">{stat.label}</p>
              <p className="font-display text-3xl text-white">{stat.value}</p>
              <p className="text-sm text-accent">{stat.delta}</p>
            </div>
          ))}
        </div>
      </motion.div>
      <div className="pointer-events-none absolute inset-x-10 -bottom-8 h-32 rounded-full bg-brand-500/20 blur-3xl" />
    </section>
  );
}
