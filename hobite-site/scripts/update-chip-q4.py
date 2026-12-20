"""Recover reported Q4 GAAP EPS and weighted shares from original earnings releases."""
from concurrent.futures import ThreadPoolExecutor
from datetime import date,timedelta
from pathlib import Path
from urllib.parse import urljoin
import json,re,runpy

h=runpy.run_path(str(Path(__file__).with_name('update-issuer-quarter-history.py')))
root=Path(__file__).resolve().parent.parent/'app/research/_chip-trends'
quarters=json.loads((root/'quarters.json').read_text())
detail=json.loads((root/'detail.json').read_text())
ids={'NVDA':'1045810','AMD':'2488','AVGO':'1730168','AMAT':'6951','LRCX':'707549'}

def inventory(cik):
    raw=json.loads(h['load']('https://data.sec.gov/submissions/CIK'+cik.zfill(10)+'.json'))
    sets=[raw['filings']['recent']]
    for f in raw['filings']['files']:
        if f.get('filingTo','')>='2020-01-01':sets.append(json.loads(h['load']('https://data.sec.gov/submissions/'+f['name'])))
    return [(a,d,p) for s in sets for a,d,p,form,it in zip(s['accessionNumber'],s['filingDate'],s['primaryDocument'],s['form'],s['items']) if form=='8-K' and '2.02' in it]

def numbers(row):
    vals=[]
    for c in row[1:]:
        s=c.replace(',','').replace('$','').replace(' ','').strip()
        if re.fullmatch(r'[-(]?\d+(?:\.\d+)?\)?',s):vals.append(float(s.replace('(','-').rstrip(')')))
    return vals

def release(task):
    ticker,r,files=task;end=date.fromisoformat(r['end']);cik=ids[ticker]
    rev=r['revenue']['value']/1e6
    target=next(x for x in detail[ticker]['quarterly'] if x['end']==r['end'])
    for acc,filing,primary in sorted(files,key=lambda x:x[1]):
        fd=date.fromisoformat(filing)
        if not end+timedelta(days=7)<=fd<=end+timedelta(days=90):continue
        url=f'https://www.sec.gov/Archives/edgar/data/{cik}/{acc.replace("-","")}/{primary}'
        try:
            tree=h['html'].fromstring(h['load'](url))
            links=[urljoin(url,a.get('href')) for a in tree.xpath('//a[@href]') if re.search(r'99\.1|press release|earnings release',a.text_content(),re.I)]
            for ex in dict.fromkeys(links):
                rows=list(h['all_rows'](h['html'].fromstring(h['load'](ex))))
                # Confirm the quarter's actual revenue appears as the first financial value, not annual revenue.
                if not any(rw and re.search(r'^(?:net )?(?:revenue|sales)',rw[0],re.I) and numbers(rw) and any(abs(numbers(rw)[0]-v)<max(2,v*.001) for v in (rev,rev*1000)) for rw in rows):continue
                eps=[];basic=[];diluted=[]
                for rw in rows:
                    if not rw:continue
                    rw=rw[next((i for i,c in enumerate(rw) if c.strip()),0):]
                    label=rw[0].strip().lower();nums=numbers(rw)
                    if not nums:continue
                    v=nums[0]
                    if re.search(r'\bdiluted\b',label) and (label=='diluted' or re.search(r'per share|eps|per common share',label)) and abs(v)<100:eps.append(v)
                    if re.search(r'\bbasic\b',label) and (label=='basic' or re.search(r'shares|weighted',label)) and v>100:basic.append(v)
                    if re.search(r'\bdiluted\b',label) and (label=='diluted' or re.search(r'shares|weighted',label)) and v>100:diluted.append(v)
                split=1
                for day,f in {'NVDA':[('2021-07-20',4),('2024-06-10',10)],'AVGO':[('2024-07-15',10)],'LRCX':[('2024-10-03',10)]}.get(ticker,[]):
                    if filing<day:split*=f
                # Lam uses thousands of shares in releases; other issuers usually report millions.
                for bv in basic:
                    for dv in diluted:
                        for scale in [1000,1e6]:
                            bs,ds=bv*split/scale,dv*split/scale
                            if target['outstanding'] is None or not (.8*target['outstanding']<=bs<=1.2*target['outstanding'] and bs<=ds<=1.4*bs):continue
                            for e in eps:
                                e=e/split;net=target['net']
                                if net is not None and abs(e*ds-net)>max(.08,abs(net)*.10):continue
                                return ticker,r['end'],{'eps':{'value':e,'tag':'Reported fourth-quarter GAAP diluted EPS, split-normalized','source':ex},'basic':{'value':bs,'tag':'Reported fourth-quarter weighted basic shares, split-normalized','source':ex},'diluted':{'value':ds,'tag':'Reported fourth-quarter weighted diluted shares, split-normalized','source':ex}}
        except Exception as exc:print(ticker,r['end'],str(exc)[:100],flush=True)
    return ticker,r['end'],{}

def main():
    with ThreadPoolExecutor(max_workers=4) as pool:
        inv=dict(zip(ids,pool.map(inventory,ids.values())))
        tasks=[(k,r,inv[k]) for k in ids for r in quarters[k] if r['quarter']==4]
        out={k:{} for k in ids}
        for k,end,v in pool.map(release,tasks):
            if v:out[k][end]=v
            print(k,end, bool(v),flush=True)
    (root/'q4Detail.json').write_text(json.dumps(out,indent=2)+'\n')

if __name__=='__main__':main()
