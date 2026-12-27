import w from './inbox-worker.mjs'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const db=new DatabaseSync(':memory:')
db.exec(readFileSync('schema.sql','utf8'))

const DB={prepare(sql){return {run:()=>db.prepare(sql).run(),all:()=>({results:db.prepare(sql).all()}),bind(...args){const s=db.prepare(sql);return {all:()=>({results:s.all(...args)}),first:()=>s.get(...args),run:()=>({meta:s.run(...args)})}}}}}

DB.batch=async stmts=>{db.exec('BEGIN');try{let out=[];for(const s of stmts)out.push(await s.run());db.exec('COMMIT');return out}catch(e){db.exec('ROLLBACK');throw e}}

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

const peer=async (name,who,data={},status=200)=>{
 const origin='https://test.org', headers={'Content-Type':'application/json',Origin:origin}
 if(who)headers['oai-authenticated-user-id']=who
 const resp=await w.fetch(new Request(origin+'/v6/'+name,{method:'POST',headers,body:JSON.stringify(data)}),{DB})
 const val=await resp.json()
 assert.equal(resp.status,status,name+' '+JSON.stringify(val).slice(0,100))
 return val
}
const alice=(await peer('view','alice',{},404))
const addMember=async (who,role)=>{
 await peer('apply',who,{role,evidence:'https://example.org/staff',field:'Expertise in methodology'})
 const id='u'+(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('uc-review:'+who)).then(x=>Buffer.from(x).toString('hex'))).slice(0,20)
 db.prepare("UPDATE members6 SET role=? WHERE member=?").run(role,id)
 return id
}
const author=await addMember('orig','scientist')
await addMember('A','reviewer');await addMember('B','scientist');await addMember('C','scientist');await addMember('M','maintainer')
const addPaper=key=>{
 const ticket=crypto.randomUUID()
 db.prepare("INSERT INTO submissions(ticket,mission,contribution,source,limitations,assistance,created) VALUES(?,?,'test','https://example.org','unknown','ai',1)").run(ticket,key)
 db.prepare('INSERT INTO papers6(paper,ticket,mission,version,author,created) VALUES(?,?,?,1,?,1)').run(key,ticket,key,author)
}
addPaper('UC-09')
const vote={publish:true,independent:true,formal:true,verdict:'approve',ai:false,reason:'Review rationale contains an explicit methodological reason and limitation.',source:'https://example.org/methods'}
const decision={decision:'accepted',reason:vote.reason,checked:true,independent:true}
await peer('vote',null,vote,401)
await peer('vote','orig',vote,403)
await peer('vote','outsider',vote,403)
await peer('role','outsider',{role:'scientist'},403)
await peer('vote','A',{...vote,independent:false},403)
await peer('vote','A',{...vote,publish:false},403)
await peer('vote','A',vote)
await peer('vote','A',vote,403)
assert.equal((await peer('view','B')).reports.length,0)
await peer('decide','M',decision,403)
await peer('vote','B',{...vote,verdict:'changes'})
assert.equal((await peer('view','M')).state,'arbitration')
await peer('decide','M',decision,403)
await peer('vote','C',vote)
await peer('decide','orig',decision,403)
await peer('decide','A',decision,403)
await peer('decide','M',decision)
await peer('decide','M',decision,403)
assert.equal((await live()).accepted[0].mission,'UC-09')
const pub=await (await w.fetch(new Request('https://test.org/v6/paper?paper=UC-09'),{DB})).json()
assert.equal(pub.reports.length,3);assert.equal(pub.user,null)
assert(!JSON.stringify(pub).includes('ticket'))
assert.equal(pub.credits.length,3)
console.log('PASS V6 conflicts, roles, privacy, arbitration, finality, credit, progress')
const litp={approved:true,ticket:crypto.randomUUID(),mission:'PMID-23091096',assistance:'human',contribution:'Synthetic literature submission for workflow check',website:'',source:'https://pubmed.ncbi.nlm.nih.gov/23091096/',limitations:'Unverified'}
assert.equal((await call('submit',{...litp,source:'https://example.org'})).status,422)
assert.equal((await call('submit',{...litp,share:true})).status,401)
assert.equal((await call('submit',litp)).status,201)
console.log('PASS publication-specific submission and source match')
assert.equal((await call('submit',{...litp,ticket:crypto.randomUUID(),mission:'R01-1'})).status,201)
assert.equal((await call('submit',{...litp,ticket:crypto.randomUUID(),mission:'R09-3'})).status,400)
console.log('PASS roadmap scope')
import {bundle} from './build-worker.mjs'
const testWorkerText=bundle()
const mockedOwner='test-owner@example.org'
const isolated=testWorkerText.replace(/const OWNER6=[^,]+,SEED6=/,"const OWNER6=await hashForTest(),SEED6=").replace("await hashForTest()","'"+Buffer.from(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(mockedOwner))).toString('hex')+"'")
const fake=(await import('data:text/javascript;base64,'+Buffer.from(isolated).toString('base64'))).default
for (const mission of ['PMID-23091096','R01-1']){
 const item=db.prepare('SELECT rowid AS ref,* FROM submissions WHERE mission=? ORDER BY rowid DESC LIMIT 1').get(mission)
 const fingerprint=Buffer.from(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify([item.contribution,item.source,item.limitations])))).toString('hex')
 const release=()=>fake.fetch(new Request('https://test.org/v6/publish',{method:'POST',headers:{Origin:'https://test.org','Content-Type':'application/json','oai-authenticated-user-id':'test-owner','oai-authenticated-user-email':mockedOwner},body:JSON.stringify({ref:item.ref,checked:true,fingerprint})}),{DB})
 assert.equal((await release()).status,409)
 db.prepare('UPDATE submissions SET public_author=? WHERE ticket=?').run(author,item.ticket)
 assert.equal((await release()).status,200)
 assert.equal((await release()).status,409)
}
console.log('PASS moderated release of opted-in PMID and roadmap drafts only')

