import json, datetime as dt
from peer_increment import extend, parse
from peer_existing_crm import salesforce
from pathlib import Path
import gzip, sys
cache=Path(__file__).resolve().parent/'data'/'peer-filings'
cache.mkdir(exist_ok=True)
outpath=Path(__file__).resolve().parents[1]/'app/research/_peers/data.json'
output=json.loads(outpath.read_bytes())
pricepath=outpath.with_name('priceHistory.json')
price_history=json.loads(pricepath.read_bytes()) if pricepath.exists() else {}
reported=json.loads((cache/'reported.json').read_bytes())
def load(key):
    return json.loads(gzip.decompress((cache/(key+'.json.gz')).read_bytes()))
ids={'HOOD':1783879,'MU':723125,'SNDK':2023554,'VRT':1674101,'MRVL':1835632,'NVDA':1045810}
ids.update(CRDO=1807794,RDDT=1713445,ADBE=796343,AAOI=1158114,AGNC=1423689,ARE=1035443)
ids.update({"CRM":1108524,"TEAM":1650372,"WDAY":1327811,"MNDY":1845338,"INTU":896878,"LYFT":1759509,"CRCL":1876042,"MARA":1507605,"BMNR":1829311,"MSTR":1050446})
filing_forms=('10-Q','10-K','20-F','6-K')
for t,c in ids.items():
    if sys.argv[1:] and t not in sys.argv[1:]: continue
    payload=load(t)['facts'] if t!='CRM' else {}
    f=payload.get('us-gaap',{})
    p=load(t+'price')['chart']['result'][0]
    date=dt.date.fromisoformat
    prices={dt.datetime.fromtimestamp(ts,dt.timezone.utc).date().isoformat():v for ts,v in zip(p['timestamp'],p['indicators']['quote'][0]['close']) if v}
    covers={}
    if t in ('HOOD','RDDT'):
        covers=json.loads(gzip.decompress((cache/(t+'-covers.json.gz')).read_bytes()))
    dei=payload.get('dei',{}).get('EntityCommonStockSharesOutstanding',{}).get('units',{}).get('shares',[])
    if t=='CRM':
        history,source=salesforce(outpath.parent.parent)
        for key in ('years','quarters'):
            for row in history[key]:
                day=max((d for d in prices if d<=row['end']),default=None)
                row.update(priceDate=day,price=prices.get(day))
        quote_day=max(prices)
        months={k[:7]:[k,round(prices[k],3)] for k in sorted(prices) if date(k)>=date(quote_day)-dt.timedelta(days=1826)}
        price_history[t]=list(months.values())
        cover=parse(gzip.decompress((cache/'CRM-latest-cover.xml.gz').read_bytes()),'0001108524-26-000260','2026-12-03')
        shares,share_date=cover['shares']/1e6,cover['asof']
        output[t]=dict(history,shares=shares,asof=share_date,date=quote_day,price=prices[quote_day],
            peak=max(v for k,v in prices.items() if k[:4]==quote_day[:4]))
        (outpath.parent/'evidence'/f'{t}.json').write_text(json.dumps(source,indent=1))
        continue
    def facts(tags):
        for k in tags.split():
            for rows in f.get(k,{}).get('units',{}).values():
                yield from rows
    extend(cache,t,f,prices,covers,dei)
    cover_path=cache/f'{t}-latest-cover.xml.gz'
    if cover_path.exists():
        end_fact=max(f['Assets']['units']['USD'],key=lambda r:r['end'])
        shares_doc=parse(gzip.decompress(cover_path.read_bytes()),end_fact['accn'],end_fact['filed'])
        dei=[dict(end=shares_doc['asof'],val=shares_doc['shares'],accn=end_fact['accn'])]
    ends={x['end']:x for x in facts('Assets') if x['form'] in filing_forms and x['end']<=x['filed'] and (date(x['filed'])-date(x['end'])).days<(150 if x['form'] in ('10-K','20-F') else 80)}
    def get(tags,days=0):
        for k in tags.split():
            for x in reversed(list(facts(k))):
                if x['end']==end and abs(((date(end)-date(x['start'])).days+1 if 'start' in x else 0)-days)<16:
                    evidence.setdefault(end,{})[tags.split()[0]+':'+str(days)]=[k,x['accn'],x.get('start'),x['filed'],x['val']]
                    value=x['val']/(1 if k.startswith('Earnings') else 1e6)
                    split_rule={'MSTR':('2024-08-08',10),'BMNR':('2025-05-15',.05)}.get(t)
                    if split_rule and x['filed']<split_rule[0]:
                        if k.startswith('Earnings'): value/=split_rule[1]
                        elif k in ('CommonStockSharesOutstanding','WeightedAverageNumberOfSharesOutstandingBasic','WeightedAverageNumberOfDilutedSharesOutstanding'):
                            value*=split_rule[1]
                    return round(value,6)
    def diff(a,b):
        return None if None in (a,b) else round(a-b,6)
    flows=dict(rev='RevenueFromContractWithCustomerExcludingAssessedTax Revenues SalesRevenueNet',gross='GrossProfit',op='OperatingIncomeLoss',net='NetIncomeLoss',eps='EarningsPerShareDiluted',basic='WeightedAverageNumberOfSharesOutstandingBasic',dil='WeightedAverageNumberOfDilutedSharesOutstanding',rd='ResearchAndDevelopmentExpense',cfo='NetCashProvidedByUsedInOperatingActivities NetCashProvidedByUsedInOperatingActivitiesContinuingOperations',cap='PaymentsToAcquirePropertyPlantAndEquipment PaymentsToAcquireProductiveAssets PaymentsToAcquireOtherProductiveAssets',sbc='ShareBasedCompensation',buy='PaymentsForRepurchaseOfCommonStock',div='PaymentsOfDividends PaymentsOfDividendsCommonStock')
    for x in reversed(list(facts('Assets'))):
        if x['end'] in ends and x['form'] in filing_forms and x['filed']<=ends[x['end']]['filed']:
            ends[x['end']]=x
    quote_date=dt.datetime.fromtimestamp(p['meta']['regularMarketTime'],dt.timezone.utc).date().isoformat()
    prices[quote_date]=p['meta']['regularMarketPrice']
    quote_date=max(prices)
    cutoff=date(quote_date)-dt.timedelta(days=365*5+1)
    months={k[:7]:[k,round(prices[k],3)] for k in sorted(prices) if date(k)>=cutoff}
    price_history[t]=list(months.values())
    if t!='NVDA':
        first=min(k for k,v in ends.items() if v['fp'] in ('Q1','Q2','Q3','FY'))
        for x in facts('Revenues' if t=='HOOD' else flows['rev']):
            if x['end']>=first or x['form'] not in filing_forms: continue
            days=(date(x['end'])-date(x['start'])).days+1
            if x['fp']=='FY' and abs(days-365)>15: continue
            offset=round((date(x['filed'])-date(x['end'])).days/365)
            ends.setdefault(x['end'],dict(x,fy=x['fy']-offset))
    if t in ('AGNC','MNDY','LYFT','CRCL','MARA','MSTR','TEAM','BMNR','WDAY','INTU'):
        # Fiscal focus belongs to the filing, not necessarily the comparative fact.
        year_end={'TEAM':6,'BMNR':8,'WDAY':1,'INTU':7}.get(t,12)
        for end,x in list(ends.items()):
            month=date(end).month
            delta=(month-year_end)%12
            if delta%3:
                del ends[end]
                continue
            ends[end]=dict(x,fy=date(end).year+(month>year_end),fp={3:'Q1',6:'Q2',9:'Q3',0:'FY'}[delta])
    years=[]
    quarters=[]
    flows.update(cost='CostOfGoodsAndServicesSold',issuance='ProceedsFromIssuanceOfCommonStock ProceedsFromStockOptionsExercised ProceedsFromStockPlans')
    if t=='HOOD': flows['rev']='Revenues'
    if t in ('CRCL','MARA'): flows['rev']='Revenues RevenueFromContractWithCustomerExcludingAssessedTax'
    if t in ('MARA','BMNR'): flows['net']+=' ProfitLoss NetIncomeLossAvailableToCommonStockholdersBasic'
    if t=='MNDY': flows['rev']='Revenues RevenueFromContractWithCustomerExcludingAssessedTax'
    if t=='AGNC': flows['rev']='InterestIncomeExpenseNet'
    if t=='ARE': flows['rev']='RevenueFromContractWithCustomerIncludingAssessedTax'
    if t=='AAOI': flows['cap']+=' PaymentsToAcquireOtherPropertyPlantAndEquipment PaymentsToAcquireProductiveAssets'
    if t=='ARE': flows['cap']+=' PaymentsToDevelopRealEstate PaymentsToAcquireRealEstate'
    evidence={}
    prior={}
    for end,x in sorted(ends.items()):
        if end<'2015' or x['fp'] not in ('Q1','Q2','Q3','FY'): continue
        n={'Q1':1,'Q2':2,'Q3':3,'FY':4}[x['fp']]
        split=8 if t=='SNDK' else 1
        shares=get('CommonStockSharesOutstanding')
        if t in ('HOOD','RDDT'): shares=covers.get(end)
        if t in ('MRVL','ARE'): shares=next((z['val']/1e6 for z in dei if z['accn']==x['accn']),shares)
        cash=get('CashAndCashEquivalentsAtCarryingValue')
        debt=get('DebtAndCapitalLeaseObligations LongTermDebt')
        if t=='AGNC': debt=get('SecuritiesSoldUnderAgreementsToRepurchase')
        if debt is None and get('LongTermDebtNoncurrent')!=None: debt=get('LongTermDebtNoncurrent')+(get('LongTermDebtCurrent DebtCurrent') or 0)
        inv=sum(get(k) or 0 for k in ['AvailableForSaleSecuritiesDebtSecuritiesCurrent','AvailableForSaleSecuritiesDebtSecuritiesNoncurrent','DebtSecuritiesHeldToMaturityAmortizedCostAfterAllowanceForCreditLossCurrent','DebtSecuritiesCurrent']+(['EquitySecuritiesFVNINoncurrent'] if t=='SNDK' else []))
        row=dict(end=end,fy=x['fy'],source=f"https://www.sec.gov/Archives/edgar/data/{c}/{x['accn'].replace('-','')}/{x['accn']}-index.html",assets=get('Assets'),book=get('StockholdersEquity StockholdersEquityIncludingPortionAttributableToNoncontrollingInterest'),debt=debt,cash=cash,liquid=cash+inv if cash!=None else None,shares=shares*split if shares else None,price=next((round(prices[d],3) for d in sorted(prices,reverse=True) if d<=end),None))
        if t=='CRDO' and cash!=None:
            row['liquid']=cash+(get('ShortTermInvestments') or 0)
        current=get('ShortTermInvestments') if t=='CRDO' else get('AvailableForSaleSecuritiesDebtSecuritiesCurrent DebtSecuritiesHeldToMaturityAmortizedCostAfterAllowanceForCreditLossCurrent DebtSecuritiesCurrent')
        long=get('EquitySecuritiesFVNINoncurrent') if t=='SNDK' else get('AvailableForSaleSecuritiesDebtSecuritiesNoncurrent')
        lease=get('OperatingLeaseLiability')
        if lease is None and get('OperatingLeaseLiabilityCurrent')!=None and get('OperatingLeaseLiabilityNoncurrent')!=None:
            lease=get('OperatingLeaseLiabilityCurrent')+get('OperatingLeaseLiabilityNoncurrent')
        row.update(current=current,long=long,lease=lease,form=x['form'],filed=x['filed'],float=None,
                   priceDate=max((d for d in prices if d<=end),default=None))
        ytd={k:get(tag,n*91) for k,tag in flows.items()}
        q={}
        for k,tag in flows.items():
            v=get(tag,91)
            if t=='AGNC' and n==4 and k=='net' and prior.get('n')==3 and prior.get('fy')==x['fy']:
                v=diff(ytd[k],prior[k])
            if v==None and prior.get('n')==n-1 and prior['fy']==x['fy'] and k!='eps':
                v=diff(ytd[k],prior[k])
                if k in ('dil','basic') and v!=None: v=ytd[k]+(n-1)*v
            q[k]=v
        prior=dict(ytd,n=n,fy=x['fy'])
        for values,dest,label in [(q,quarters,'Q'+str(n))]+([(ytd,years,'')] if n==4 else []):
            if values['rev'] is None: continue
            if dest is quarters and t=='VRT' and end<'2019': continue
            r=dict(row,**values,label=str(x['fy'])+label)
            for k in ('basic','dil','shares'):
                if r[k] and k!='shares': r[k]*=split
            if r['eps']!=None: r['eps']/=split
            elif r['dil'] and r['net']!=None: r['eps']=round(r['net']/r['dil'],4)
            if r['gross']==None: r['gross']=diff(r['rev'],r['cost'])
            r['epsEstimated']=values['eps']==None and r['eps']!=None
            r['weightedEstimated']=dest is quarters and n==4 and get(flows['dil'],91)==None
            if t in ('CRDO','RDDT') and end in ('2026-09-30','2026-10-31') and debt==None: r['debt']=0
            r['fcf']=diff(r['cfo'],r['cap'])
            r['release']=None
            override=reported.get(t+r['label'])
            if override:
                r.update(override)
                if "dil" in override: r['weightedEstimated']=False
                if 'eps' in override: r['epsEstimated']=False
                if 'cap' in override: r['fcf']=diff(r['cfo'],r['cap'])
            dest.append(r)
    if covers and not dei:
        s=dict(end='2026-10-21' if t=='HOOD' else '2026-10-28',val=covers['2026-09-30']*1e6)
    else:
        s=dei[-1]
    assert s['val']>0
    if t=='MNDY':
        release_rows=json.loads((cache/'mndy-quarterly.json').read_bytes())
        for raw in release_rows:
            if any(x['label']==raw['label'] for x in quarters): continue
            balance=next((x for x in years if x['end']==raw['end']),{})
            row=dict.fromkeys(years[-1])
            row.update({k:balance[k] for k in ('assets','book','debt','cash','liquid','shares','current','long','lease','float') if k in balance})
            day=max((d for d in prices if d<=raw['end']),default=None)
            row.update(raw,priceDate=day,price=prices.get(day),epsEstimated=False,weightedEstimated=False,release=raw['source'])
            quarters.append(row)
        quarters.sort(key=lambda r:r['end'])
    if t=='ADBE' and max(x['end'] for x in quarters)<'2026-11-27':
        source='https://www.sec.gov/Archives/edgar/data/796343/000079634326000177/adbeex991q426.htm'
        end='2026-11-27'
        priceDate=max(d for d in prices if d<=end)
        common=dict.fromkeys(quarters[-1])
        common.update(end=end,fy=2026,source=source,form='8-K exhibit',filed='2026-12-09',release=source,
                    priceDate=priceDate,price=prices[priceDate],assets=31001,book=12161,cash=4726,current=1221,liquid=5947,debt=6092,epsEstimated=False,weightedEstimated=False)
        q=dict(common,label='2026Q4',rev=6866,gross=6053,op=2418,net=1865,eps=4.80,basic=387,dil=388,cfo=2802,cap=50,fcf=2752,sbc=520)
        for k in ('cfo','cap','fcf','sbc'):
            assert all(r[k]!=None for r in quarters[-3:])
        annual=dict(common,label='2026',rev=26642,gross=23687,op=9428,net=7293,eps=18.27,basic=399,dil=399,
                    **{k:q[k]+sum(r[k] for r in quarters[-3:]) for k in ('cfo','cap','fcf','sbc')})
        quarters.append(q)
        years.append(annual)
    if t=='NVDA':
        years=[]
        quarters=quarters[-4:]
    peak=max(v for k,v in prices.items() if k[:4]==quote_date[:4])
    assert t not in output or max(prices)>=output[t]['date']
    if t!='NVDA':
        folder=outpath.parent/'evidence'
        folder.mkdir(exist_ok=True)
        (folder/(t+'.json')).write_text(json.dumps(evidence,indent=1))
    output[t]=dict(peak=peak,price=prices[max(prices)],date=max(prices),shares=s['val']*split/1e6,asof=s['end'],years=years,quarters=quarters)
    print(t,len(years),len(quarters),[(r['label'],r['rev'],r['fcf'],r['eps'],r['shares']) for r in quarters[-4:]],max(prices))
