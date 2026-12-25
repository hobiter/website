"""Adapt the existing Salesforce archive without fetching its historic filings."""
import json

def salesforce(root):
    d=json.loads((root/'_company-research/CRM.json').read_bytes())
    out={}
    for dest, key in [('years','annual'),('quarters','quarterly')]:
        out[dest]=[]
        for r in d[key]:
            row={k:r.get(v) for k,v in dict(rev='revenue',op='op',net='net',eps='eps',cfo='ocf',cap='capex',
                sbc='sbc',fcf='fcf',assets='assets',book='equity',cash='cash',current='investmentCurrent',
                long='investmentLong',liquid='liquid',debt='debt',lease='lease',shares='shares',end='end',fy='fy',source='source').items()}
            row.update(dict.fromkeys('gross basic dil rd buy div cost issuance float release price priceDate'.split()))
            filing=next((f for f in d['filings'] if f['url']==r['source']),{})
            row.update(label=str(r['fy'])+(f"Q{r['q']}" if r['q'] else ''),form=filing.get('form'),filed=filing.get('filed'),weightedEstimated=False,epsEstimated=False)
            out[dest].append(row)
    evidence={r['end']:r.get('facts',{}) for r in d['annual']+d['quarterly']}
    return out,evidence
