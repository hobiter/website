import Report from "../../_peers/Report";
import type { Metadata } from "next";
import MicronResearchView from "../MicronResearchView";
export const metadata: Metadata = {
  title: "美光（MU）完整基本面研究",
  description:
    "美光财年财务历史、存储经济、HBM、客户资金、现金投资及十年跨周期 DCF 情景。",
};
export default function Page() {
  return (
    <>
      <Report ticker="MU" zh={true} />
      <details className="mx-auto max-w-6xl py-8">
        <summary className="cursor-pointer font-bold">
          历史版本 · 2026 年 10 月，含存储工艺和旧估值
        </summary>
        <MicronResearchView chinese />
      </details>
    </>
  );
}