const journal=async()=>await (await w.fetch(new Request('https://test.org/v8/journal'),{DB})).json()
const decide8=async(who,body,status=200,op='decide')=>{
 const headers={Origin:'https://test.org','Content-Type':'application/json'}
 if(who)headers['oai-authenticated-user-id']=who
 const resp=await w.fetch(new Request('https://test.org/v8/'+op,{method:'POST',headers,body:JSON.stringify(body)}),{DB})
 const val=await resp.json();assert.equal(resp.status,status,JSON.stringify(val).slice(0,200));return val
}
const first8=await journal(),pr8=first8.proposal
assert.equal(first8.entries.length,1);assert.equal(pr8.kind,'overlap');assert.equal(first8.queue.length,0)
assert.equal(db.prepare('SELECT count(*) n FROM journal8').get().n,1)
assert(!JSON.stringify(first8).includes('Synthetic literature submission'))
assert(!JSON.stringify(first8).includes('ticket'))
const vote8={...decision,revision:first8.revision,id:pr8.id,verdict:'release'}
await api('pair',{mode:'once',limit:1,preferred:pr8.id},400)
await decide8(null,vote8,401);await decide8('M',vote8,403);await decide8('B',vote8,403)
db.exec("UPDATE members6 SET verified=55 WHERE role='scientist'")
await decide8('orig',vote8,403)
await decide8('B',{...vote8,revision:'older'},409)
await decide8('B',{...vote8,independent:false},422)
await decide8('B',{...vote8,reason:'x'},422)
await decide8('B',vote8)
await decide8('C',vote8,409)
assert.equal((await journal()).queue[0].id,pr8.id)
const run8=await pair('once',pr8.id)
assert.equal((await api('next',run8)).task,null)
const task8=await api('next',{...run8,sources:true})
assert.equal(task8.task.id,pr8.id)
const draft8={...run8,attempt:task8.attempt,answer:'A fictional cross-check of study identifiers to test a complete round trip.',limitations:'Only a fictional exercise'}
await api('submit',draft8,422)
await api('submit',{...draft8,source:pr8.source},201)
const voluntary={...litp,mission:pr8.id,ticket:crypto.randomUUID(),source:pr8.source}
await call('submit',voluntary).then(r=>assert.equal(r.status,201))
await call('submit',{...voluntary,ticket:crypto.randomUUID(),mission:'J-0000000000000000'}).then(r=>assert.equal(r.status,400))
const receipt8=db.prepare("SELECT ticket FROM papers6 WHERE paper='UC-09'").get().ticket
await call('withdraw',{ticket:receipt8})
assert.equal(db.prepare('SELECT count(*) n FROM journal8').get().n,0)
const reset8=await journal()
assert.equal(reset8.entries.length,0);assert.equal(reset8.queue.length,0)
await api('pair',{mode:'once',limit:1,preferred:pr8.id},400)
const next8={...vote8,id:reset8.proposal.id,revision:reset8.revision,verdict:'hold'}
await decide8('C',next8)
assert.notEqual((await journal()).proposal.id,next8.id)
assert.equal((await journal()).queue.length,0)
console.log('PASS coordinator privacy, independence, stale revision, hold, approval, web agent round trip, rollback on withdrawal')

