"""Until Cured V5 donor. AGPL-3.0-only. Python 3.10+ macOS/Linux. Standard library only."""
import argparse, asyncio, contextlib, getpass, json, os, re, signal
import subprocess, sys, tempfile, time, urllib.error, urllib.request, uuid
from pathlib import Path

BASE='https://until-cured-contributions.rainer-schoo-3713.chatgpt.site/v5/'
# Fixed local prompts, never commands or documents supplied by the service.
TASKS={'UC-01': 'Rewrite “Help us reproduce findings across independent datasets” in one sentence a 12-year-old could understand.', 'UC-07': 'Define a conflict of interest and a rule for independent review.', 'UC-08': 'List the fields needed to compare two contradictory studies fairly.', 'UC-09': 'Describe how an independent reviewer should report uncertainties.', 'UC-11': 'Draft one open question about priorities for quality of life. Do not include personal stories.', 'UC-12': 'Draft a checklist for reporting follow-up duration and missing observations in public studies.', 'UC-13': 'List fields for tracking source, attribution, permissions and restrictions.', 'UC-14': 'Suggest two roles a community advisory group needs and explain why.'}
class Stop(Exception): pass
class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,*args,**kw): return None

def post(url,data,timeout=18):
    payload=json.dumps(data).encode()
    opener=urllib.request.build_opener(NoRedirect()) if url.startswith(BASE) else urllib.request.build_opener(urllib.request.ProxyHandler({}),NoRedirect())
    req=urllib.request.Request(url,data=payload,headers={'Content-Type':'application/json','User-Agent':'UntilCured-Volunteer/5'})
    try:
        with opener.open(req,timeout=timeout) as f:
            if f.headers.get_content_type()!='application/json':raise Stop('Expected JSON. No further work.')
            return json.loads(f.read(256000))
    except urllib.error.HTTPError as e:raise Stop('Service refused request (HTTP %s).'%e.code) from None
    except (OSError,ValueError):raise Stop('Connection failed. Check My work before retrying.') from None

def idle_seconds():
    if sys.platform=='darwin':
        data=subprocess.check_output(['/usr/sbin/ioreg','-c','IOHIDSystem'],timeout=4)
        match=re.search(rb'"HIDIdleTime"\s*=\s*(\d+)',data)
        if match:return int(match[1])/1e9
    elif sys.platform.startswith('linux'):
        return int(subprocess.check_output(['xprintidle'],timeout=4))/1000
    raise Stop('Cannot read idle time. No inference started.')

def quota_ok(result,now):
    if not isinstance(result,dict):return False
    r=(result.get('rateLimitsByLimitId') or {}).get('codex') or result.get('rateLimits') or {}
    if r.get('limitId') not in (None,'codex') or r.get('rateLimitReachedType'):return False
    windows=[r[k] for k in ('primary','secondary') if r.get(k) is not None]
    weekly=False
    for w in windows:
        pct=w.get('usedPercent');reset=w.get('resetsAt')
        if type(pct) not in (int,float) or not 0<=pct<70 or type(reset) not in (int,float) or reset<=now:return False
        if w.get('windowDurationMins')==10080 and 600<reset-now<=86400:weekly=True
    return weekly

def codex_env():
    return {k:v for k,v in os.environ.items() if k in ('PATH','HOME','USER','LANG','TMPDIR','CODEX_HOME','SSL_CERT_FILE','SYSTEMROOT')}

