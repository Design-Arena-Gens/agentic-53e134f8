"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { tasks, posts } from "@/lib/mock-data";
import { classNames, formatDate } from "@/lib/utils";

const statusLanes = ["Backlog", "In Progress", "Review", "Done"] as const;

const priorityColors: Record<string, string> = {
  High: "text-rose-300 border-rose-300/50 bg-rose-500/10",
  Medium: "text-amber-200 border-amber-200/40 bg-amber-500/10",
  Low: "text-emerald-200 border-emerald-200/40 bg-emerald-500/10"
};

export function TaskBoard() {
  const grouped = useMemo(
    () =>
      statusLanes.map((status) => ({
        status,
        items: tasks
          .filter((task) => task.status === status)
          .map((task) => ({
            ...task,
            linkedPost: posts.find((post) => post.id === task.linkedPostId)
          }))
      })),
    []
  );

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6 }}
      className="rounded-3xl border border-white/10 bg-slate-900/70 p-6"
    >
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Execution control</p>
          <h2 className="font-display text-2xl text-white">Production command board</h2>
        </div>
        <button className="rounded-full border border-emerald-400/40 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-100 hover:bg-emerald-500/20">
          Auto-assign next sprint
        </button>
      </header>
      <div className="mt-6 grid gap-4 lg:grid-cols-4">
        {grouped.map((column) => (
          <div key={column.status} className="space-y-4 rounded-2xl bg-white/5 p-4">
            <div className="flex items-center justify-between text-sm text-white/70">
              <p>{column.status}</p>
              <span className="rounded-full bg-black/30 px-2 py-1 text-xs">
                {column.items.length}
              </span>
            </div>
            <div className="space-y-4">
              {column.items.map((task) => (
                <motion.div
                  key={task.id}
                  whileHover={{ translateY: -4 }}
                  className="space-y-3 rounded-2xl border border-white/10 bg-black/40 p-4"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-white/90">{task.title}</p>
                    <span
                      className={classNames(
                        "rounded-full border px-2 py-1 text-xs",
                        priorityColors[task.priority]
                      )}
                    >
                      {task.priority}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-white/60">
                    <span>Owner · {task.assignee}</span>
                    <span>Due · {formatDate(task.due)}</span>
                  </div>
                  {task.linkedPost && (
                    <div className="rounded-xl border border-indigo-400/30 bg-indigo-500/10 p-3 text-xs text-indigo-100">
                      <p className="font-semibold">Linked asset</p>
                      <p className="line-clamp-2">{task.linkedPost.caption}</p>
                    </div>
                  )}
                  <button className="w-full rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/70 hover:border-emerald-400/60 hover:bg-emerald-500/10">
                    Move to next stage
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
