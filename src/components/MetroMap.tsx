"use client";
import Link from "next/link";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "motion/react";
import { lines, projects } from "@/lib/data";
import { LineBullet } from "./LineBullet";

type Station = {
  x: number; y: number; name: string; line: keyof typeof lines; label: "above" | "below" | "right";
  slug?: string; kind: "project" | "interchange" | "terminus";
  note: string; when: string;
};

const stations: Station[] = [
  { x: 70, y: 340, name: "Sfax", line: "Spark-IT", label: "below", kind: "terminus", when: "2022",
    note: "Finished a master's in software engineering at ENETCOM and boarded my first line as a full stack developer at Spark-IT." },
  { x: 190, y: 340, name: "Hays France HR", slug: "hays-hr", line: "Spark-IT", label: "above", kind: "project", when: "2022", note: "" },
  { x: 310, y: 340, name: "Stark ERP", slug: "stark-erp", line: "Spark-IT", label: "below", kind: "project", when: "2022 – 2023", note: "" },
  { x: 400, y: 280, name: "Clarrio.ai", line: "Clarrio.ai", label: "below", kind: "interchange", when: "Jul 2023",
    note: "Changed to the healthcare line, working remotely for a Lisbon team building medical IoT software." },
  { x: 500, y: 190, name: "Knowrisk", slug: "knowrisk", line: "Clarrio.ai", label: "above", kind: "project", when: "2023 – 2024", note: "" },
  { x: 620, y: 190, name: "Hospital analytics", slug: "hospital-analytics", line: "Clarrio.ai", label: "above", kind: "project", when: "2023 – 2024", note: "" },
  { x: 700, y: 275, name: "Creativas", line: "Creativas", label: "right", kind: "interchange", when: "Sep 2024",
    note: "Changed to the e-learning line, building a top product on the Atlassian Confluence Marketplace." },
  { x: 830, y: 320, name: "Smart Courses", slug: "smart-courses", line: "Creativas", label: "below", kind: "project", when: "2024 – now", note: "" },
  { x: 950, y: 320, name: "Your team?", line: "Creativas", label: "below", kind: "terminus", when: "Next stop",
    note: "Open to full stack and backend roles, remote or in the EU. This line can be extended." },
];

const segments = [
  { line: "Spark-IT" as const, d: "M70 340 H350 Q400 340 400 290" },
  { line: "Clarrio.ai" as const, d: "M400 290 V280 Q400 190 490 190 H630 Q700 190 700 260" },
  { line: "Creativas" as const, d: "M700 260 V275 Q700 320 745 320 H880" },
];
const fullPath = "M70 340 H350 Q400 340 400 290 V280 Q400 190 490 190 H630 Q700 190 700 260 V275 Q700 320 745 320 H950";

