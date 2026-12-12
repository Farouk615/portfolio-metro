import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Departures } from "@/components/Departures";
import { Rollout } from "@/components/Rollout";

export const metadata: Metadata = { title: "Departures" };

export default function Work() {
  return (
    <>
      <PageHeader kicker="All lines · all stations" title="Departures">
        Six projects across e-learning, healthcare, HR, ERP and mobile gaming: five I built and ran in production for clients, and one I built for fun. Pick a destination to read the case study.
      </PageHeader>
      <Rollout className="mx-auto mt-10 max-w-6xl px-6"><Departures /></Rollout>
    </>
  );
}
