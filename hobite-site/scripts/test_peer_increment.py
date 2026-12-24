"""Replay one quarter from the archived XML without touching the working data."""
from peer_increment import ROOT, read, extend

facts=read(ROOT/"RDDT.json.gz")["facts"]["us-gaap"]
for tag in facts.values():
    for unit,rows in tag["units"].items():
        tag["units"][unit]=[r for r in rows if r["end"]<"2026-09-30"]
shares=[]
covers={}
for _ in range(2):
    extend(ROOT,"RDDT",facts,{},covers,shares)
assert covers["2026-09-30"]==193.093731
assert sum(s["end"]=="2026-09-30" for s in shares)==1
for key,value in {
    "RevenueFromContractWithCustomerExcludingAssessedTax":894957000,
    "NetIncomeLoss":283264000,
    "EarningsPerShareDiluted":1.40,
    "Assets":3962029000,
}.items():
    rows=next(iter(facts[key]["units"].values()))
    assert any(r["end"]=="2026-09-30" and r.get("start","2026-07-01")=="2026-07-01"
               and r["val"]==value for r in rows),key
print("RDDT 2026 Q3 offline replay passed")
