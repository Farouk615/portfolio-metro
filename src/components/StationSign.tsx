"use client";
import { motion } from "motion/react";
import { LineBullet } from "./LineBullet";

/** A big station name sign that swings in. */
export function StationSign({ name, lineId, color, sub }: { name: string; lineId: string; color: string; sub: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, rotateX: -70, y: -20 }}
      animate={{ opacity: 1, rotateX: 0, y: 0 }}
      transition={{ type: "spring", stiffness: 120, damping: 12 }}
      style={{ transformOrigin: "top center", transformPerspective: 900 }}
    >
      <div className="flex items-center gap-4 rounded-[1.5rem] bg-board px-6 py-5 text-paper sm:px-8 sm:py-7">
        <LineBullet id={lineId} color={color} size={48} />
        <div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">{name}</h1>
          <p className="mt-1 text-sm text-paper/60">{sub}</p>
        </div>
      </div>
      <div className="h-2 rounded-b-xl" style={{ background: color }} />
    </motion.div>
  );
}
