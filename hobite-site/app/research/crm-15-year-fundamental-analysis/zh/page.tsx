import GuidedReport from "../../_peers/GuidedReport";
import CompanyView from "../../_company-research/View";
export const metadata={title:"Salesforce（CRM）完整基本面研究"};
export default function Page(){return <><GuidedReport t="CRM" zh={true}/><details className="mx-auto max-w-6xl p-4"><summary className="cursor-pointer">历史版本及原有模型</summary><CompanyView ticker="CRM" zh={true}/></details></>;}
