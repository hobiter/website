import type {ReactNode} from 'react';

// Keep a single semantic table; narrow screens reflow each period into labeled metrics.
export function ResearchTable({title,heads,rows,groupSize=4}:{title:string;heads:string[];rows:ReactNode[][];groupSize?:number}){
 const wide=heads.length>groupSize+1;
 const long=rows.length>10||wide;
 const table=<div className="min-w-0" role="region" aria-label={title}><table className={`research-data-table ${wide?'research-data-table-wide':''} w-full table-fixed border-collapse tabular-nums`} style={{fontSize:heads.length>14?'10px':heads.length>8?'11px':'12px'}}><caption className={long?'sr-only':'mb-2 text-left font-semibold text-sm'}>{title}</caption><thead><tr className="border-b border-zinc-300 dark:border-zinc-700">{heads.map((h,j)=><th key={j} scope="col" className={`px-1 py-2 break-words ${j===0?'text-left':'text-right'}`} style={j===0?{width:heads.length>14?'9%':heads.length>8?'13%':'23%'}:undefined}>{h}</th>)}</tr></thead><tbody>{rows.map((r,i)=><tr key={i} className="border-b border-zinc-200 dark:border-zinc-700">{heads.map((h,j)=>j===0?<th key={j} scope="row" className="px-1 py-2 text-left font-medium break-words">{r[j]}</th>:<td key={j} data-label={h} className="px-1 py-2 text-right break-words [overflow-wrap:anywhere]">{r[j]}</td>)}</tr>)}</tbody></table></div>;
 return long?<details className="research-table-details rounded-md border border-zinc-200 dark:border-zinc-700" open={false}><summary className="cursor-pointer px-3 py-3 text-sm font-semibold">{title} <span className="ml-1 text-xs font-normal text-zinc-500">({rows.length})</span></summary>{table}</details>:table;
}
