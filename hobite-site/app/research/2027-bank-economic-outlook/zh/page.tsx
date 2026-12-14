import type { Metadata } from "next";
import ReportView from "../ReportView";

export const metadata: Metadata = {
  title: "2027 年经济展望：十家大行的分歧在哪？",
  description: "对照十家银行的 GDP、通胀和美债收益率预测，分析 AI 投资、油价和利率对企业盈利与估值的影响，附原文与数据下载。",
};

export default function Page() {
  return <ReportView lang="zh" />;
}
