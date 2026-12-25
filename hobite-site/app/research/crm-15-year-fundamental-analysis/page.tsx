import GuidedReport from "../_peers/GuidedReport";
import CompanyView from "../_company-research/View";
export const metadata={title:"Salesforce (CRM) Complete Fundamental Analysis"};
export default function Page(){return <><GuidedReport t="CRM" zh={false}/><details className="mx-auto max-w-6xl p-4"><summary className="cursor-pointer">Prior research and original model</summary><CompanyView ticker="CRM" zh={false}/></details></>;}
