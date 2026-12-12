"use client";
import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { skills } from "@/lib/data";

const zoneColors = ["#f0604d", "#13a39a", "#7b61ff", "#5aa7e6", "#e0a91f", "#1d1b22"];

/** Skills grouped by zone: pick a zone and its tools slide in. */
export function SkillsBoard() {
  const [active, setActive] = useState(0);
  const zone = skills[active];
  const color = zoneColors[active];
  return (
    <div className="overflow-hidden rounded-[2rem] bg-card shadow-[0_24px_60px_-36px_rgba(29,27,34,0.55)]">
      <LayoutGroup>
        <div role="tablist" aria-label="Skill zones" className="flex gap-1 overflow-x-auto border-b border-line p-2 sm:p-3">
          {skills.map((g, i) => (
            <button
              key={g.pool} role="tab" aria-selected={i === active} aria-controls="skill-panel"
              onClick={() => setActive(i)} onMouseEnter={() => setActive(i)}
              className="relative flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium"
            >
              {i === active && (
                <motion.span layoutId="zone-pill" className="absolute inset-0 rounded-full"
                  style={{ background: zoneColors[i] + "1f" }} transition={{ type: "spring", stiffness: 420, damping: 34 }} />
              )}
              <span className="relative flex h-5 w-5 items-center justify-center rounded-md text-[11px] font-bold text-white" style={{ background: zoneColors[i] }}>{i + 1}</span>
              <span className={`relative ${i === active ? "text-ink" : "text-ink/60"}`}>{g.pool}</span>
            </button>
          ))}
        </div>
      </LayoutGroup>
      <div id="skill-panel" role="tabpanel" className="grid gap-6 p-6 sm:p-8 md:grid-cols-[220px_1fr] md:items-center">
        <AnimatePresence mode="wait">
          <motion.div key={zone.pool} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>
            <p className="font-mono text-xs uppercase tracking-widest text-muted">Zone {active + 1}</p>
            <p className="mt-1 font-display text-3xl font-bold" style={{ color }}>{zone.pool}</p>
            <p className="mt-1 text-sm text-muted">{zone.items.length} tools</p>
          </motion.div>
        </AnimatePresence>
        <AnimatePresence mode="wait">
          <motion.ul key={zone.pool} className="flex flex-wrap gap-2.5"
            initial="hidden" animate="show" exit="hidden"
            variants={{ show: { transition: { staggerChildren: 0.04 } }, hidden: {} }}>
            {zone.items.map((s) => (
              <motion.li key={s}
                variants={{ hidden: { opacity: 0, y: 12, scale: 0.92 }, show: { opacity: 1, y: 0, scale: 1 } }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="flex items-center gap-2 rounded-full border-2 bg-paper px-4 py-2 text-[15px] font-medium"
                style={{ borderColor: color + "40" }}
              >
                <span className="h-2 w-2 rounded-full" style={{ background: color }} aria-hidden />{s}
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </div>
  );
}