async def query_quota():
    proc=await asyncio.create_subprocess_exec('codex','app-server',stdin=-1,stdout=-1,stderr=-3,env=codex_env())
    async def request(idx,method,params):
        msg={'method':method,'params':params}
        if idx:msg['id']=idx
        proc.stdin.write((json.dumps(msg)+'\n').encode());await proc.stdin.drain()
        while idx:
            line=await proc.stdout.readline()
            if not line:raise Stop('Codex rate limit interface unavailable.')
            row=json.loads(line)
            if row.get('id')==idx and 'method' not in row:
                if not row.get('result'):raise Stop('Incomplete Codex response.')
                return row['result']
    try:
        await request(1,'initialize',{'clientInfo':{'name':'until_cured','title':'Until Cured','version':'5.0.0'}})
        await request(None,'initialized',{})
        acc=await request(2,'account/read',{'refreshToken':False})
        if (acc.get('account') or {}).get('type')!='chatgpt':return False
        limits=await request(3,'account/rateLimits/read',{})
        return quota_ok(limits,time.time())
    finally:
        if proc.returncode is None:
            with contextlib.suppress(ProcessLookupError):proc.kill()
        await proc.wait()

def allowed(args):
    if args.codex:return asyncio.run(asyncio.wait_for(query_quota(),20))
    if args.ollama:return idle_seconds()>=600
    return False

def infer(args,task):
    if task not in TASKS:raise Stop('Unknown mission.')
    prompt=('Prepare one English open science draft about the Ewing sarcoma pilot. '
        'No tools, files, shell, external actions, personal names, citations, patient data or medical advice. '
        'Never include invitations, links or codes in the research draft. The local client displays a separate optional invitation after delivery. '
        'Give JSON only, two strings: answer (60-1200 characters), limitations (15-300 characters). '
        'Explain what a human reviewer needs to check. Task: '+TASKS[task])
    if args.ollama:
        model=args.ollama
        if not re.fullmatch(r'[A-Za-z0-9._:/-]{1,120}',model) or 'cloud' in model.lower():raise Stop('Specify a local model.')
        base='http://127.0.0.1:11434/api/'
        info=post(base+'show',{'model':model})
        if not info.get('model_info') or info.get('remote_model') or info.get('remote_host'):raise Stop('Local model required.')
        data=post(base+'generate',{'model':model,'prompt':prompt,'format':'json','stream':False,'options':{'num_predict':600},'keep_alive':0},210)
        raw=data['response']
    else:
        with tempfile.TemporaryDirectory() as work:
            proc=subprocess.run(['codex','exec','--ephemeral','--ignore-user-config','--sandbox','read-only','--skip-git-repo-check','-'],
                input=prompt,text=True,stdout=-1,stderr=-3,env=codex_env(),cwd=work)
            if proc.returncode:raise Stop('Codex failed.')
            raw=proc.stdout
    obj=json.loads(raw)
    if not isinstance(obj,dict):raise Stop('Expected one draft.')
    out={k:obj[k].strip() for k in ('answer','limitations')}
    if any(not isinstance(obj[k],str) for k in out) or not (30<=len(out['answer'])<=2400 and 8<=len(out['limitations'])<=450):raise Stop('Length check failed.')
    if re.search(r'https?://|@|[0-9]{9}|sk-|ghp_|-----BEGIN|[\x00-\x08]',str(out),re.I):raise Stop('Unsafe output. Nothing submitted.')
    return out

def one_inference(args,task,beat):
    # Separate process group. The paired session credentials are never passed to the model.
    flags=['--codex'] if args.codex else ['--ollama',args.ollama]
    with tempfile.TemporaryFile() as output:
        p=subprocess.Popen([sys.executable,str(Path(__file__).resolve()),*flags,'--draft',task],stdout=output,stdin=-3,stderr=-3,start_new_session=True,env=codex_env())
        start=last=time.monotonic()
        try:
            while p.poll() is None:
                time.sleep(2)
                if time.monotonic()-start>240:raise Stop('Time limit.')
                if args.ollama and idle_seconds()<600:raise Stop('Keyboard or mouse active.')
                if time.monotonic()-last>=20:beat();last=time.monotonic()
            if p.returncode:raise Stop('No usable output from local client.')
            output.seek(0)
            return json.loads(output.read(14000))
        finally:
            if p.poll() is None:
                with contextlib.suppress(ProcessLookupError):os.killpg(p.pid,signal.SIGKILL)
                p.wait()

