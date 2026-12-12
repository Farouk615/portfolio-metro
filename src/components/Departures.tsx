import Link from "next/link";
import { projects, lineOf } from "@/lib/data";
import { LineBullet } from "./LineBullet";
import { SplitFlap } from "./SplitFlap";

/** Projects listed like a station departures board. */
export function Departures({ limit }: { limit?: number }) {
  const list = limit ? projects.slice(0, limit) : projects;
  return (
    <div className="overflow-hidden rounded-[1.75rem] bg-board p-3 text-paper shadow-[0_30px_80px_-40px_rgba(29,27,34,0.8)] sm:p-5">
      <div className="flex items-center justify-between px-3 pb-3 font-mono text-xs uppercase tracking-widest text-paper/50">
        <span>Departures</span>
        <span className="flex items-center gap-2"><span className="blink h-2 w-2 rounded-full bg-amber" /> All services running</span>
      </div>
      <div className="hidden grid-cols-[3.2rem_1.6fr_1fr_1.2fr_2rem] gap-4 border-b border-paper/10 px-3 pb-2 font-mono text-[11px] uppercase tracking-widest text-paper/40 md:grid">
        <span>Line</span><span>Destination</span><span>Years</span><span>Highlight</span><span />
      </div>
      <ul>
        {list.map((p, i) => {
          const l = lineOf(p);
          return (
            <li key={p.slug} className="border-b border-paper/10 last:border-0">
              <Link href={`/work/${p.slug}`}
                className="group grid grid-cols-[2.4rem_1fr_1.5rem] items-center gap-x-3 gap-y-1 rounded-2xl px-3 py-4 transition-colors hover:bg-paper/[0.06] md:grid-cols-[3.2rem_1.6fr_1fr_1.2fr_2rem] md:gap-4">
                <LineBullet id={l.id} color={l.color} size={30} />
                <span>
                  <SplitFlap text={p.name.toUpperCase()} delay={i * 0.12} className="block font-mono text-sm font-semibold tracking-wider text-amber sm:text-base" />
                  <span className="block text-xs text-paper/55">{p.company} · {p.domain}</span>
                </span>
                <span className="col-start-2 font-mono text-xs text-paper/70 md:col-start-auto md:text-sm">{p.period}</span>
                <span className="col-start-2 font-mono text-sm text-amber/90 md:col-start-auto">
                  <SplitFlap text={p.metrics[0].value} delay={0.3 + i * 0.12} />
                </span>
                <span className="col-start-3 row-start-1 text-paper/50 transition-transform group-hover:translate-x-1 group-hover:text-amber md:col-start-auto md:row-start-auto" aria-hidden>→</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
