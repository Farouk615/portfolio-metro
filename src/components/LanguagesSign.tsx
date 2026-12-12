"use client";
import { motion } from "motion/react";

const langs = [
  { name: "English", level: "Fluent", line: "Next stop: your team.", color: "#13a39a" },
  { name: "Français", level: "Courant", line: "Prochain arrêt : votre équipe.", color: "#7b61ff" },
];

/** Languages shown as a bilingual station announcement board. */
export function LanguagesSign() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {langs.map((l, i) => (
        <motion.div key={l.name}
          initial={{ opacity: 0, rotateX: -60, y: -10 }} whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ type: "spring", stiffness: 120, damping: 14, delay: i * 0.12 }}
          style={{ transformOrigin: "top center", transformPerspective: 900 }}
          className="overflow-hidden rounded-[1.5rem] bg-board text-paper"
        >
          <div className="flex items-center justify-between px-6 pt-5">
            <span className="font-display text-2xl font-bold">{l.name}</span>
            <span className="rounded-full px-3 py-1 text-xs font-semibold text-white" style={{ background: l.color }}>{l.level}</span>
          </div>
          <p className="px-6 pb-5 pt-2 font-mono text-sm text-amber">{l.line}</p>
          <div className="h-1.5" style={{ background: l.color }} />
        </motion.div>
      ))}
    </div>
  );
}
