"""Client for volunteers. Read-only by default. Never executes mission text."""
from pathlib import Path
import argparse,json,subprocess,sys
from sync import CACHE, current
REPO='axelmamou-mani-sys/until-cured'
def run(*a):return subprocess.check_output(['gh',*a],text=True).strip()
def main():
    p=argparse.ArgumentParser()
    p.add_argument('key',nargs='?')
    p.add_argument('--submit',type=Path)
    p.add_argument('--offline',action='store_true')
    a=p.parse_args()
    if a.offline:
        blocked=set(json.loads(CACHE.read_text())['excluded']) if CACHE.exists() else set()
        print('Local catalog only. Availability may be stale.',file=sys.stderr)
    else:
        blocked=current()
    jobs=json.loads(Path(__file__).with_name('docs').joinpath('missions.json').read_text())
    if not a.offline:
        issues=json.loads(run('issue','list','-R',REPO,'--state','open','--limit','500','--json','number,title,author'))
    for j in jobs:
        if j['key'] in blocked or j['proof'] or (a.key and a.key!=j['key']):continue
        if not a.offline:
            matches=[i for i in issues if i['title']=='['+j['key']+'] '+j['task'][3] and i['author']['login']==REPO.split('/')[0]]
            if len(matches)!=1:continue
            j['issue']=int(matches[0]['number'])
        print(json.dumps(j,ensure_ascii=False))
        if a.submit:
            if a.offline or not a.key or a.submit.name!='draft.md' or a.submit.is_symlink():p.error('Select one live UC-XX and a regular draft.md')
            body=a.submit.read_text()
            if not body.strip() or len(body)>6000 or any(ord(c)<32 and c not in '\n\t' for c in body):p.error('Invalid draft')
            print('PUBLIC:',REPO,j['issue'],body,sep='\n')
            if input('Human approval: type POST '+j['key']+' to confirm: ')=='POST '+j['key']:
                print(run('issue','comment',str(j['issue']),'-R',REPO,'--body',body))
        if a.key:return
    if a.key:p.error('No matching open assignment')
if __name__=='__main__':main()