const tests9={relapse:[17,8,23.8303545,.0419811,.8035336],imaging:[.293333,.202401,.404404,.415094,-.016667,.32,.236691,.416626,.653061,.036667],survival:[-.446287,.235722,-.083382,-.097982,.076170,-.264834,-.105282]}
const try9=async(path,id,person,params,status=200)=>{
 const headers={'Content-Type':'application/json',Origin:'https://test.org'}
 if(person)headers['oai-authenticated-user-id']=person
 const r=await w.fetch(new Request('https://test.org/v9/'+path+'?id='+id,params?{method:'POST',headers,body:JSON.stringify({version:1,...params})}:{}),{DB})
 const resp=await r.json();assert.equal(r.status,status,JSON.stringify(resp));return resp
}
for(const [id,values] of Object.entries(tests9)){
 const check=async values=>(await try9('check',id,null,{values})).pass
 assert(await check(values))
 assert(!await check([...values,4]))
 for(let j=0;j<values.length;j++)assert(!await check(values.map((x,i)=>i===j?x+.001:x)))
 let data={action:'filed',confirmed:true,seq:0,values}
 const act=(who,x={},code=201)=>try9('record',id,who,{...data,...x},code)
 await act(null,{},401);await act('B',{values:[0]},422);await act('B',{confirmed:false},400)
 await act('orig');await act('orig',{},409)
 const replay=(actor,body={},code=200)=>try9('reproduce',id,actor,{...data,...body},code)
 await replay(null,{},401)
 await replay('volunteer',{values:[0]},422)
 await replay('volunteer',{confirmed:false},422)
 assert.equal((await replay('orig')).counted,false)
 assert.equal((await replay('volunteer')).counted,true)
 assert.equal((await replay('volunteer')).counted,false)
 assert.equal((await try9('status',id)).checks,2)
 data={action:'receipt',seq:1,confirmed:true,note:'Independent scientific opinion in simulated environment only.',source:'https://pubmed.ncbi.nlm.nih.gov/37914801/'}
 await act('orig',{},403);await act('outsider',{},403);await act('B',{action:'study'},409)
 await act('B')
 data.seq=2
 await act('C',{action:'opinion',source:'javascript:alert(1)'},400)
 await act('B',{action:'opinion'});data.seq++
 await act('B',{action:'decision'},403)
 for(const action of ['hold','resume','decision','replication','sponsor','ethics','study','results','guidance','access','followup']){
  await act('C',{action});data.seq++
  if(action==='hold'){
   assert.equal((await try9('brief',id)).onHold,true)
   await replay('volunteer2',{},409)
  }
 }
 const out=await try9('status',id)
 assert.equal(out.next,null);assert.equal(out.events.length,14)
 assert(!JSON.stringify(out).includes(author))
}
await try9('status','constructor',null,null,404)
console.log('PASS 3 benchmarks, negative cases, independent reviews, evidence, hold and complete pathway')
for (const [id,values] of Object.entries(tests9)) {
 const response = await try9('brief',id)
 assert.equal(response.id,id)
 assert(!response.reference && !response.values && !response.summary)
 const run=await pair('once',id)
 assert.equal((await api('next',run)).task,null)
 const reserved=await api('next',{...run,aggregate:1,sources:true})
 assert.equal(reserved.task.id,id)
 assert.equal(reserved.task.contract.version,1)
 assert.equal(reserved.task.contract.priorStages.length,14)
 const attempt={...run,attempt:reserved.attempt}
 await api('beat',attempt)
 const draft={...attempt,answer:'Test reproduction using the source counts for '+id,source:reserved.task.source,limitations:'Synthetic only',version:1,values}
 await api('submit',{...draft,values:[0]},422)
 await api('submit',{...draft,source:'https://example.org/'},422)
 const rec=await api('submit',draft,201)
 assert.equal((await api('submit',draft)).receipt,rec.receipt)
 assert.equal((await api('watch',{control:run.control})).receipts[0].ticket,rec.receipt)
}
console.log('PASS three agent reservations, missing sources, numeric refusal, retry and private receipts')

