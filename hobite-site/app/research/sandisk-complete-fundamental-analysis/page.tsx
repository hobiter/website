import Report from "../_peers/Report";
export const metadata = {
  title: "Sandisk (SNDK) Complete Fundamental Analysis",
  description: "Datacenter sales rose from $2,977m to $4,802m sequentially.",
};
export default function Page() {
  return <Report ticker="SNDK" zh={false} />;
}
