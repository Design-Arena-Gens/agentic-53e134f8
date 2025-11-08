"use client";

import { motion } from "framer-motion";
import { automations } from "@/lib/mock-data";
import { classNames } from "@/lib/utils";

export function AutomationMatrix() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6 }}
      className="rounded-3xl border border-white/10 bg-white/5 p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Automation Railway</p>
          <h2 className="font-display text-2xl text-white">Agent automations</h2>
        </div>
        <button className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 hover:border-emerald-400/50 hover:bg-emerald-500/10">
          Spin up new recipe
        </button>
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {automations.map((automation) => (
          <motion.div
            key={automation.id}
            whileHover={{ scale: 1.01 }}
            className={classNames(
              "rounded-2xl border border-white/10 bg-black/40 p-4 text-sm text-white/70",
              automation.active ? "shadow-inner shadow-brand-500/20" : ""
            )}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs uppercase tracking-wide text-white/50">
                  {automation.channel}
                </p>
                <h3 className="font-semibold text-white">{automation.name}</h3>
              </div>
              <span
                className={classNames(
                  "rounded-full border px-2 py-1 text-xs",
                  automation.active
                    ? "border-emerald-400/40 bg-emerald-500/10 text-emerald-100"
                    : "border-white/20 bg-white/5 text-white/50"
                )}
              >
                {automation.active ? "Active" : "Standby"}
              </span>
            </div>
            <div className="mt-4 space-y-2 text-xs">
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <p className="font-semibold text-white/80">Trigger</p>
                <p>{automation.trigger}</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <p className="font-semibold text-white/80">Action</p>
                <p>{automation.action}</p>
              </div>
            </div>
            <button className="mt-4 w-full rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/70 hover:border-brand-400/60 hover:bg-brand-500/10">
              Optimize recipe with AI
            </button>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
