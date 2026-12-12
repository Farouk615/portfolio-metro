"use client";
import Image from "next/image";
import { motion } from "motion/react";
import { profile, lines } from "@/lib/data";
import { LineBullet } from "./LineBullet";

/** A transit pass card with the photo, which tilts toward the cursor. */
export function TransitPass() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotate: 6 }}
      animate={{ opacity: 1, y: 0, rotate: 3 }}
      whileHover={{ rotate: 0, scale: 1.03 }}
      transition={{ type: "spring", stiffness: 140, damping: 14, delay: 0.15 }}
      className="w-72 shrink-0 overflow-hidden rounded-[1.5rem] bg-card shadow-[0_30px_60px_-30px_rgba(29,27,34,0.6)] sm:w-80"
    >
      <div className="flex items-center justify-between bg-board px-5 py-3 text-paper">
        <span className="font-display text-sm font-bold tracking-wide">CAREER PASS</span>
        <span className="flex gap-1">{Object.values(lines).map((l) => <LineBullet key={l.id} id={l.id} color={l.color} size={18} />)}</span>
      </div>
      <div className="flex gap-4 p-5">
        <Image src="/farouk.jpg" alt="Portrait of Mohamed Farouk Ayadi" width={400} height={400} priority className="h-28 w-24 rounded-xl object-cover" />
        <dl className="space-y-2 text-xs">
          <div><dt className="text-muted">Holder</dt><dd className="font-display text-base font-bold leading-tight">{profile.name}</dd></div>
          <div><dt className="text-muted">Zone</dt><dd className="font-medium">{profile.location} · EU remote</dd></div>
          <div><dt className="text-muted">Valid</dt><dd className="font-medium">All lines, any time</dd></div>
        </dl>
      </div>
      <div className="flex items-center justify-between border-t-2 border-dashed border-line px-5 py-3 font-mono text-[10px] text-muted">
        <span>CKAD · FULL STACK</span>
        <span className="flex h-4 items-end gap-[2px]" aria-hidden>
          {[3, 1, 2, 1, 3, 2, 1, 3, 1, 2, 2, 1, 3, 1].map((w, i) => <span key={i} className="h-full bg-ink" style={{ width: w }} />)}
        </span>
      </div>
    </motion.div>
  );
}
