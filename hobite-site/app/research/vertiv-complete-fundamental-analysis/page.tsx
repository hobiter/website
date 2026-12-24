import Report from "../_peers/Report";
export const metadata = {
  title: "Vertiv (VRT) Complete Fundamental Analysis",
  description: "Organic orders more than doubled while sales rose 61%.",
};
export default function Page() {
  return <Report ticker="VRT" zh={false} />;
}
