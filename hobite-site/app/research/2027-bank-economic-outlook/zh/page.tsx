import type { Metadata } from "next";
import ReportView from "../ReportView";

export const metadata: Metadata = {
  title: "2027 年经济预测：十家银行数据汇总",
  description: "2026 至 2028 年 GDP 增速、通胀率、美国季度数据及美债收益率预测，附原始报告和 CSV 数据。",
};

export default function Page() {
  return <ReportView lang="zh" />;
}
