import type { Metadata } from "next";
import { profile } from "@/lib/data";
import { PageHeader } from "@/components/PageHeader";
import { Rollout } from "@/components/Rollout";
import { CopyEmail } from "@/components/CopyEmail";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <PageHeader kicker="Next stop" title="Your team.">
        I&apos;m {profile.availabilityInline}. I reply in English or French, usually within a day.
      </PageHeader>
      <div className="mx-auto mt-12 max-w-6xl px-6">
        <Rollout className="ticket relative overflow-hidden rounded-3xl bg-board px-10 py-10 text-paper sm:px-14">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs uppercase tracking-widest text-paper/50">
            <span>Single ticket · Sfax → anywhere</span><span>Platform: Email</span>
          </div>
          <CopyEmail email={profile.email} />
          <div className="mt-8 border-t-2 border-dashed border-paper/15 pt-5 font-mono text-xs text-paper/50">Admit one conversation about full stack, backend or Kubernetes work.</div>
        </Rollout>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {[
            { label: "LinkedIn", href: profile.linkedin, note: "The fastest way to reach me", color: "#5aa7e6" },
            { label: "GitHub", href: profile.github, note: "Code and experiments", color: "#7b61ff" },
          ].map((c, i) => (
            <Rollout key={c.label} delay={0.08 + i * 0.08}>
              <a href={c.href} target="_blank" rel="noreferrer" className="group block rounded-3xl bg-card p-8 shadow-[0_10px_30px_-22px_rgba(29,27,34,0.6)] transition-transform hover:-translate-y-1">
                <span className="mb-4 block h-2 w-12 rounded-full" style={{ background: c.color }} />
                <p className="font-display text-2xl font-bold">{c.label} <span className="inline-block transition-transform group-hover:translate-x-1" aria-hidden>↗</span></p>
                <p className="mt-1 text-sm text-muted">{c.note}</p>
              </a>
            </Rollout>
          ))}
          <Rollout delay={0.24} className="rounded-3xl bg-card p-8 shadow-[0_10px_30px_-22px_rgba(29,27,34,0.6)]">
            <span className="mb-4 block h-2 w-12 rounded-full bg-amber" />
            <p className="font-display text-2xl font-bold">Based in</p>
            <p className="mt-1 text-sm text-muted">{profile.location} · UTC+1</p>
          </Rollout>
        </div>
      </div>
    </>
  );
}
