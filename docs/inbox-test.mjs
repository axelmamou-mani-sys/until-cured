import w from './inbox-worker.mjs'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const db=new DatabaseSync(':memory:')
db.exec(readFileSync('schema.sql','utf8'))

const DB={prepare(sql){return {run:()=>db.prepare(sql).run(),all:()=>({results:db.prepare(sql).all()}),bind(...args){const s=db.prepare(sql);return {all:()=>({results:s.all(...args)}),first:()=>s.get(...args),run:()=>({meta:s.run(...args)})}}}}}
let p={approved:true,ticket:crypto.randomUUID(),mission:'UC-02',assistance:'human',contribution:'Synthetic submission for workflow check',website:'',source:'',limitations:'Unverified'}
const call=(path,data=p,origin='https://test.org')=>w.fetch(new Request('https://test.org/'+path,{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify(data)}),{DB})
assert.equal((await call('submit')).status,422)
p.source='https://example.org'
assert.equal((await call('submit',p,'https://elsewhere.org')).status,403)
assert.equal((await call('submit',{...p,contribution:'test@example.com'})).status,400)
for(let i=0;i<2;i++)assert.equal((await call('submit')).status,201)
assert.equal(db.prepare('SELECT count(*) n FROM submissions').get().n,1)
assert.equal((await call('submit',{...p,mission:'UC-01'})).status,409)
assert.equal((await (await call('status')).json()).status,'pending')
assert.equal((await call('withdraw')).status,200)
assert.equal((await call('status')).status,404)
const h=await (await w.fetch(new Request('https://test.org/'),{DB})).text()
new Function(h.split('<script>')[1].split('</script>')[0])
console.log('PASS')
assert.equal((await call('review',{...p,action:'queue'})).status,403)
assert.equal((await call('submit',{...p,approved:false})).status,400)
const hit=body=>w.fetch(new Request('https://test.org/count',{method:'POST',headers:{Origin:'https://untilcured.org'},body}),{DB})
assert.equal((await hit('free text')).status,400)
for(let i=0;i<2;i++)assert.equal((await hit('mission')).status,204)
assert.equal(db.prepare('SELECT total FROM activity').get().total,2)