function StationDetail({ s }: { s: Station }) {
  const line = lines[s.line];
  const p = s.slug ? projects.find((x) => x.slug === s.slug)! : null;
  return (
    <motion.div
      key={s.name}
      initial={{ opacity: 0, y: 14, rotateX: -20 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      className="rounded-3xl border border-line bg-card p-6 shadow-[0_20px_50px_-30px_rgba(29,27,34,0.5)]"
    >
      <div className="flex items-center gap-2 text-sm text-muted">
        <LineBullet id={line.id} color={line.color} /> {s.line} line · {s.when}
      </div>
      <h3 className="mt-3 font-display text-3xl font-bold">{p ? p.name : s.name}</h3>
      <p className="mt-2 max-w-xl text-muted">{p ? p.tagline : s.note}</p>
      {p && (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <span className="rounded-2xl px-4 py-2 font-display text-xl font-bold" style={{ background: line.soft }}>
            {p.metrics[0].value} <span className="text-sm font-normal text-ink/70">{p.metrics[0].label}</span>
          </span>
          <Link href={`/work/${p.slug}`} className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper hover:-translate-y-0.5 transition-transform">
            Get off here →
          </Link>
        </div>
      )}
      {s.name === "Your team?" && (
        <Link href="/contact" className="mt-4 inline-block rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper">Extend the line →</Link>
      )}
    </motion.div>
  );
}

export function MetroMap() {
  const wrap = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const reduce = useReducedMotion();
  const [stops, setStops] = useState<number[]>([]);
  const [train, setTrain] = useState({ x: 70, y: 340, a: 0 });
  const [current, setCurrent] = useState(0);

  // find how far along the path each station sits
  useLayoutEffect(() => {
    const el = pathRef.current; if (!el) return;
    const total = el.getTotalLength();
    const res = stations.map((s) => {
      let best = 0, bestD = Infinity;
      for (let l = 0; l <= total; l += 2) {
        const pt = el.getPointAtLength(l); const d = (pt.x - s.x) ** 2 + (pt.y - s.y) ** 2;
        if (d < bestD) { bestD = d; best = l; }
      }
      return best / total;
    });
    setStops(res);
  }, []);

  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  const place = (v: number) => {
    const el = pathRef.current; if (!el || !stops.length) return;
    const total = el.getTotalLength();
    const l = Math.min(Math.max(v, 0), 1) * total;
    const pt = el.getPointAtLength(l);
    const ahead = el.getPointAtLength(Math.min(l + 1, total));
    setTrain({ x: pt.x, y: pt.y, a: (Math.atan2(ahead.y - pt.y, ahead.x - pt.x) * 180) / Math.PI });
    let idx = 0; stops.forEach((s, i) => { if (v >= s - 0.02) idx = i; });
    setCurrent(idx);
  };
  useMotionValueEvent(smooth, "change", place);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { place(smooth.get()); }, [stops]);

  const jump = (i: number) => {
    const el = wrap.current; if (!el || !stops.length) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const range = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + stops[i] * range, behavior: reduce ? "auto" : "smooth" });
  };

  const progress = useMemo(() => (stops.length ? stops[current] : 0), [stops, current]);

  return (
    <div ref={wrap} className="relative hidden h-[420vh] md:block">
      <div className="sticky top-16 flex h-[calc(100vh-4rem)] flex-col justify-center gap-6 py-6">
        <div className="flex items-center justify-between text-sm text-muted">
          <p className="font-mono uppercase tracking-widest">Scroll to ride the line</p>
          <ul className="flex gap-4">
            {Object.entries(lines).map(([name, l]) => (
              <li key={name} className="flex items-center gap-1.5"><LineBullet id={l.id} color={l.color} size={18} />{name}</li>
            ))}
          </ul>
        </div>
        <svg viewBox="0 30 1020 400" className="w-full overflow-visible" role="img" aria-label="Career metro map from Sfax in 2022 to Creativas today">
          <path ref={pathRef} d={fullPath} fill="none" stroke="none" />
          {/* faded track */}
          {segments.map((s) => (
            <path key={s.line + "bg"} d={s.d} fill="none" stroke={lines[s.line].color} strokeOpacity={0.18} strokeWidth={14} strokeLinecap="round" />
          ))}
          <path d="M880 320 H950" fill="none" stroke={lines["Creativas"].color} strokeOpacity={0.5} strokeWidth={14} strokeLinecap="round" strokeDasharray="2 22" />
          {/* travelled track */}
          <motion.path d={fullPath} fill="none" stroke="url(#travel)" strokeWidth={14} strokeLinecap="round"
            style={{ pathLength: smooth }} />
          <defs>
            <linearGradient id="travel" x1="70" x2="950" gradientUnits="userSpaceOnUse">
              <stop offset="0.33" stopColor={lines["Spark-IT"].color} />
              <stop offset="0.36" stopColor={lines["Clarrio.ai"].color} />
              <stop offset="0.68" stopColor={lines["Clarrio.ai"].color} />
              <stop offset="0.71" stopColor={lines["Creativas"].color} />
            </linearGradient>
          </defs>

          {stations.map((s, i) => {
            const reached = stops.length > 0 && progress >= stops[i] - 0.001;
            const isNow = i === current;
            const color = lines[s.line].color;
            return (
              <g key={s.name} className="cursor-pointer" onClick={() => jump(i)} role="button" tabIndex={0}
                aria-label={`Go to ${s.name}`} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && jump(i)}>
                {s.kind === "interchange" ? (
                  <rect x={s.x - 16} y={s.y - 11} width={32} height={22} rx={11} fill="#fffdf9" stroke="#1d1b22" strokeWidth={4} />
                ) : (
                  <motion.circle cx={s.x} cy={s.y} r={s.kind === "terminus" ? 13 : 10} fill="#fffdf9"
                    stroke={reached ? "#1d1b22" : color} strokeWidth={s.kind === "terminus" ? 6 : 5}
                    animate={{ scale: isNow ? 1.25 : 1 }} style={{ transformBox: "fill-box", transformOrigin: "center" }} />
                )}
                <text x={s.label === "right" ? s.x + 28 : s.x} y={s.label === "above" ? s.y - 26 : s.label === "right" ? s.y + 6 : s.y + 40}
                  textAnchor={s.label === "right" ? "start" : "middle"}
                  className="font-display" fontSize={isNow ? 19 : 16} fontWeight={isNow ? 700 : 500}
                  fill={reached ? "#1d1b22" : "#8e8893"} style={{ transition: "all .25s" }}>
                  {s.name}
                </text>
              </g>
            );
          })}

          {/* the train */}
          <g transform={`translate(${train.x} ${train.y}) rotate(${train.a})`} style={{ pointerEvents: "none" }}>
            <rect x={-22} y={-12} width={44} height={24} rx={12} fill="#1d1b22" />
            <rect x={6} y={-6} width={10} height={12} rx={3} fill="#ffc94d" />
            <circle cx={-8} cy={0} r={3} fill="#ffc94d" className="blink" />
          </g>
        </svg>
        <div className="min-h-[190px] [perspective:800px]">
          <AnimatePresence mode="wait">
            <StationDetail s={stations[current]} key={stations[current].name} />
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/** Vertical version of the same map for small screens. */
export function MetroList() {
  return (
    <ol className="relative md:hidden">
      {stations.map((s, i) => {
        const line = lines[s.line];
        const p = s.slug ? projects.find((x) => x.slug === s.slug)! : null;
        const next = stations[i + 1];
        return (
          <motion.li key={s.name} className="relative flex gap-4 pb-8"
            initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-40px" }}
            transition={{ type: "spring", stiffness: 160, damping: 20 }}>
            {next && <span className="absolute left-[13px] top-6 h-full w-2 rounded-full" style={{ background: lines[next.line].color }} aria-hidden />}
            <span className={`relative z-10 mt-0.5 h-9 w-9 shrink-0 rounded-full border-[5px] bg-card ${s.kind === "interchange" ? "border-ink" : ""}`}
              style={s.kind === "interchange" ? undefined : { borderColor: line.color }} aria-hidden />
            <div className="pt-1">
              <p className="flex items-center gap-2 text-xs text-muted"><LineBullet id={line.id} color={line.color} size={16} /> {s.when}</p>
              {p ? (
                <Link href={`/work/${p.slug}`} className="mt-1 block">
                  <span className="font-display text-xl font-bold">{p.name} →</span>
                  <span className="mt-1 block text-sm text-muted">{p.tagline}</span>
                </Link>
              ) : (
                <>
                  <p className="mt-1 font-display text-xl font-bold">{s.name}</p>
                  <p className="mt-1 text-sm text-muted">{s.note}</p>
                </>
              )}
            </div>
          </motion.li>
        );
      })}
    </ol>
  );
}
