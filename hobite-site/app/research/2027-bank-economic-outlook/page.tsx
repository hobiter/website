import type { Metadata } from "next";
import ReportView from "./ReportView";

export const metadata: Metadata = {
  title: "2027 Economic Forecasts from 10 Banks",
  description: "2026–2028 GDP growth and inflation forecasts, US quarterly data, Treasury yields and source reports.",
};

export default function Page() {
  return <ReportView lang="en" />;
}
