"""Archive one SEC extracted XBRL instance. No bulk history downloads."""
import argparse
import datetime as dt
import gzip
import json
from pathlib import Path
import re
import subprocess
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent / "data" / "peer-filings"


def parse(xml, accession, filed):
    root = ET.fromstring(xml)
    contexts = {c.attrib["id"]: c for c in root.findall("{*}context")}
    def field(name):
        return root.findtext("{*}" + name)
    end = field("DocumentPeriodEndDate")
    fy = int(field("DocumentFiscalYearFocus"))
    fp = field("DocumentFiscalPeriodFocus")
    form = field("DocumentType")
    if form not in ("10-Q", "10-K") or not end or fp not in ("Q1","Q2","Q3","FY"):
        raise ValueError("Expected a 10-Q or 10-K")
    facts, counts = {}, {}
    for node in root:
        ctx = contexts.get(node.get("contextRef"))
        if ctx is None or node.text is None:
            continue
        tag = node.tag.split("}")[-1]
        date = ctx.findtext(".//{*}instant") or ctx.findtext(".//{*}endDate")
        if tag == "EntityCommonStockSharesOutstanding":
            counts.setdefault(date, []).append(int(node.text))
        if date != end or "fasb.org/us-gaap" not in node.tag or ctx.find(".//{*}segment") is not None:
            continue
        if not node.get("unitRef"):
            continue
        try:
            value = float(node.text)
        except ValueError:
            continue
        fact = dict(val=value, end=end, filed=filed, accn=accession, form=form, fy=fy, fp=fp)
        start = ctx.findtext(".//{*}startDate")
        if start:
            fact["start"] = start
        facts.setdefault(tag, []).append(fact)
    if "Assets" not in facts or not counts:
        raise ValueError("Check instance tags before importing")
    asof = max(counts)
    return dict(end=end, asof=asof, shares=sum(counts[asof]), facts=facts)


def read(path):
    return json.loads(gzip.decompress(path.read_bytes()))


def extend(cache,ticker,facts,prices,covers,series):
    for path in sorted(cache.glob(ticker+"-????-??-??-*.xml.gz")):
        # Sidecar holds only quote observations since the previous snapshot.
        meta = read(path.with_suffix("").with_suffix(".json.gz"))
        if any(x.get("accn")==meta["accession"] for x in series) or meta["end"] <= max(x["end"] for x in facts["Assets"]["units"]["USD"]):
            continue
        item = parse(gzip.decompress(path.read_bytes()),meta["accession"],meta["filed"])
        for tag, rows in item["facts"].items():
            units = facts.setdefault(tag, {"units":{}})["units"]
            units.setdefault(next(iter(units),"USD"),[]).extend(rows)
        covers[item["end"]] = item["shares"]/1e6
        series.append(dict(end=item["end"],val=item["shares"],accn=meta["accession"]))
        prices.update(meta["prices"])


if __name__ == "__main__":
    cli = argparse.ArgumentParser()
    cli.add_argument("ticker")
    cli.add_argument("accession")
    cli.add_argument("document",help="Primary filing name, e.g. rddt-20260930.htm")
    cli.add_argument("filed",type=dt.date.fromisoformat)
    args = cli.parse_args()
    t = args.ticker
    if not re.fullmatch("[A-Z]+",t) or not re.fullmatch(r"\d{10}-\d{2}-\d{6}",args.accession) or not re.fullmatch(r"[A-Za-z0-9_-]+\.htm",args.document):
        cli.error("Invalid ticker, accession or primary filename")
    cik = int(read(ROOT/(t+".json.gz"))["cik"])
    prefix = ROOT/(t+"-"+args.filed.isoformat()+"-"+args.accession)
    path = prefix.with_suffix(".xml.gz")
    meta = prefix.with_suffix(".json.gz")
    if path.exists() and meta.exists():
        print("Already archived:",args.accession)
        raise SystemExit
    def fetch(url):
        return subprocess.check_output(["curl.exe","-fsSL","--retry","2","-A","Hobite Research research@hobite.capital",url])
    url = f"https://www.sec.gov/Archives/edgar/data/{cik}/{args.accession.replace('-','')}/{args.document[:-4]}_htm.xml"
    xml = gzip.decompress(path.read_bytes()) if path.exists() else fetch(url)
    item = parse(xml,args.accession,args.filed.isoformat())
    if int(ET.fromstring(xml).findtext("{*}EntityCentralIndexKey")) != cik:
        raise ValueError("CIK mismatch")
    if not path.exists():
        path.write_bytes(gzip.compress(xml,mtime=0))
    prior = json.loads((ROOT.parents[2]/"app/research/_peers/data.json").read_bytes())[t]
    prices = {}
    if item["end"] > prior["quarters"][-1]["end"]:
        start = int(dt.datetime.fromisoformat(prior["date"]+"T00:00:00+00:00").timestamp())+86400
        stop = int(dt.datetime.now(dt.timezone.utc).timestamp())
        if start<stop:
            result=json.loads(fetch(f"https://query1.finance.yahoo.com/v8/finance/chart/{t}?interval=1d&period1={start}&period2={stop}"))["chart"]["result"][0]
            prices={dt.datetime.fromtimestamp(ts,dt.timezone.utc).date().isoformat():v for ts,v in zip(result["timestamp"],result["indicators"]["quote"][0]["close"]) if v is not None}
    meta.write_bytes(gzip.compress(json.dumps(dict(accession=args.accession,filed=args.filed.isoformat(),end=item["end"],prices=prices)).encode(),mtime=0))
    print(t,item["end"],item["asof"],item["shares"],len(item["facts"]))
