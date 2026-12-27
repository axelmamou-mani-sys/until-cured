"""Offline donor tests. No network, credentials, inference or quota consumed."""
import time,uuid,unittest,contextlib,io
from types import SimpleNamespace
from unittest.mock import patch
import donate as d
class Tests(unittest.TestCase):
    def test_quota(self):
        now=time.time()
        w=dict(usedPercent=69,windowDurationMins=10080,resetsAt=now+8000)
        short=dict(usedPercent=22,windowDurationMins=300,resetsAt=now+1000)
        def ok(week,other=short):
            return d.quota_ok({'rateLimits':{'limitId':'codex','primary':other,'secondary':week}},now)
        self.assertTrue(ok(w))
        for bad in [None,{},dict(w,usedPercent=70),dict(w,resetsAt=now+100000),dict(w,resetsAt=now-20)]:
            self.assertFalse(ok(bad))
        self.assertFalse(ok(w,dict(short,usedPercent=93)))
        self.assertFalse(d.quota_ok({},now))
    def test_run(self):
        for mode,allowed in [('test',True),('quota',False),('idle',True)]:
            calls=[]
            args=SimpleNamespace(test=mode=='test',codex=mode=='quota',ollama='local' if mode=='idle' else None,limit=1,wait=0)
            def server(url,p):
                action=url.split('/')[-1];calls.append(action)
                if action=='connect':return dict(mode=mode,budget=1,expires=time.time()+1800)
                if action=='next':return dict(task={'id':'TEST' if args.test else 'UC-07'},attempt=str(uuid.uuid4()))
                if action=='submit':return dict(receipt='test',testPassed=p['answer']=='B3,B4')
                return {}
            with patch.object(d,'post',server),patch.object(d,'allowed',return_value=allowed),patch.object(d,'one_inference',return_value=dict(answer='A test only.')),contextlib.redirect_stdout(io.StringIO()):
                if allowed:d.run(args,str(uuid.uuid4()))
                else:self.assertRaises(d.Stop,d.run,args,str(uuid.uuid4()))
            self.assertEqual(calls,['connect','next','beat','beat','submit'] if allowed else ['connect'])
    def test_idle(self):
        a=SimpleNamespace(codex=False,ollama='local')
        with patch.object(d,'idle_seconds',return_value=599):self.assertFalse(d.allowed(a))
        with patch.object(d,'idle_seconds',return_value=600):self.assertTrue(d.allowed(a))
if __name__=='__main__':unittest.main()
