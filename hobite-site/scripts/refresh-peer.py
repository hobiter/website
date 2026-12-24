import json, subprocess, tempfile, datetime as dt
from pathlib import Path
cache=Path(tempfile.gettempdir())
def load(key,url):
    file=cache/('peer-'+key+'.json')
    if not file.exists():
        subprocess.run(['curl.exe','-fsSL','--retry','2','-A','Hobite Research research@hobite.capital' if 'sec.gov' in url else 'Mozilla/5.0',url,'-o',str(file)],check=True)
    return json.loads(file.read_bytes())
ids={'HOOD':1783879,'MU':723125,'SNDK':2023554,'VRT':1674101,'MRVL':1835632,'NVDA':1045810}
ids.update(CRDO=1807794,RDDT=1713445)
for t,c in ids.items():
    f=load(t,f'https://data.sec.gov/api/xbrl/companyfacts/CIK{c:010}.json')['facts']['us-gaap']
    p=load(t+'price',f'https://query1.finance.yahoo.com/v8/finance/chart/{t}?interval=1d&range=10y')['chart']['result'][0]
    date=dt.date.fromisoformat
    prices={dt.datetime.fromtimestamp(ts,dt.timezone.utc).date().isoformat():v for ts,v in zip(p['timestamp'],p['indicators']['quote'][0]['close']) if v}
    def facts(tags):
        for k in tags.split():
            for rows in f.get(k,{}).get('units',{}).values():
                yield from rows
    ends={x['end']:x for x in facts('Assets') if x['form'] in ('10-Q','10-K') and x['end']<=x['filed'] and (date(x['filed'])-date(x['end'])).days<130}
    def get(tags,days=0):
        for k in tags.split():
            for x in reversed(list(facts(k))):
                if x['end']==end and abs(((date(end)-date(x['start'])).days+1 if 'start' in x else 0)-days)<16:
                    return round(x['val']/(1 if k.startswith('Earnings') else 1e6),6)
    def diff(a,b):
        return None if None in (a,b) else round(a-b,6)
    flows=dict(rev='RevenueFromContractWithCustomerExcludingAssessedTax Revenues SalesRevenueNet',gross='GrossProfit',op='OperatingIncomeLoss',net='NetIncomeLoss',eps='EarningsPerShareDiluted',basic='WeightedAverageNumberOfSharesOutstandingBasic',dil='WeightedAverageNumberOfDilutedSharesOutstanding',rd='ResearchAndDevelopmentExpense',cfo='NetCashProvidedByUsedInOperatingActivities',cap='PaymentsToAcquirePropertyPlantAndEquipment PaymentsToAcquireProductiveAssets PaymentsToAcquireOtherProductiveAssets',sbc='ShareBasedCompensation',buy='PaymentsForRepurchaseOfCommonStock',div='PaymentsOfDividends PaymentsOfDividendsCommonStock')
    for x in reversed(list(facts('Assets'))):
        if x['end'] in ends and x['form'] in ('10-K','10-Q') and x['filed']<=ends[x['end']]['filed']:
            ends[x['end']]=x
    prices['2026-12-23']=p['meta']['regularMarketPrice']
    assert dt.datetime.fromtimestamp(p['meta']['regularMarketTime'],dt.timezone.utc).date().isoformat()=='2026-12-23'
    years=[]
    quarters=[]
    from peer_cover import cover
    covers=cover(c,load) if t in ('HOOD','RDDT') else {}
    if t=='RDDT': flows['cost']='CostOfGoodsAndServicesSold'
    dei=load(t,'')['facts']['dei'].get('EntityCommonStockSharesOutstanding',{}).get('units',{}).get('shares',[])
    prior={}
    for end,x in sorted(ends.items()):
        if end<'2015' or x['fp'] not in ('Q1','Q2','Q3','FY'): continue
        n={'Q1':1,'Q2':2,'Q3':3,'FY':4}[x['fp']]
        split=8 if t=='SNDK' else 1
        shares=get('CommonStockSharesOutstanding')
        if covers: shares=covers.get(end)
        if t=='MRVL': shares=next((z['val']/1e6 for z in dei if z['accn']==x['accn']),shares)
        cash=get('CashAndCashEquivalentsAtCarryingValue')
        debt=get('DebtAndCapitalLeaseObligations LongTermDebt')
        if debt is None and get('LongTermDebtNoncurrent')!=None: debt=get('LongTermDebtNoncurrent')+(get('LongTermDebtCurrent DebtCurrent') or 0)
        inv=sum(get(k) or 0 for k in ['AvailableForSaleSecuritiesDebtSecuritiesCurrent','AvailableForSaleSecuritiesDebtSecuritiesNoncurrent','DebtSecuritiesHeldToMaturityAmortizedCostAfterAllowanceForCreditLossCurrent','DebtSecuritiesCurrent']+(['EquitySecuritiesFVNINoncurrent'] if t=='SNDK' else []))
        row=dict(end=end,fy=x['fy'],source=f"https://www.sec.gov/Archives/edgar/data/{c}/{x['accn'].replace('-','')}/{x['accn']}-index.html",assets=get('Assets'),book=get('StockholdersEquity StockholdersEquityIncludingPortionAttributableToNoncontrollingInterest'),debt=debt,cash=cash,liquid=cash+inv if cash!=None else None,shares=shares*split if shares else None,price=next((round(prices[d],3) for d in sorted(prices,reverse=True) if d<=end),None))
        if t=='CRDO':
            row['liquid']=cash+(get('ShortTermInvestments') or 0)
        ytd={k:get(tag,n*91) for k,tag in flows.items()}
        q={}
        for k,tag in flows.items():
            v=get(tag,91)
            if v==None and prior.get('n')==n-1 and prior['fy']==x['fy'] and k!='eps':
                v=diff(ytd[k],prior[k])
                if k in ('dil','basic') and v!=None: v=ytd[k]+(n-1)*v
            q[k]=v
        prior=dict(ytd,n=n,fy=x['fy'])
        for values,dest,label in [(q,quarters,'Q'+str(n))]+([(ytd,years,'')] if n==4 else []):
            if not values['rev']: continue
            r=dict(row,**values,label=str(x['fy'])+label)
            for k in ('basic','dil','shares'):
                if r[k] and k!='shares': r[k]*=split
            if r['eps']!=None: r['eps']/=split
            elif r['dil'] and r['net']!=None: r['eps']=round(r['net']/r['dil'],4)
            if t=='RDDT': r['gross']=diff(r['rev'],r.pop('cost'))
            r['fcf']=diff(r['cfo'],r['cap'])
            dest.append(r)
    if t=='HOOD': output={}
    if covers:
        s=dict(end='2026-10-21' if t=='HOOD' else '2026-10-28',val=covers['2026-09-30']*1e6)
    else:
        s=dei[-1]
    assert s['val']>0
    if t=='NVDA':
        years=[]
        quarters=quarters[-4:]
    output[t]=dict(price=prices[max(prices)],date=max(prices),shares=s['val']*split/1e6,asof=s['end'],years=years,quarters=quarters[-24:])
    print(t,len(years),len(quarters),[(r['label'],r['rev'],r['fcf'],r['eps'],r['shares']) for r in quarters[-4:]],max(prices))
Path(__file__).resolve().parents[1].joinpath('app/research/_peers').mkdir(exist_ok=True)
Path(__file__).resolve().parents[1].joinpath('app/research/_peers/data.json').write_text(json.dumps(output,indent=1))
