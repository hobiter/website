import Report from "../_peers/Report";
export const metadata = {
  title: "Robinhood (HOOD) Complete Fundamental Analysis",
  description: "Of $1,424m in net revenue, transactions brought in $867m.",
};
export default function Page() {
  return <Report ticker="HOOD" zh={false} />;
}
