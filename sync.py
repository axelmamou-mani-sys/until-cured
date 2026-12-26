"""Update hero and public task list from reviewed records."""
import json,re
from pathlib import Path
def sync(root):
    path=root/'docs/index.html'
    jobs=json.loads((root/'docs/missions.json').read_text())
    if len(jobs)!=14:raise ValueError('Pilot requires 14 records')
    seen=set()
    for i,j in enumerate(jobs,1):
        if j['key']!=f'UC-{i:02}':raise ValueError('Unexpected key')
        u=j['proof']
        if u:
            if not re.fullmatch(r'https://github\.com/axelmamou-mani-sys/until-cured/(issues|pull)/[1-9][0-9]*(#issuecomment-[0-9]+)?',u) or u in seen:raise ValueError('Invalid or duplicate proof')
            seen.add(u)
    text=path.read_text()
    a=text.index('const jobs=');b=text.index('const data=jobs',a)
    path.write_text(text[:a]+'const jobs='+json.dumps(jobs,ensure_ascii=False).replace('<','\\u003c')+'\n'+text[b:])
if __name__=='__main__':sync(Path(__file__).parent)
