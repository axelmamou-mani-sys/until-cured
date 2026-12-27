"""Offline release checks. From repo root run python3 -B verify.py with Node 24."""
import argparse
import ast
import json
from pathlib import Path
import subprocess
import sys
import tempfile

root = Path(__file__).resolve().parent
docs = root / 'docs'
parser = argparse.ArgumentParser()
parser.add_argument('--catalog', action='store_true', help='Refresh the JS task catalog first')
args = parser.parse_args()
def run(*cmd, quiet=False):
    subprocess.run(cmd, check=True, cwd=docs, stdout=subprocess.DEVNULL if quiet else None)

for path in [*root.glob('*.py'), *docs.glob('*.py')]:
    ast.parse(path.read_text(encoding='utf-8'), filename=str(path))
for path in [*root.glob('*.json'), *docs.glob('*.json')]:
    json.loads(path.read_text(encoding='utf-8'))
tasks = json.loads((docs/'missions.json').read_text())
assert len(set(m['key'] for m in tasks)) == len(tasks)
catalog = docs/'catalog.js'
if args.catalog:
    catalog.write_text('const jobs='+json.dumps(tasks, ensure_ascii=False, indent=2).replace('<', '\\u003c')+'\n')
assert json.loads(catalog.read_text().removeprefix('const jobs=')) == tasks
assert (docs/'verify9.js').read_text().strip() in (docs/'problems.html').read_text()
assert (docs/'CNAME').read_text().strip() == 'untilcured.org'
for suffix in ['js','cjs','mjs']:
    for path in docs.glob('*.'+suffix):
        run('node','--check',path.name)
run('node','-e',"""const fs=require('node:fs'),vm=require('node:vm')
for(const name of fs.readdirSync('.').filter(x=>x.endsWith('.html'))){
 for(const m of fs.readFileSync(name,'utf8').matchAll(/<script>([\\s\\S]*?)<\\/script>/gi))
  new vm.Script(m[1],{filename:name})
}""")
py = (sys.executable,'-B')
run(*py,'../agent.py','--offline',quiet=True)
with tempfile.TemporaryDirectory() as tmp:
    path = Path(tmp)/'synthetic.json'
    values = {}
    for task in json.loads((root/'tasks.json').read_text()):
        a, b = map(set, task['inputs'])
        i = task['id']
        values[str(i)] = sorted([a|b,a&b,a^b][i])
    path.write_text(json.dumps(values))
    run(*py,'../check.py',path)
run(*py,'donor_test.py')
run(*py,'optimal.py')
for file in ['home-test.cjs','problems-test.cjs','inbox-test.mjs']:
    run('node',file)
