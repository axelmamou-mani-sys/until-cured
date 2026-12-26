"""Offline self-check of a proposed JSON result. Never executes submissions."""
import json,sys
from pathlib import Path
d=json.loads(Path(sys.argv[1]).read_text())
tasks=json.loads(Path(__file__).with_name('tasks.json').read_text())
if type(d)!=dict or set(d)!={'0','1','2'}:sys.exit('Expected keys 0, 1, 2')
for t in tasks:
    i=t['id']
    a,b=map(set,t['inputs'])
    v=d[str(i)]
    if not isinstance(v,list) or not all(type(x)==str for x in v) or sorted(v)!=sorted([a|b,a&b,a^b][i]):
        sys.exit('Check failed: '+str(i))
print('3 synthetic checks passed. No scientific approval.')