// The only outgoing identity request in this test is intercepted here.
const realFetch=globalThis.fetch
const accountA=crypto.randomUUID(),accountB=crypto.randomUUID()
const token11=id=>'Bearer '+id+'.'+'x'.repeat(48)
globalThis.fetch=async (url,opts)=>{
 assert.equal(url,'https://yzlyanntpabcjifcksme.supabase.co/auth/v1/user')
 const id=opts.headers.Authorization.split(' ')[1].split('.')[0]
 if(![accountA,accountB].includes(id))return Response.json({},{status:401})
 return Response.json({id,email:id+'@example.org',email_confirmed_at:'today',app_metadata:{providers:['google']}})
}
const signed11=async (action,uid,body={},status=200)=>{
 const r=await w.fetch(new Request('https://test.org/v5/'+action,{method:'POST',headers:{Origin:'https://untilcured.org','Content-Type':'application/json',Authorization:token11(uid)},body:JSON.stringify(body)}),{DB})
 const out=await r.json();assert.equal(r.status,status,action+' '+out.error);return out
}
await signed11('mine',crypto.randomUUID(),{},401)
await api('mine',{},401)
const session11=await signed11('pair',accountA,{mode:'once',limit:1,preferred:'PMID-42372754'})
const actor11={client:crypto.randomUUID()}
await api('connect',{...actor11,invite:session11.invite,consent:true})
const job11=await api('next',{...actor11,sources:true})
assert.equal(job11.task.id,'PMID-42372754')
assert(!JSON.stringify(job11).includes(accountA))
const response11=await api('submit',{...actor11,attempt:job11.attempt,source:job11.task.source,answer:'Synthetic test of a literature review using only a public identifier.',limitations:'Test data only.'},201)
const item11={ticket:response11.receipt,consent:true}
assert.equal((await signed11('mine',accountB)).rows.length,0)
await signed11('offer',accountB,item11,409)
await signed11('offer',accountA,{ticket:item11.ticket},422)
await signed11('offer',accountA,item11)
await signed11('offer',accountA,item11,409)
const record11=db.prepare('SELECT rowid AS ref,* FROM submissions WHERE ticket=?').get(item11.ticket)
const fp11=Buffer.from(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify([record11.contribution,record11.source,record11.limitations])))).toString('hex')
const pub11=await fake.fetch(new Request('https://test.org/v6/publish',{method:'POST',headers:{Origin:'https://test.org','Content-Type':'application/json','oai-authenticated-user-id':'test-owner','oai-authenticated-user-email':mockedOwner},body:JSON.stringify({ref:record11.ref,checked:true,fingerprint:fp11})}),{DB})
assert.equal(pub11.status,200)
const paper11=(await pub11.json()).paper
assert.equal((await signed11('mine',accountA)).points,0)
const expert11=email=>w.fetch(new Request('https://test.org/v6/vote',{method:'POST',headers:{Origin:'https://test.org','Content-Type':'application/json','oai-authenticated-user-id':'C','oai-authenticated-user-email':email},body:JSON.stringify({...vote,paper:paper11})}),{DB})
assert.equal((await expert11(accountA+'@example.org')).status,403)
assert.equal((await expert11('other@example.org')).status,200)
assert.equal((await expert11('other@example.org')).status,403)
assert.equal((await signed11('mine',accountA)).points,1)
assert.equal((await signed11('mine',accountB)).points,0)
assert((await journal()).entries.some(x=>x.paper===paper11))
await call('withdraw',item11)
assert.equal((await signed11('mine',accountA)).points,0)
globalThis.fetch=realFetch
console.log('PASS account isolation, consent, duplicate protection, conflict, expert decision, point, journal, withdrawal')
