"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { profile, lines } from "@/lib/data";
import { LineBullet } from "./LineBullet";

export function Intro() {
  const word = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } };
  return (
    <div className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
      <div>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 text-sm text-muted">
          {Object.values(lines).map((l) => <LineBullet key={l.id} id={l.id} color={l.color} size={20} />)}
          <span className="ml-1">{profile.role} · {profile.badge}</span>
        </motion.p>
        <motion.h1 initial="hidden" animate="show" transition={{ staggerChildren: 0.08 }}
          className="mt-5 font-display text-5xl font-extrabold leading-[0.98] tracking-tight sm:text-7xl">
          {["Farouk's", "career,"].map((w) => (
            <motion.span key={w} variants={word} transition={{ type: "spring", stiffness: 180, damping: 16 }} className="mr-[0.25em] inline-block">{w}</motion.span>
          ))}
          <br />
          {["as", "a", "metro", "map."].map((w) => (
            <motion.span key={w} variants={word} transition={{ type: "spring", stiffness: 180, damping: 16 }} className="mr-[0.25em] inline-block">
              {w === "metro" ? <span className="relative inline-block">metro
                <motion.span className="absolute -bottom-1 left-0 h-[0.14em] w-full origin-left rounded-full bg-tomato"
                  initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.7, duration: 0.6, ease: "easeOut" }} />
              </span> : w}
            </motion.span>
          ))}
        </motion.h1>
      </div>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        <p className="text-lg text-muted">{profile.intro}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/work" className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-transform hover:-translate-y-0.5">See departures</Link>
          <Link href="/contact" className="rounded-full border-2 border-ink px-5 py-2.5 text-sm font-semibold transition-transform hover:-translate-y-0.5">Contact</Link>
        </div>
      </motion.div>
    </div>
  );
}
