"""Extract quarterly statement detail for issuers whose SEC facts are incomplete."""
from pathlib import Path
from datetime import datetime
from concurrent.futures import ThreadPoolExecutor
import json
import re
import runpy

h=runpy.run_path(str(Path(__file__).with_name('update-issuer-quarter-history.py')))
root=Path(__file__).resolve().parent.parent/'app/research/_chip-trends'
quarters=json.loads((root/'quarters.json').read_text())

def evidence(value,tag,source): return dict(value=value,tag=tag,source=source)

def workbook(task):
    ticker,url=task
    book=h['sheets'](url); out={}
    for section in ['ops','cash']:
        rows=next(v for k,v in book.items() if (('operations' if section=='ops' else 'cash flow') in k.lower() if ticker=='ASML' else k==('IS' if section=='ops' else 'CF')))
        col=0 if ticker=='ASML' else 1
        dates=next((r for r in rows if sum(isinstance(c,datetime) for c in r)>=2),None)
        if dates is None:
            for i,r in enumerate(rows[:-1]):
                if any(re.fullmatch(r'[A-Za-z]{3,9} \d{1,2},',str(c)) for c in r):
                    dates=tuple(datetime.strptime(f'{c[:3]} {c.split()[1]} {y}','%b %d, %Y') if re.fullmatch(r'[A-Za-z]{3,9} \d{1,2},',str(c)) and isinstance(y,int) else None for c,y in zip(r,rows[i+1])); break
        if dates is None: continue
        patterns=({'gross':r'^Gross profit','op':r'^(Income from operations|Operating income)','net':r'^Net income(?: \(loss\))?\s*$','rd':r'^Research and development','systemSales':r'^Net system sales','serviceSales':r'^Net service and field option sales'} if section=='ops' else {'sbc':r'^Share-based compensation (?:expense|cost)','buyback':r'^Purchase of treasury shares','dividends':r'^Dividend paid','issuance':r'^Net proceeds from issuance of shares'})
        if section=='ops':
            idx=next((i for i,r in enumerate(rows) if re.match(r'^Weighted average.*shares',str(r[col] or ''),re.I)),None)
            if idx is not None:
                rows2=rows[idx+1:idx+6]
            else: rows2=[]
        else: rows2=[]
        for j,d in enumerate(dates):
            if not isinstance(d,datetime): continue
            if ticker=='ARM' and not re.fullmatch(r'Q[1-4]',str(rows[rows.index(dates)-1][j]).strip(),re.I): continue
            r=out.setdefault(d.date().isoformat(),{})
            for key,p in patterns.items():
                hit=next((row for row in rows if re.match(p,str(row[col] or ''),re.I) and isinstance(row[j],(float,int))),None)
                if hit:r[key]=evidence((abs(hit[j]) if key in ['rd','buyback','dividends','issuance'] else hit[j])/1000,str(hit[col]),url)
            for key,label in [('basic','Basic'),('diluted','Diluted')]:
                hit=next((row for row in rows2 if str(row[col]).strip().lower()==label.lower() and isinstance(row[j],(int,float))),None)
                if hit:r[key]=evidence(hit[j]/1000,str(hit[col]),url)
    return ticker,out

def tsm(task):
    end,url,q=task
    rows=list(h['all_rows'](h['html'].fromstring(h['load'](url))))
    out={}
    for key,p in {'gross':r'^GROSS PROFIT(?:\s|$)','op':r'^(?:INCOME FROM OPERATIONS|OPERATING INCOME|PROFIT FROM OPERATIONS)(?:\s|$)','net':r'^Shareholders of the parent$','rd':r'^Research and development','outstanding':r'^Capital stock(?:\s|$)','basic':r'^Weighted average number of common shares outstanding used in the computation of basic EPS','diluted':r'^Weighted average number of common shares used in the computation of diluted EPS'}.items():
        if q==4 and key not in ['outstanding']:continue
        try:
            v=h['statement_value'](rows,p)
        except ValueError:continue
        divisor=1e7 if key=='outstanding' else 1e6
        out[key]=evidence(v/divisor,('Capital stock / NT$10 par value (rounded)' if key=='outstanding' else p),url)
    return end,out

def main():
    out={k:{} for k in ['ASML','ARM','TSM']}
    tasks=sorted({(k,r['revenue']['links'][0]) for k in ['ASML','ARM'] for r in quarters[k] if 'static-files' in r['revenue']['links'][0]})
    with ThreadPoolExecutor(max_workers=4) as pool:
        for k,rs in pool.map(workbook,tasks):
            for end,v in rs.items():out[k].setdefault(end,{}).update(v)
        tasks=[(r['end'],r['cash']['links'][0] if r['quarter']==4 else r['revenue']['links'][0],r['quarter']) for r in quarters['TSM']]
        for end,v in pool.map(tsm,tasks):out['TSM'][end]=v
    (root/'issuerDetail.json').write_text(json.dumps(out,indent=2)+'\n')
    print({k:len(v) for k,v in out.items()})

if __name__=='__main__':main()
