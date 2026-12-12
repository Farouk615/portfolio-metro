"use client";
import { motion } from "motion/react";
import type { Accent } from "@/lib/data";

const fill: Record<Accent, string> = {
  coral: "var(--color-coral)", mint: "var(--color-mint)", lavender: "var(--color-lavender)",
  butter: "var(--color-butter)", sky: "var(--color-sky)",
};
const ink = "var(--color-ink)";
const paper = "var(--color-paper)";

function Draw({ d, delay = 0, w = 3, color = ink }: { d: string; delay?: number; w?: number; color?: string }) {
  return (
    <motion.path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round"
      initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
      transition={{ duration: 1.1, delay, ease: "easeInOut" }} />
  );
}

function Pop({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.g initial={{ scale: 0, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 260, damping: 14, delay }} style={{ transformBox: "fill-box", transformOrigin: "center" }}>
      {children}
    </motion.g>
  );
}

/** Simple hand-made illustrations used instead of client screenshots. */
export function ProjectArt({ slug, accent, className }: { slug: string; accent: Accent; className?: string }) {
  const a = fill[accent];
  const common = { viewBox: "0 0 240 160", className, role: "img" as const };
  switch (slug) {
    case "smart-courses":
      return (
        <svg {...common} aria-label="Illustration of an online course with a calendar">
          <rect x="30" y="30" width="120" height="90" rx="14" fill={paper} stroke={ink} strokeWidth="3" />
          <rect x="30" y="30" width="120" height="22" rx="11" fill={a} stroke={ink} strokeWidth="3" />
          <Draw d="M48 72 H128" delay={0.2} /><Draw d="M48 88 H112" delay={0.35} /><Draw d="M48 104 H96" delay={0.5} />
          <Pop delay={0.6}>
            <rect x="148" y="70" width="62" height="58" rx="12" fill={paper} stroke={ink} strokeWidth="3" />
            <path d="M148 88 H210" stroke={ink} strokeWidth="3" />
            <circle cx="165" cy="104" r="4" fill={ink} /><circle cx="179" cy="104" r="4" fill={a} stroke={ink} strokeWidth="2" /><circle cx="193" cy="104" r="4" fill={ink} />
          </Pop>
          <Pop delay={0.9}><path d="M170 24 l14 -8 l14 8 l-14 8 z" fill={a} stroke={ink} strokeWidth="3" strokeLinejoin="round" /></Pop>
        </svg>
      );
    case "knowrisk":
      return (
        <svg {...common} aria-label="Illustration of a phone showing a heartbeat line">
          <rect x="78" y="14" width="84" height="134" rx="18" fill={paper} stroke={ink} strokeWidth="3" />
          <rect x="88" y="34" width="64" height="70" rx="10" fill={a} opacity="0.35" />
          <Draw d="M90 72 H104 L110 56 L118 90 L126 64 L132 72 H150" delay={0.2} w={3.5} />
          <Pop delay={0.8}><circle cx="120" cy="126" r="9" fill={a} stroke={ink} strokeWidth="3" /></Pop>
          <Pop delay={1}><path d="M196 46 c-8 -12 -26 -4 -16 10 l16 14 l16 -14 c10 -14 -8 -22 -16 -10z" fill="var(--color-coral)" stroke={ink} strokeWidth="3" /></Pop>
          <Pop delay={1.15}><circle cx="44" cy="104" r="16" fill={paper} stroke={ink} strokeWidth="3" /><path d="M44 96 v8 l6 4" stroke={ink} strokeWidth="3" fill="none" strokeLinecap="round" /></Pop>
        </svg>
      );
    case "hospital-analytics":
      return (
        <svg {...common} aria-label="Illustration of an analytics dashboard">
          <rect x="22" y="20" width="196" height="120" rx="16" fill={paper} stroke={ink} strokeWidth="3" />
          {[0, 1, 2, 3].map((i) => (
            <motion.rect key={i} x={46 + i * 26} width="16" rx="5" fill={i === 2 ? "var(--color-coral)" : a} stroke={ink} strokeWidth="2.5"
              initial={{ height: 0, y: 118 }} whileInView={{ height: [40, 62, 30, 52][i], y: 118 - [40, 62, 30, 52][i] }} viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 120, damping: 14, delay: 0.2 + i * 0.1 }} />
          ))}
          <Draw d="M152 96 L166 80 L178 88 L198 58" delay={0.5} />
          <Pop delay={0.9}><circle cx="198" cy="58" r="6" fill="var(--color-mint)" stroke={ink} strokeWidth="2.5" /></Pop>
          <Pop delay={1}><path d="M172 30 h12 v-0 M178 24 v12" stroke={ink} strokeWidth="3" strokeLinecap="round" /></Pop>
        </svg>
      );
    case "hays-hr":
      return (
        <svg {...common} aria-label="Illustration of team members with access badges">
          {[0, 1, 2].map((i) => (
            <Pop key={i} delay={0.15 + i * 0.15}>
              <circle cx={64 + i * 56} cy={60} r="18" fill={i === 1 ? a : paper} stroke={ink} strokeWidth="3" />
              <path d={`M${38 + i * 56} 118 c0 -26 52 -26 52 0`} fill={i === 1 ? a : paper} stroke={ink} strokeWidth="3" />
            </Pop>
          ))}
          <Pop delay={0.8}><rect x="150" y="96" width="60" height="38" rx="10" fill="var(--color-butter)" stroke={ink} strokeWidth="3" /></Pop>
          <Draw d="M162 115 l8 8 l18 -16" delay={1} />
        </svg>
      );
    case "football-career-quiz":
      return (
        <svg {...common} aria-label="Illustration of a football and a phone showing a quiz clue">
          <rect x="120" y="18" width="78" height="128" rx="16" fill={paper} stroke={ink} strokeWidth="3" />
          <Draw d="M134 44 H184" delay={0.2} w={2.5} />
          <Pop delay={0.35}><rect x="134" y="56" width="50" height="16" rx="8" fill={a} stroke={ink} strokeWidth="2.5" /></Pop>
          <Pop delay={0.5}><rect x="134" y="80" width="50" height="16" rx="8" fill={a} stroke={ink} strokeWidth="2.5" opacity="0.6" /></Pop>
          <Pop delay={0.65}><rect x="134" y="104" width="50" height="16" rx="8" fill={paper} stroke={ink} strokeWidth="2.5" strokeDasharray="4 4" /></Pop>
          <Pop delay={0.9}>
            <circle cx="70" cy="96" r="34" fill={paper} stroke={ink} strokeWidth="3" />
            <path d="M70 80 l12 9 -5 14 h-14 l-5 -14 z" fill={ink} />
            <path d="M70 80 V64 M82 89 l15 -6 M77 103 l9 13 M63 103 l-9 13 M58 89 l-15 -6" stroke={ink} strokeWidth="2.5" strokeLinecap="round" />
          </Pop>
          <Pop delay={1.1}><text x="96" y="44" fontSize="26" fontWeight="800" fill="var(--color-coral)" fontFamily="var(--font-display)">?</text></Pop>
        </svg>
      );
    default:
      return (
        <svg {...common} aria-label="Illustration of stacked inventory boxes and a receipt">
          <Pop delay={0.1}><rect x="40" y="86" width="56" height="48" rx="8" fill={a} stroke={ink} strokeWidth="3" /></Pop>
          <Pop delay={0.25}><rect x="100" y="86" width="56" height="48" rx="8" fill={paper} stroke={ink} strokeWidth="3" /></Pop>
          <Pop delay={0.4}><rect x="70" y="36" width="56" height="48" rx="8" fill="var(--color-lavender)" stroke={ink} strokeWidth="3" /></Pop>
          <Draw d="M98 36 v14 M40 110 h56 M100 110 h56" delay={0.6} w={2.5} />
          <Pop delay={0.7}>
            <path d="M172 30 h44 v100 l-7 -6 l-7 6 l-8 -6 l-7 6 l-7 -6 l-8 6z" fill={paper} stroke={ink} strokeWidth="3" strokeLinejoin="round" />
          </Pop>
          <Draw d="M182 52 H206 M182 68 H200 M182 84 H206" delay={0.9} w={2.5} />
        </svg>
      );
  }
}
