"""Publish only when deliberately launched by the repository owner."""
import json,subprocess as sp,os,sys
from pathlib import Path
from agent import REPO,run
from sync import sync
os.chdir(Path(__file__).resolve().parent)
os.environ['GH_HOST']='github.com'
os.environ.pop('GH_REPO',None)
def git(*a):return sp.check_output(['git',*a],text=True).strip()
def publish():
    user=run('api','user','--jq','.login')
    if user!=REPO.split('/')[0]:sys.exit('Wrong GitHub account: '+user)
    if input('Public repository, Pages and 14 issues. Confirm by typing '+REPO+': ')!=REPO:sys.exit('Cancelled')
    sync(Path.cwd())
    if not Path('.git').exists():
        git('init','-b','main')
    if git('branch','--show-current')!='main':sys.exit('Expected main')
    if not git('log','--all','--oneline','-1'):
        git('add','--','docs','.github','LICENSE','LICENSE-content','AGENTS.md','README.md','CONTRIBUTING.md','GOVERNANCE.md','publish.py','tasks.json','check.py','agent.py','sync.py','.gitignore')
        git('-c','user.name='+user,'-c','user.email='+user+'@users.noreply.github.com','commit','-m','Until Cured V3 community pilot')
    if git('status','--porcelain'):sys.exit('Review local changes first.')
    if 'origin' not in git('remote').splitlines():
        run('repo','create',REPO,'--public','--source=.','--remote=origin','--push')
    else:
        if git('remote','get-url','origin') not in [f'{prefix}{REPO}{suffix}' for prefix in ('https://github.com/','git@github.com:') for suffix in ('','.git')]:sys.exit('Unexpected origin')
        git('push','-u','origin','main')
    titles=json.loads(run('issue','list','-R',REPO,'--state','all','--limit','500','--json','title'))
    for j in json.loads(Path('docs/missions.json').read_text()):
        key='['+j['key']+']'
        if any(x['title'].startswith(key) for x in titles):continue
        print(run('issue','create','-R',REPO,'--title',key+' '+j['task'][3],'--body',j['task'][5]+'\n\n'+j['task'][6]+'\n\nComment with public sources, uncertainties and AI disclosure. No personal data. Request independent review. Do not contact others on behalf of the project.'))
    endpoint='repos/'+REPO+'/pages'
    try:config=json.loads(run('api',endpoint))
    except sp.CalledProcessError:
        config=json.loads(run('api','--method','POST',endpoint,'-f','source[branch]=main','-f','source[path]=/docs'))
    print('Check deployment:',config.get('html_url'),config.get('status'))
if __name__=='__main__':publish()
