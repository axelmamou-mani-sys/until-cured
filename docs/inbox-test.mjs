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


DB.batch=async stmts=>{db.exec('BEGIN');try{let out=[];for(const s of stmts)out.push(await s.run());db.exec('COMMIT');return out}catch(e){db.exec('ROLLBACK');throw e}}
const api=async(path,p,code=200)=>{
 const res=await call('v5/'+path,p,'https://untilcured.org')
 const obj=await res.json();assert.equal(res.status,code,JSON.stringify(obj));return obj
}
const live=async()=>await (await w.fetch(new Request('https://test.org/v5/live'),{DB})).json()
async function pair(mode,preferred){
 const m=await api('pair',{mode,limit:mode==='idle'?3:1,preferred})
 const client=crypto.randomUUID()
 const init={client,invite:m.invite,consent:true}
 assert.equal((await api('connect',init)).id,m.id)
 await api('connect',{...init,client:crypto.randomUUID()},409)
 return {client,control:m.control}
}
const [a,b]=await Promise.all([pair('once','UC-01'),pair('once','UC-01')])
const [fa,fb]=await Promise.all([api('next',a),api('next',b)])
assert(fa.task&&fb.reason==='none_available')
assert.equal((await live()).active.length,1)
assert.equal((await api('watch',a)).state,'working')
assert.equal((await api('next',a)).attempt,fa.attempt)
const lease={...a,attempt:fa.attempt}
await api('beat',lease)
await api('submit',{...lease,answer:'incomplete'},422)
const packet={...lease,answer:'We help researchers check how well studies agree.',limitations:'This sentence needs a reader test.'}
const got=await api('submit',packet,201)
assert.equal((await api('submit',packet)).receipt,got.receipt)
assert.equal((await api('watch',a)).state,'complete')
assert.equal((await api('watch',a)).receipts[0].ticket,got.receipt)
assert.equal((await api('next',a)).reason,'budget')
assert.equal((await live()).received,1)
assert(!JSON.stringify(await live()).includes(got.receipt))
const b2=await api('next',b)
assert(b2.task)
await api('stop',b)
await api('beat',{...b,attempt:b2.attempt},410)
const demo=await pair('test')
const demoLease=await api('next',demo)
assert.equal((await live()).active.length,0)
assert((await api('submit',{...demo,attempt:demoLease.attempt,answer:'B4, B3'})).testPassed)
assert.equal((await live()).received,1)
const c=await pair('idle')
const c1=await api('next',c)
db.exec("UPDATE runs SET until_ts=1")
await api('beat',{...c,attempt:c1.attempt},409)
const c2=await api('next',c)
await api('release',{...c,attempt:c2.attempt})
assert.equal((await api('watch',c)).spent,2)
assert.equal((await api('next',c)).remaining,0)
await api('watch',{control:'x'},403)
await api('pair',{mode:'idle',limit:4},400)
console.log('PASS V5 concurrency, lease expiry, caps, private receipts, replay, test isolation and stop')
