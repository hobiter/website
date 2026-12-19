import {datasets,type Ticker} from "./data";
export function download(ticker:Ticker,request:Request){
 const d=datasets[ticker];
 if(new URL(request.url).searchParams.get("format")==="json")return Response.json(d);
 const cols=["fy","q","end","basis","revenue","op","net","eps","ocf","capex","fcf","sbc","assets","equity","preferred","shares","debtCurrent","debtLong","debt","cash","investmentCurrent","investmentLong","strategic","liquid","netDebt","lease","financeLease","interest","source"] as const;
 const csv=[cols.join(","),...[...d.annual,...d.quarterly].map(r=>cols.map(k=>r[k]==null?"":'"'+String(r[k]).replaceAll('"','""')+'"').join(","))].join("\r\n");
 return new Response(csv,{headers:{"Content-Type":"text/csv; charset=utf-8","Content-Disposition":'attachment; filename="'+ticker.toLowerCase()+'-financials-usd-millions.csv"'}});
}
