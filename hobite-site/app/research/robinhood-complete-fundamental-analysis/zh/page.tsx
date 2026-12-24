import Report from "../../_peers/Report";
export const metadata = {
  title: "Robinhood (HOOD) 完整基本面研究",
  description: "14.24 亿美元净收入中，交易贡献 8.67 亿。",
};
export default function Page() {
  return <Report ticker="HOOD" zh={true} />;
}
