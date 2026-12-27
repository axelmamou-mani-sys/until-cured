"""Rebuild the candidate index. Run in an empty folder with Python 3."""
import json,urllib.parse,urllib.request,datetime,time
from pathlib import Path
q="""(TITLE_ABS:"Ewing sarcoma" OR TITLE_ABS:"Ewing's sarcoma" OR TITLE_ABS:"Ewing sarcomas" OR TITLE_ABS:"Ewing family of tumors" OR TITLE_ABS:"rEECur") AND (PUB_TYPE:"randomized controlled trial" OR PUB_TYPE:"systematic review" OR PUB_TYPE:"practice guideline" OR PUB_TYPE:"meta-analysis" OR PUB_TYPE:"guideline" OR TITLE_ABS:"rEECur") AND SRC:MED AND FIRST_PDATE:[1900-01-01 TO 2026-12-27]"""
def get(**args):
 u='https://www.ebi.ac.uk/europepmc/webservices/rest/search?'+urllib.parse.urlencode(dict(format='json',pageSize=1000,**args))
 with urllib.request.urlopen(u,timeout=40) as r: return json.load(r)
if __name__=='__main__':
 a=get(query=q)
 rows=a['resultList']['result']
 if len(rows)!=a['hitCount']:raise RuntimeError('Paginate before exporting this result set')
 keys=['pmid','title','doi','journalTitle','pubYear','pubType','firstPublicationDate']
 papers={x['pmid']:{k:x.get(k,'') for k in keys} for x in rows}
 for x in rows:papers[x['pmid']]['author']=x.get('authorString','').split(',')[0]
 data=dict(source='Europe PMC / MED',query=q,retrieved=datetime.date.today().isoformat(),hits=a['hitCount'],papers=list(papers.values()))
 Path('evidence.json').write_text(json.dumps(data,ensure_ascii=False,indent=1))
 print(len(papers),[x for x in ('37651654','23091096','36522207','41832299') if x in papers])
