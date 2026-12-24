"""Initial source snapshot only. Subsequent filing updates use peer_increment.py."""
import gzip
import json
import subprocess
from peer_increment import ROOT

for ticker, cik in {"ADBE":796343,"AAOI":1158114,"AGNC":1423689,"ARE":1035443}.items():
    for key, url in (
        (ticker,f"https://data.sec.gov/api/xbrl/companyfacts/CIK{cik:010}.json"),
        (ticker+"price",f"https://query1.finance.yahoo.com/v8/finance/chart/{ticker}?interval=1d&range=10y"),
    ):
        path=ROOT/(key+".json.gz")
        if path.exists():
            continue
        raw=subprocess.check_output(["curl.exe","-fsSL","--retry","2","-A","Hobite Research research@hobite.capital" if "sec.gov" in url else "Mozilla/5.0",url])
        json.loads(raw)
        path.write_bytes(gzip.compress(raw,mtime=0))
