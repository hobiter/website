import {download} from "../../_company-research/download";
export function GET(request:Request){return download("NBIS",request);}
