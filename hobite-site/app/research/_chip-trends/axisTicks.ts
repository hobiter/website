/** Evenly spaced tick indices, including both endpoints without a near-duplicate last tick. */
export function axisTicks(count:number,limit=5){
 if(count<=0)return [];
 const n=Math.min(count,Math.max(2,limit));
 if(n===1)return [0];
 return Array.from({length:n},(_,i)=>Math.round(i*(count-1)/(n-1)));
}