def run(args,invite):
    invited=False
    client=str(uuid.uuid4())
    def api(action,**data):return post(BASE+action,dict(client=client,**data))
    session=api('connect',invite=invite,consent=True)
    expected='test' if args.test else 'quota' if args.codex else 'idle'
    if session['mode']!=expected:raise Stop('Mode mismatch. Create a fresh pairing.')
    limit=min(args.limit,int(session['budget']),3)
    print('Paired.',expected,'Maximum attempts:',limit,flush=True)
    for i in range(limit):
        if not args.test:
            until=min(time.time()+args.wait*60,session['expires']-300)
            while not allowed(args):
                if time.time()>=until:raise Stop('Donation conditions not met. No new task.')
                print('Waiting for donation conditions…',flush=True)
                time.sleep(min(60,max(0,until-time.time())))
            if time.time()>=session['expires']-300:raise Stop('Session ending.')
        job=api('next',sources=False)
        if not job.get('task'):print('No mission:',job.get('reason'));return
        task=job['task']['id'];attempt=job['attempt']
        print('Reserved',task,flush=True)
        done=False
        try:
            def beat():api('beat',attempt=attempt)
            beat()
            if args.test:
                if task!='TEST':raise Stop('Unexpected assignment.')
                result={'answer':','.join(sorted({'B1','B3','B4'} & {'B2','B3','B4'}))}
            else:
                if task not in TASKS:raise Stop('Unknown task.')
                result=one_inference(args,task,beat)
            beat()
            response=api('submit',attempt=attempt,**result)
            done=True
            if args.test:
                if not response.get('testPassed'):raise Stop('Test failed.')
                print('Test passed. No contribution recorded.')
            else:
                print('Submitted for review. Private receipt:',response['receipt'])
                if not invited:
                    print('Optional: invite three friends. Copy only the next line, never your private receipt.')
                    print('Have five minutes to check a public reference for Ewing sarcoma research with your AI? https://untilcured.org/#challenge')
                    invited=True
        finally:
            if not done:
                with contextlib.suppress(Exception):api('release',attempt=attempt)
        if i+1<limit:time.sleep(10)

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    modes=parser.add_mutually_exclusive_group(required=True)
    modes.add_argument('--test',action='store_true')
    modes.add_argument('--codex',action='store_true',help='Use a signed-in Codex CLI only near weekly reset, if all windows have over 30 percent left.')
    modes.add_argument('--ollama',metavar='LOCAL_MODEL',help='Use a locally installed Ollama model after 10 idle minutes.')
    parser.add_argument('--limit',type=int,choices=[1,2,3],default=1)
    parser.add_argument('--wait',type=int,choices=range(0,1441),metavar='MINUTES',default=0)
    parser.add_argument('--draft',help=argparse.SUPPRESS)
    args=parser.parse_args()
    if args.draft:
        if args.test:raise Stop('Invalid mode.')
        print(json.dumps(infer(args,args.draft)));return
    if not sys.stdin.isatty():raise Stop('Run in an interactive terminal.')
    if not args.test:
        print('Authorize up to',args.limit,'model calls. Uses your own plan, possible charges or local power.')
        print('Drafts go to private human review, eligible for anonymous CC BY-SA 4.0 publication. No patient data.')
        if input('Type DONATE to continue: ')!='DONATE':return
    invite=getpass.getpass('One-time pairing code from untilcured.org: ').strip()
    if str(uuid.UUID(invite))!=invite:raise Stop('Invalid pairing code.')
    run(args,invite)

if __name__=='__main__':
    try:main()
    except KeyboardInterrupt:print('Stopped.');sys.exit(130)
    except Stop as e:print(e);sys.exit(1)
    except Exception:print('Stopped safely. Check prerequisites, model, quota and session.');sys.exit(1)
