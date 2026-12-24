import re, json, subprocess, tempfile
from pathlib import Path

def cover(c, load):
    filings=load(str(c),f'https://data.sec.gov/submissions/CIK{c:010}.json')['filings']['recent']
    result={}
    for a,doc,form,end in zip(*(filings[k] for k in ['accessionNumber','primaryDocument','form','reportDate'])):
        if form not in ['10-Q','10-K'] or end<'2021': continue
        path=Path(tempfile.gettempdir())/(a+'.htm')
        if not path.exists():
            subprocess.run(['curl.exe','-fsSL','-A','Hobite Research research@hobite.capital',f"https://www.sec.gov/Archives/edgar/data/{c}/{a.replace('-','')}/{doc}",'-o',str(path)],check=True)
        html=path.read_text('utf-8')
        values=re.findall(r'<ix:nonFraction[^>]*EntityCommonStockSharesOutstanding[^>]*>([0-9,]+)',html,re.I)
        result[end]=sum(int(v.replace(',','')) for v in values)/1e6
    return result
