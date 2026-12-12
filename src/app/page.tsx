import Link from "next/link";
import Image from "next/image";
import { profile } from "@/lib/data";
import { MetroMap, MetroList } from "@/components/MetroMap";
import { Departures } from "@/components/Departures";
import { Rollout } from "@/components/Rollout";
import { Intro } from "@/components/Intro";
import { SkillsBoard } from "@/components/SkillsBoard";
import { LanguagesSign } from "@/components/LanguagesSign";

export default function Home() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pt-14 sm:pt-20">
        <Intro />
      </section>

      <section className="mx-auto max-w-6xl px-6 pt-10" aria-labelledby="map-title">
        <h2 id="map-title" className="sr-only">Career map</h2>
        <MetroMap />
        <MetroList />
      </section>

      <section className="mx-auto max-w-6xl px-6 pt-20" aria-labelledby="skills-title">
        <Rollout className="mb-6">
          <p className="font-mono text-xs uppercase tracking-widest text-muted">Network zones</p>
          <h2 id="skills-title" className="mt-2 font-display text-3xl font-bold sm:text-4xl">Skills</h2>
        </Rollout>
        <Rollout><SkillsBoard /></Rollout>
      </section>

      <section className="mx-auto max-w-6xl px-6 pt-16" aria-labelledby="lang-title">
        <Rollout className="mb-6">
          <p className="font-mono text-xs uppercase tracking-widest text-muted">Announcements in</p>
          <h2 id="lang-title" className="mt-2 font-display text-3xl font-bold sm:text-4xl">Languages</h2>
        </Rollout>
        <LanguagesSign />
      </section>

      <section className="mx-auto max-w-6xl px-6 pt-20" aria-labelledby="dep-title">
        <Rollout className="mb-6 flex items-end justify-between gap-4">
          <h2 id="dep-title" className="font-display text-3xl font-bold sm:text-4xl">Next departures</h2>
          <Link href="/work" className="text-sm font-semibold underline decoration-tomato decoration-[3px] underline-offset-4">All projects</Link>
        </Rollout>
        <Rollout><Departures limit={3} /></Rollout>
      </section>

      <section className="mx-auto max-w-6xl px-6 pt-20">
        <Rollout className="grid items-center gap-8 rounded-[2rem] border-[3px] border-ink bg-card p-8 sm:p-12 md:grid-cols-[auto_1fr]">
          <Image src="/farouk.jpg" alt="" width={120} height={120} className="h-24 w-24 rounded-full border-4 border-amber object-cover" />
          <div>
            <h2 className="font-display text-3xl font-bold">This line can go further.</h2>
            <p className="mt-2 max-w-xl text-muted">I&apos;m {profile.availabilityInline}, looking for full stack or backend roles where I can own features from the database to the cluster.</p>
            <Link href="/contact" className="mt-5 inline-block rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper transition-transform hover:-translate-y-0.5">Buy a ticket (say hi)</Link>
          </div>
        </Rollout>
      </section>
    </>
  );
}
