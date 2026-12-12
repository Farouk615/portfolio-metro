import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, lineOf } from "@/lib/data";
import { Rollout } from "@/components/Rollout";
import { ProjectArt } from "@/components/ProjectArt";
import { LineBullet } from "@/components/LineBullet";
import { StationSign } from "@/components/StationSign";
import { PhoneShot } from "@/components/PhoneShot";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: p.name, description: p.tagline } : {};
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const l = lineOf(p);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];

  return (
    <article className="mx-auto max-w-6xl px-6 pt-12 sm:pt-16">
      <StationSign name={p.name} lineId={l.id} color={l.color} sub={`${p.company} · ${p.period} · ${p.domain}`} />

      {/* route strip: where this stop sits on the whole network */}
      <Rollout className="mt-8 overflow-x-auto">
        <ol className="grid min-w-[680px]" style={{ gridTemplateColumns: `repeat(${projects.length}, minmax(0, 1fr))` }}>
          {projects.map((q, k) => {
            const ql = lineOf(q);
            const nxt = projects[k + 1];
            return (
              <li key={q.slug} className="relative flex flex-col items-center">
                {nxt && <span className="absolute left-1/2 top-[11px] h-1.5 w-full rounded-full" style={{ background: lineOf(nxt).color, opacity: 0.85 }} aria-hidden />}
                <Link href={`/work/${q.slug}`} className="group relative z-10 flex flex-col items-center gap-2 text-center" aria-current={k === i ? "page" : undefined}>
                  <span className="flex h-7 items-center">
                    <span className={`block rounded-full border-[5px] bg-card transition-transform group-hover:scale-110 ${k === i ? "h-7 w-7 border-ink" : "h-5 w-5"}`}
                      style={k === i ? undefined : { borderColor: ql.color }} />
                  </span>
                  <span className={`w-28 text-xs ${k === i ? "font-bold text-ink" : "text-muted"}`}>{q.name}</span>
                </Link>
              </li>
            );
          })}
        </ol>
      </Rollout>

      <Rollout className="mt-12 grid items-center gap-8 md:grid-cols-[1.5fr_1fr]">
        
        <div>
          <p className="text-lg leading-relaxed">{p.summary}</p>
        </div>
        <div className="rounded-[1.5rem] p-4" style={{ background: l.soft }}>
          {p.screenshot ? (
            <PhoneShot {...p.screenshot} />
          ) : (
            <ProjectArt slug={p.slug} accent={p.accent} className="mx-auto w-full max-w-xs" />
          )}
        </div>
      </Rollout>

      <section className="mt-12" aria-labelledby="impact">
        <h2 id="impact" className="font-display text-2xl font-bold">Journey stats</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-3">
          {p.metrics.map((m, k) => (
            <Rollout as="li" key={m.label} delay={k * 0.08} className="ticket rounded-2xl bg-card px-8 py-6 shadow-[0_10px_30px_-20px_rgba(29,27,34,0.5)]">
              <p className="font-display text-3xl font-extrabold" style={{ color: l.color }}>{m.value}</p>
              <p className="mt-1 text-sm text-muted">{m.label}</p>
            </Rollout>
          ))}
        </ul>
      </section>

      <div className="mt-14 grid gap-10 md:grid-cols-[1.6fr_1fr]">
        <section aria-labelledby="did">
          <h2 id="did" className="font-display text-2xl font-bold">Stops along the way</h2>
          <ol className="relative mt-6 space-y-5 pl-9">
            <span className="absolute bottom-3 left-[9px] top-3 w-1.5 rounded-full" style={{ background: l.color }} aria-hidden />
            {p.highlights.map((h, k) => (
              <Rollout as="li" key={h} delay={k * 0.05} className="relative">
                <span className="absolute -left-9 top-0.5 h-6 w-6 rounded-full border-[5px] bg-card" style={{ borderColor: l.color }} aria-hidden />
                {h}
              </Rollout>
            ))}
          </ol>
        </section>
        <aside aria-labelledby="stack">
          <h2 id="stack" className="font-display text-2xl font-bold">Rolling stock</h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {p.stack.map((s) => <li key={s} className="rounded-full border-2 border-ink/10 bg-card px-3 py-1.5 text-sm">{s}</li>)}
          </ul>
        </aside>
      </div>

      <nav className="mt-16 grid gap-4 border-t-[3px] border-ink pt-6 sm:grid-cols-2" aria-label="Other projects">
        <Link href={`/work/${prev.slug}`} className="group flex items-center gap-3">
          <span className="transition-transform group-hover:-translate-x-1" aria-hidden>←</span>
          <LineBullet id={lineOf(prev).id} color={lineOf(prev).color} />
          <span><span className="block text-xs text-muted">Previous stop</span><span className="font-display text-lg font-bold">{prev.name}</span></span>
        </Link>
        <Link href={`/work/${next.slug}`} className="group flex items-center justify-end gap-3 text-right">
          <span><span className="block text-xs text-muted">Next stop</span><span className="font-display text-lg font-bold">{next.name}</span></span>
          <LineBullet id={lineOf(next).id} color={lineOf(next).color} />
          <span className="transition-transform group-hover:translate-x-1" aria-hidden>→</span>
        </Link>
      </nav>
    </article>
  );
}
