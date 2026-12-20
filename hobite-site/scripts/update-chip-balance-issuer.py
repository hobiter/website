from concurrent.futures import ThreadPoolExecutor
from datetime import datetime
from pathlib import Path
import json
import re
import runpy

helpers = runpy.run_path(str(Path(__file__).with_name('update-issuer-quarter-history.py')))
root = Path(__file__).resolve().parent.parent / 'app/research/_chip-trends'
quarters = json.loads((root / 'quarters.json').read_text())

def entry(value, tag, source):
    return dict(value=value, tag=tag, source=source)

def workbook(task):
    ticker, url = task
    book = helpers['sheets'](url)
    rows = next(v for k,v in book.items() if ('balance sheet' in k.lower() if ticker=='ASML' else k=='BS'))
    col = 0 if ticker=='ASML' else 1
    dates = next((r for r in rows if sum(isinstance(c,datetime) for c in r)>=2), None)
    if dates is None:
        for i,r in enumerate(rows[:-1]):
            if any(re.fullmatch(r'[A-Za-z]{3,9} \d{1,2},',str(c)) for c in r):
                dates=tuple(datetime.strptime(f'{c[:3]} {c.split()[1]} {y}','%b %d, %Y') if re.fullmatch(r'[A-Za-z]{3,9} \d{1,2},',str(c)) and isinstance(y,int) else None for c,y in zip(r,rows[i+1]))
                break
    if dates is None:
        return ticker, {}
    patterns = dict(assets=r'^Total assets\s*$', equity=r'^Total (?:stockholders|shareholders|shareholder|equity|stockholder).*equity|^Total equity$', cash=r'^Cash and cash equivalents', investments=r'^Short.term investments', longInvestments=r'^Long.term investments', longDebt=r'^Long.term debt', currentDebt=r'^Current portion of long.term debt|^Short.term debt')
    result = {}
    for i,d in enumerate(dates):
        if not isinstance(d,datetime): continue
        output = {}
        for key,pattern in patterns.items():
            matches = [r for r in rows if re.search(pattern,str(r[col] or ''),re.I) and isinstance(r[i],(int,float))]
            if matches:
                r=matches[0]; output[key]=entry(r[i]/1000,str(r[col]),url)
        if 'assets' in output and 'cash' in output:
            result[d.date().isoformat()]=output
    return ticker,result

def tsm(task):
    end,url=task
    tree=helpers['html'].fromstring(helpers['load'](url))
    rows=list(helpers['all_rows'](tree))
    # These statements present the balance sheet before income and cash-flow statements.
    rows=rows[:next((i for i,r in enumerate(rows) if r and re.match(r'^Net revenue',r[0],re.I)),len(rows))]
    def get(pattern, section=rows):
        try: return helpers['statement_value'](section,pattern)/1e6
        except ValueError: return None
    def split(pattern):
        return next((i for i,r in enumerate(rows) if r and re.match(pattern,r[0],re.I)),None)
    output={}
    for k,p in dict(assets=r'^(?:TOTAL|Total assets)$',equity=r'^(?:Equity attributable to (?:shareholders|owners) of the parent|Total equity attributable to (?:shareholders|owners) of the parent)',cash=r'^Cash and cash equivalents').items():
        v=get(p)
        if v is not None: output[k]=entry(v,p,url)
    current=split(r'^Total current assets'); noncurrent=split(r'^Total noncurrent assets')
    p=r'^Financial assets (?:at|measured at) (?:fair value through profit or loss|fair value through other comprehensive income|amortized cost)'
    for k,section in [('investments',rows[:current]),('longInvestments',rows[current:noncurrent])]:
        if current is None or noncurrent is None: continue
        values=[get(r'^'+re.escape(r[0])+r'$',section) for r in section if r and re.match(p,r[0],re.I)]
        if values and all(v is not None for v in values): output[k]=entry(sum(values),'Financial assets: FVPL, FVOCI and amortized cost',url)
    current=get(r'^Long.term liabilities\s*[-–]\s*current portion')
    bonds=get(r'^Bonds payable'); loans=get(r'^Long.term (?:bank )?loans')
    short=get(r'^Short.term (?:bank )?(?:loans|borrowings)')
    paper=get(r'^Commercial paper payable')
    if current is not None: output['currentDebt']=entry(current+(short or 0)+(paper or 0),'Current borrowing lines',url)
    if bonds is not None and loans is not None: output['longDebt']=entry(bonds+loans,'Bonds payable + long-term bank loans',url)
    return end,output

def main():
    out={k:{} for k in ('TSM','ASML','ARM')}
    tasks=list({(k,r['revenue']['links'][0]) for k in ('ASML','ARM') for r in quarters[k] if 'static-files' in r['revenue']['links'][0]})
    with ThreadPoolExecutor(max_workers=4) as pool:
        for k,rows in pool.map(workbook,sorted(tasks)):
            for end,v in rows.items(): out[k].setdefault(end,{}).update(v)
        tasks=[(r['end'],r['cash']['links'][0] if r['quarter']==4 else r['revenue']['links'][0]) for r in quarters['TSM'] if r['revenue']['basis']=='reported' or r['quarter']==4]
        for end,v in pool.map(tsm,tasks): out['TSM'][end]=v
    (root/'issuerBalance.json').write_text(json.dumps(out,indent=2)+'\n')
    print({k:len(v) for k,v in out.items()})

if __name__=='__main__': main()
