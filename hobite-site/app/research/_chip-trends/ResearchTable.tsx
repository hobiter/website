import type {ReactNode} from 'react';

// Repeat the period column in each group so wide datasets never require sideways navigation.
export function ResearchTable({title,heads,rows,groupSize=4}:{title:string;heads:string[];rows:ReactNode[][];groupSize?:number}){
 const groups=Array.from({length:Math.max(1,Math.ceil((heads.length-1)/groupSize))},(_,i)=>[0,...heads.slice(1+i*groupSize,1+(i+1)*groupSize).map((_,j)=>1+i*groupSize+j)]);
 return <div className="min-w-0 space-y-5" role="region" aria-label={title}>{groups.map((cols,g)=><table key={g} className="w-full table-fixed border-collapse text-[11px] leading-snug sm:text-xs tabular-nums"><caption className="mb-2 text-left font-semibold text-sm">{title}{groups.length>1?` (${g+1}/${groups.length})`:''}</caption><thead><tr className="border-b border-zinc-300 dark:border-zinc-700">{cols.map(j=><th key={j} scope="col" className={`px-1 py-2 break-words ${j===0?'text-left w-[23%]':'text-right'}`}>{heads[j]}</th>)}</tr></thead><tbody>{rows.map((r,i)=><tr key={i} className="border-b border-zinc-200 dark:border-zinc-700">{cols.map(j=>j===0?<th key={j} scope="row" className="px-1 py-2 text-left font-medium break-words">{r[j]}</th>:<td key={j} className="px-1 py-2 text-right break-words [overflow-wrap:anywhere]">{r[j]}</td>)}</tr>)}</tbody></table>)}</div>;
}
