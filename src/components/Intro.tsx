"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { profile, lines } from "@/lib/data";
import { LineBullet } from "./LineBullet";

const ringColors = Object.values(lines).map((l) => l.color);

/** Round portrait wrapped in three metro-line rings that draw themselves in. */
function Portrait() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 110, damping: 16, delay: 0.2 }}
      className="relative order-first mx-auto aspect-square w-56 sm:w-72 md:order-none md:w-full md:max-w-[340px]"
    >
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden>
        {ringColors.map((c, i) => (
          <motion.circle
            key={c}
            cx="100" cy="100" r={96 - i * 7}
            fill="none" stroke={c} strokeWidth="3.5" strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 0.72 - i * 0.14 }}
            transition={{ duration: 1.4, delay: 0.4 + i * 0.18, ease: [0.22, 1, 0.36, 1] }}
            style={{ rotate: i * 70, transformOrigin: "100px 100px" }}
          />
        ))}
      </svg>
      <div className="absolute inset-[16%] overflow-hidden rounded-full border-[5px] border-card shadow-[0_24px_60px_-24px_rgba(29,27,34,0.55)]">
        <Image src="/farouk.jpg" alt="Portrait of Mohamed Farouk Ayadi" fill priority sizes="(min-width: 768px) 240px, 200px" className="object-cover" />
      </div>
      <motion.span
        initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }}
        className="absolute bottom-[8%] right-[2%] flex items-center gap-1.5 rounded-full bg-board px-3 py-1.5 text-xs font-medium text-paper shadow-lg"
      >
        <span className="pulse-dot h-2 w-2 rounded-full bg-amber text-amber" aria-hidden /> Open to work
      </motion.span>
    </motion.div>
  );
}

export function Intro() {
  const word = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } };
  return (
    <div className="grid items-center gap-10 md:grid-cols-[1.5fr_1fr]">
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
        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mt-6 max-w-xl text-lg text-muted">
          {profile.intro}
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mt-6 flex flex-wrap gap-3">
          <Link href="/work" className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-transform hover:-translate-y-0.5">See departures</Link>
          <Link href="/contact" className="rounded-full border-2 border-ink px-5 py-2.5 text-sm font-semibold transition-transform hover:-translate-y-0.5">Contact</Link>
        </motion.div>
      </div>
      <Portrait />
    </div>
  );
}
