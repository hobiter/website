"""Initial source snapshot only. Subsequent filing updates use peer_increment.py."""
import gzip
import json
import sys
import subprocess
from peer_increment import ROOT, parse

tickers={"ADBE":796343,"AAOI":1158114,"AGNC":1423689,"ARE":1035443}
tickers.update({"CRM":1108524,"TEAM":1650372,"WDAY":1327811,"MNDY":1845338,"INTU":896878,"LYFT":1759509,"CRCL":1876042,"MARA":1507605,"BMNR":1829311,"MSTR":1050446})
for ticker, cik in tickers.items():
    if sys.argv[1:] and ticker not in sys.argv[1:]:
        continue
    for key, url in (
        (ticker,f"https://data.sec.gov/api/xbrl/companyfacts/CIK{cik:010}.json"),
        (ticker+"price",f"https://query1.finance.yahoo.com/v8/finance/chart/{ticker}?interval=1d&range=10y"),
    ):
        if key=="CRM":
            continue  # Its archived company-research dataset already contains the latest filing.
        path=ROOT/(key+".json.gz")
        if path.exists():
            continue
        raw=subprocess.check_output(["curl.exe","-fsSL","--retry","2","-A","Hobite Research research@hobite.capital" if "sec.gov" in url else "Mozilla/5.0",url])
        json.loads(raw)
        path.write_bytes(gzip.compress(raw,mtime=0))

covers={
    "CRM":(1108524,"0001108524-26-000260","crm-20261031","2026-12-03"),
    "WDAY":(1327811,"0001327811-26-000058","wday-20261031","2026-11-25"),
    "TEAM":(1650372,"0001650372-26-000054","team-20260930","2026-11-06"),
    "CRCL":(1876042,"0001876042-26-000311","crcl-20260930","2026-11-04"),
    "MSTR":(1050446,"0001050446-26-000060","mstr-20260930","2026-10-30"),
}
for ticker,(cik,accn,doc,filed) in covers.items():
    if sys.argv[1:] and ticker not in sys.argv[1:]:
        continue
    path=ROOT/f'{ticker}-latest-cover.xml.gz'
    if not path.exists():
        url=f"https://www.sec.gov/Archives/edgar/data/{cik}/{accn.replace('-','')}/{doc}_htm.xml"
        raw=subprocess.check_output(["curl.exe","-fsSL","--retry","2","-A","Hobite Research research@hobite.capital",url])
        path.write_bytes(gzip.compress(raw,mtime=0))
    d=parse(gzip.decompress(path.read_bytes()),accn,filed)
    print(ticker,d['asof'],d['shares'])
