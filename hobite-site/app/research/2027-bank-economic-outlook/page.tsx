import type { Metadata } from "next";
import ReportView from "./ReportView";

export const metadata: Metadata = {
  title: "2027 Economic Outlook: Where 10 Major Banks Disagree",
  description: "Compare US and global GDP growth, inflation, AI spending, Fed policy and Treasury yields with original bank reports and downloadable forecasts.",
};

export default function Page() {
  return <ReportView lang="en" />;
}
