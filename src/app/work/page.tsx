import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Departures } from "@/components/Departures";
import { Rollout } from "@/components/Rollout";

export const metadata: Metadata = { title: "Departures" };

export default function Work() {
  return (
    <>
      <PageHeader kicker="All lines · all stations" title="Departures">
        Five products I built and ran in production, across e-learning, healthcare, HR and ERP, plus a personal project on its own line. Pick a destination to read the case study.
      </PageHeader>
      <Rollout className="mx-auto mt-10 max-w-6xl px-6"><Departures /></Rollout>
    </>
  );
}
