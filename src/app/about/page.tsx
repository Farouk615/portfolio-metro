import type { Metadata } from "next";
import { profile, skills, certificates, education } from "@/lib/data";
import { PageHeader } from "@/components/PageHeader";
import { Rollout } from "@/components/Rollout";
import { TransitPass } from "@/components/TransitPass";

export const metadata: Metadata = { title: "About" };

const zoneColors = ["#f0604d", "#13a39a", "#7b61ff", "#5aa7e6", "#ffc94d", "#1d1b22"];

export default function About() {
  return (
    <>
      <div className="mx-auto flex max-w-6xl flex-col-reverse items-start gap-6 md:flex-row md:items-end md:justify-between">
        <PageHeader kicker="About the driver" title="I like systems that are fast, safe and calm to run.">
          I&apos;m a full stack developer based in {profile.location}. I started on ERP and HR platforms, moved into medical IoT where real-time data really matters, and now build a learning platform used inside Confluence.
        </PageHeader>
        <div className="px-6 pt-14 md:pt-20"><TransitPass /></div>
      </div>

      <div className="mx-auto mt-16 max-w-6xl px-6">
        <section aria-labelledby="skills">
          <Rollout><h2 id="skills" className="font-display text-3xl font-bold">Network zones</h2>
            <p className="mt-1 text-muted">The tools I travel with, grouped by zone.</p></Rollout>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((g, i) => (
              <Rollout key={g.pool} delay={i * 0.06} className="overflow-hidden rounded-3xl bg-card shadow-[0_10px_30px_-22px_rgba(29,27,34,0.6)]">
                <div className="flex items-center gap-3 px-6 pt-5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg font-display text-sm font-bold text-white" style={{ background: zoneColors[i] }}>{i + 1}</span>
                  <h3 className="font-display text-lg font-bold">Zone {i + 1} · {g.pool}</h3>
                </div>
                <ul className="flex flex-wrap gap-1.5 px-6 pb-6 pt-4">
                  {g.items.map((s) => <li key={s} className="rounded-full bg-paper px-2.5 py-1 text-sm">{s}</li>)}
                </ul>
              </Rollout>
            ))}
          </div>
        </section>

        <div className="mt-16 grid gap-10 md:grid-cols-2">
          <section aria-labelledby="certs">
            <Rollout><h2 id="certs" className="font-display text-3xl font-bold">Validated tickets</h2></Rollout>
            <ul className="mt-6 space-y-3">
              {certificates.map((c, i) => (
                <Rollout as="li" key={c} delay={i * 0.06}
                  className="ticket flex items-center justify-between gap-4 rounded-xl bg-card px-8 py-4 shadow-[0_8px_24px_-18px_rgba(29,27,34,0.6)]">
                  <span className="font-medium">{c}</span>
                  <span className="-rotate-12 rounded-md border-2 border-tomato px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-tomato">Valid</span>
                </Rollout>
              ))}
            </ul>
          </section>
          <section aria-labelledby="edu">
            <Rollout><h2 id="edu" className="font-display text-3xl font-bold">Where I boarded</h2></Rollout>
            <ul className="mt-6 space-y-3">
              {education.map((e, i) => (
                <Rollout as="li" key={e.school} delay={i * 0.06} className="rounded-2xl bg-card p-5 shadow-[0_8px_24px_-18px_rgba(29,27,34,0.6)]">
                  <p className="font-semibold">{e.degree}</p>
                  <p className="text-sm text-muted">{e.school} · {e.period}</p>
                </Rollout>
              ))}
              <Rollout as="li" className="rounded-2xl bg-card p-5 shadow-[0_8px_24px_-18px_rgba(29,27,34,0.6)]">
                <p className="font-semibold">Languages on board</p>
                <p className="text-sm text-muted">{profile.languages.join(" · ")}</p>
              </Rollout>
            </ul>
          </section>
        </div>
      </div>
    </>
  );
}
