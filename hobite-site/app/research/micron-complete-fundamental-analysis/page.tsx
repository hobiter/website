import Report from "../_peers/Report";
import type { Metadata } from "next";
import MicronResearchView from "./MicronResearchView";
export const metadata: Metadata = {
  title: "Micron (MU) Complete Fundamental Analysis",
  description:
    "Micron fiscal financial history, memory economics, HBM, customer funding, cash investment and ten-year cycle-aware DCF scenarios.",
};
export default function Page() {
  return (
    <>
      <Report ticker="MU" zh={false} />
      <details className="mx-auto max-w-6xl py-8">
        <summary className="cursor-pointer font-bold">
          Archive · October 2026, memory technology and prior valuation
        </summary>
        <MicronResearchView />
      </details>
    </>
  );
}
