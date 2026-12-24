import Report from "../../_peers/Report";
export const metadata = {
  title: "闪迪 (SNDK) 完整基本面研究",
  description:
    "数据中心收入从上季 29.77 亿升到 48.02 亿美元，贡献全公司收入增量的 88%。",
};
export default function Page() {
  return <Report ticker="SNDK" zh={true} />;
}