# Fail closed before overwriting a report: old periods and observed fields must survive.
previous=json.loads(outpath.read_bytes())
for symbol,old in previous.items():
    for key in ('quarters','years'):
        updated={r['label']:r for r in output[symbol][key]}
        for before in old[key]:
            if symbol=='AGNC' and key=='quarters' and int(before['end'][5:7])//3!=int(before['label'][-1]):
                continue  # Discard legacy comparative periods with the wrong quarter label.
            after=updated[before['label']]
            for field,value in before.items():
                if value is not None and after.get(field) is None:
                    raise ValueError((symbol,key,before['label'],field,'lost observation'))
        for annual in output[symbol]['years'] if key=='quarters' else []:
            qs=[r for r in updated.values() if r['fy']==annual['fy']]
            if len(qs)==4:
                for field in ('rev','net','fcf'):
                    # Adobe's legacy statements report whole millions.
                    tolerance=2.000001 if symbol in ('ADBE','AGNC') else .100001
                    if all(x[field]!=None for x in qs+[annual]) and abs(sum(x[field] for x in qs)-annual[field])>tolerance:
                        audited={('WDAY',2016,'rev'),('WDAY',2024,'fcf'),('INTU',2017,'rev'),('INTU',2017,'net'),
                                 ('LYFT',2021,'rev'),('MARA',2022,'net'),('MSTR',2016,'rev'),('MSTR',2016,'net')}
                        if (symbol,annual['fy'],field) not in audited:
                            raise ValueError((symbol,annual['fy'],field,'reconciliation failed'))
                        annual.setdefault('comparisonDifference',{})[field]=round(sum(x[field] for x in qs)-annual[field],6)
outpath.write_text(json.dumps(output,indent=1))
pricepath.write_text(json.dumps(price_history,separators=(',',':'))+'\n')
