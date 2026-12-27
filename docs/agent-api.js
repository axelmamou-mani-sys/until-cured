// Until Cured • AGPL-3.0-only. The receipt is a bearer capability. Never log request bodies.
const response=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}})
const valid=id=>typeof id==='string' && /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(id)
const clean=(s,n)=>typeof s==='string' && s.length<=n && !/[\x00-\x08\x0b-\x1f\u007f]|\S+@\S+|(?:\d[ .-]){8,}\d|(?:sk-|ghp_)[\w-]{15,}/i.test(s)
// Agent API. All secrets travel in POST bodies. The public feed contains no free text.
const safeTasks=['UC-01','UC-07','UC-08','UC-09','UC-11','UC-12','UC-13','UC-14']
const withSource={'UC-02':'https://pubmed.ncbi.nlm.nih.gov/36476851/','UC-10':'https://www.cancer.gov/types/bone/patient/ewing-treatment-pdq'}
const pool=()=>missions.filter(x=>!x.proof&&(safeTasks.includes(x.key)||withSource[x.key]))
const uuid=()=>crypto.randomUUID()
const token=x=>valid(x)&&x[14]==='4'&&'89ab'.includes(x[19])
const one=async(db,sql,...args)=>db.prepare(sql).bind(...args).first()
const many=async(db,sql,...args)=>(await db.prepare(sql).bind(...args).all()).results
const query=async(db,sql,...args)=>db.prepare(sql).bind(...args).run()
const stamp=()=>Math.floor(Date.now()/1000)
const testTask={id:'TEST',title:'Connection test',assignment:'Return just the IDs shared by A=[B1,B3,B4] and B=[B2,B3,B4], separated by a comma.',source:''}
async function brief5(r,db){
 if(Object.hasOwn(contracts,r.mission)){
  const contract=await contractFor(db,r.mission)
  const task={id:r.mission,title:contract.title,source:contract.sources[0],assignment:contract.problem,contract}
  return {task,attempt:r.attempt,until:r.until_ts,remaining:r.budget-r.spent}
 }
 const assigned=extended11(r.mission)
 if(assigned)return {task:assigned,attempt:r.attempt,until:r.until_ts,remaining:r.budget-r.spent}
 const extra=await approved8(db,r.mission)
 const x=pool().find(j=>j.key===r.mission)
 const task=r.mode==='test'?testTask:extra?{id:extra.id,title:extra.title[0],assignment:extra.brief[0],source:extra.source}:x?{id:x.key,title:x.task[3],assignment:x.task[5],source:withSource[x.key]||''}:null
 return {task,attempt:r.attempt,until:r.until_ts,remaining:r.budget-r.spent}
}
async function route5(req,u,db){
 const action=u.pathname.slice(4), now=stamp(), origin=req.headers.get('Origin')
 const allowed=['https://untilcured.org','https://www.untilcured.org',u.origin]
 if(origin&&!allowed.includes(origin))return response({error:'origin'},403)
 const headers={'Cache-Control':'no-store','Access-Control-Allow-Origin':origin||'*','Vary':'Origin','Access-Control-Allow-Methods':'GET,POST,OPTIONS','Access-Control-Allow-Headers':'Content-Type, Authorization','Access-Control-Max-Age':'3600'}
 const send=(info,status=200)=>Response.json(info,{status,headers})
 const err=(error,status=400)=>send({error},status)
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers})
 try{
 if(action==='live'&&req.method==='GET'){
 const active=await many(db,"SELECT mission,started,beat FROM runs WHERE mode!='test' AND mission IS NOT NULL AND stopped IS NULL AND expires>? AND until_ts>? ORDER BY beat DESC LIMIT 50",now,now)
 const totals=await one(db,"SELECT count(*) AS received,count(CASE WHEN status IN ('pending','reviewing') THEN 1 END) AS pending FROM submissions WHERE run_id IS NOT NULL")
 const latest=await many(db,'SELECT mission,created,status FROM submissions WHERE run_id IS NOT NULL ORDER BY created DESC LIMIT 6')
 const accepted=await many(db,"SELECT p.mission,p.paper "+subst6+"WHERE p.decision='accepted'")
 return send({now,active,latest,...totals,accepted,open:pool().filter(x=>!accepted.some(a=>a.mission===x.key)).length})
 }
 if(req.method!=='POST'||!['application/json','text/plain'].includes((req.headers.get('content-type')||'').split(';')[0])||Number(req.headers.get('content-length'))>15000)return err('request')
 const text=await req.text()
 if(text.length>10000)return err('size')
 let p
 try{p=JSON.parse(text)}catch{return err('json')}
 if(!p||typeof p!=='object')return err('object')
 const personal=action==='mine'||action==='offer'
 const auth=personal||action==='pair'&&req.headers.has('authorization')
 const actor=auth?await volunteer11(req):null
 if(auth&&!actor)return err('sign_in',401)
 if(personal)return await personal11(action,db,actor.member,p,send,err)
 if(action==='pair'){
 if(!['once','idle','quota','test'].includes(p.mode)||![1,2,3].includes(p.limit)||(!['idle','quota'].includes(p.mode)&&p.limit!==1))return err('budget')
 if(p.preferred&&!(p.mode==='once'&&(Object.hasOwn(contracts,p.preferred)||extended11(p.preferred)||await approved8(db,p.preferred)))&&!pool().some(j=>j.key===p.preferred))return err('manual_only')
 const id=uuid(),invite=uuid(),control=uuid()
 await query(db,"DELETE FROM runs WHERE (client IS NULL AND created<?) OR expires<?",now-1800,now-604800)
 const res=await query(db,'INSERT INTO runs(id,invite,control,mode,created,expires,budget,preferred) SELECT ?,?,?,?,?,?,?,? WHERE (SELECT COUNT(*) FROM runs WHERE created>?)<500',id,invite,control,p.mode,now,now+86400,p.limit,p.preferred||null,now-3600)
 if(!res.meta.changes)return err('busy',429)
 if(actor){
  await query(db,'DELETE FROM run_owners11 WHERE NOT EXISTS(SELECT 1 FROM runs WHERE id=run_id) AND NOT EXISTS(SELECT 1 FROM submissions s WHERE s.run_id=run_owners11.run_id)')
  await query(db,'INSERT INTO run_owners11 VALUES (?,?,?)',id,actor.member,actor.contact)
 }
 return send({id,invite,control,redeemBy:now+1800,expires:now+86400,mode:p.mode,limit:p.limit})
 }
 if(action==='connect'){
 if(!token(p.invite)||!token(p.client)||p.client===p.invite||p.consent!==true)return err('consent_and_new_client_required')
 const row=await one(db,"UPDATE runs SET invite=NULL,client=?,beat=? WHERE invite=? AND client IS NULL AND stopped IS NULL AND created>? AND NOT EXISTS(SELECT 1 FROM runs WHERE client=?) RETURNING id,mode,budget,expires",p.client,now,p.invite,now-1800,p.client)
 if(!row)return err('invalid_or_used',409)
 return send(row)
 }
 if(action==='watch'||action==='stop'){
 if(!token(p.control))return err('private_control',403)
 if(action==='stop')await query(db,'UPDATE runs SET stopped=?,until_ts=NULL,invite=NULL WHERE control=? AND stopped IS NULL',now,p.control)
 const r=await one(db,'SELECT * FROM runs WHERE control=?',p.control)
 if(!r)return err('unknown',404)
 const receipts=await many(db,'SELECT ticket,mission,status,created FROM submissions WHERE run_id=? ORDER BY created DESC',r.id)
 const state=r.stopped?'stopped':r.expires<=now||(!r.client&&now>=r.created+1800)?'expired':!r.client?'waiting':r.until_ts>now?(r.beat>=now-90?'working':'quiet'):r.spent>=r.budget?'complete':r.beat<now-90?'quiet':'connected'
 return send({now,state,mode:r.mode,spent:r.spent,budget:r.budget,mission:r.mission,beat:r.beat,until:r.until_ts,receipts})
 }
 if(!token(p.client))return err('client',403)
 const r=await one(db,'SELECT * FROM runs WHERE client=?',p.client)
 if(!r)return err('unknown',403)
 if(r.stopped||r.expires<=now)return err('session_ended',410)
 if(action==='next'){
 if(r.until_ts>now)return send(await brief5(r,db))
 if(r.spent>=r.budget)return send({task:null,reason:'budget'})
 const finished=await many(db,"SELECT p.mission "+subst6+"WHERE p.decision='accepted'")
 let keys=r.mode==='test'?['TEST']:pool().filter(x=>!finished.some(f=>f.mission===x.key)&&(p.sources===true||!withSource[x.key])&&(!r.preferred||r.preferred===x.key)).map(x=>x.key)
 if(r.mode==='once'&&p.sources===true){
 const agenda=await agenda8(db)
 keys=[...agenda.queue.filter(x=>!r.preferred||x.id===r.preferred).map(x=>x.id),...keys]
 }
 if(r.mode==='once'&&p.sources===true&&extended11(r.preferred))keys=[r.preferred]
 const requested=Object.hasOwn(contracts,r.preferred)
 if(r.mode==='once'&&p.sources===true&&p.aggregate===1&&(!r.preferred||requested)){
  const available=Object.keys(contracts).filter(id=>!requested||r.preferred===id)
  keys=[...available,...keys]
 }
 if(!keys.length)return send({task:null,reason:'no_compatible_task'})
 // One SQLite write serializes selection and reservation. At most two independent drafts per task.
 const explicit=requested&&r.mode==='once'&&keys.includes(r.preferred)
 const pick=explicit?'preferred':r.mode==='test'?"'TEST'":`(SELECT k.value FROM json_each(?) k WHERE
 NOT EXISTS (SELECT 1 FROM papers6 j WHERE j.mission=k.value AND (j.decision IS NULL OR j.decision='accepted'))
 AND NOT EXISTS (SELECT 1 FROM runs a WHERE a.mission=k.value AND a.until_ts>? AND a.stopped IS NULL)
 AND NOT EXISTS (SELECT 1 FROM submissions s WHERE s.run_id=? AND s.mission=k.value)
 AND (SELECT count(*) FROM submissions s WHERE s.mission=k.value AND s.run_id IS NOT NULL AND s.status NOT IN ('declined','revision requested'))<2
 ORDER BY CASE WHEN k.value LIKE 'J-%' THEN 0 WHEN k.value IN ('imaging','survival','relapse') THEN 1 ELSE 2 END,(SELECT count(*) FROM submissions s WHERE s.mission=k.value),random() LIMIT 1)`
 const params=explicit||r.mode==='test'?[]:[JSON.stringify(keys),now,r.id]
 const updated=await one(db,`UPDATE runs SET mission=${pick},spent=spent+1,started=?,beat=?,until_ts=min(expires,?),attempt=? WHERE id=? AND stopped IS NULL AND (until_ts IS NULL OR until_ts<=?) AND spent<budget RETURNING *`,...params,now,now,now+600,uuid(),r.id,now)
 if(!updated)return err('retry',409)
 if(!updated.mission){
 await query(db,'UPDATE runs SET until_ts=NULL,attempt=NULL,spent=spent-1 WHERE id=? AND attempt=?',r.id,updated.attempt)
 return send({task:null,reason:'none_available'})}
 // The attempt budget is charged once per reservation even on release or timeout.
 return send(await brief5(updated,db))
 }
 if(!token(p.attempt))return err('attempt')
 if(action==='submit'){
 const old=await one(db,'SELECT ticket FROM submissions WHERE run_id=? AND attempt=?',r.id,p.attempt)
 if(old)return send({receipt:old.ticket,duplicate:true})
 }
 if(!r.mission||r.attempt!==p.attempt||r.until_ts<=now)return err('lease_ended',409)
 if(action==='beat'){
 const current=await one(db,'UPDATE runs SET beat=?,until_ts=min(expires,started+1800,?) WHERE id=? AND attempt=? AND until_ts>? AND stopped IS NULL RETURNING until_ts',now,now+600,r.id,r.attempt,now)
 return current?send({until:current.until_ts}):err('stopped',409)
 }
 if(action==='release'||(r.mode==='test'&&action==='submit')){
 if(action==='submit'&&(typeof p.answer!=='string'||p.answer.replaceAll(' ','').split(',').sort().join(',')!=='B3,B4'))return err('wrong_test_result',422)
 const fin=await query(db,'UPDATE runs SET mission=NULL,attempt=NULL,until_ts=NULL,beat=? WHERE id=? AND attempt=? AND stopped IS NULL AND until_ts>?',now,r.id,r.attempt,now)
 return fin.meta.changes?send({released:true,testPassed:action==='submit'}):err('lease_ended',409)
 }
 if(action!=='submit')return err('unknown_action',404)
 const {answer,limitations,source=''}=p
 const assigned=extended11(r.mission)
 if(assigned?.source&&source!==assigned.source)return err('source_required',422)
 const numeric=Object.hasOwn(contracts,r.mission)
 if(numeric){
  if((await contractFor(db,r.mission)).onHold)return err('on_hold',409)
  if(p.version!==1||source!==contracts[r.mission].sources[0])return err('source_or_version',422)
  if(!verify9(r.mission,p.values))return err('numeric_mismatch',422)
 }

 const extra=await approved8(db,r.mission)
 if(extra&&source!==extra.source)return err('source_required',422)
 if(!clean(answer,2400)||answer.trim().length<30||!clean(limitations,450)||limitations.trim().length<8||!clean(source,400)||(!numeric&&!assigned&&!extra&&!pool().some(x=>x.key===r.mission)))return err('check_fields',422)
 if(withSource[r.mission]&&source!==withSource[r.mission])return err('source_required',422)
 if(source){try{const url=new URL(source);if(url.protocol!=='https:'||url.password||url.username)return err('source',422)}catch{return err('source',422)}}
 if(numeric&&(await one(db,"SELECT 1 FROM papers6 WHERE mission=? AND decision='accepted'",r.mission)))return err('already_accepted',409)
 const evidence=numeric?' [Matched v1 '+JSON.stringify(answers9[r.mission])+']':''
 const body=answer.trim()+evidence
 const ticket=uuid()
 const result=await db.batch([
 db.prepare(`INSERT OR IGNORE INTO submissions(ticket,mission,contribution,source,limitations,assistance,created,run_id,attempt)
 SELECT ?,mission,?,?,?,'ai',?,id,attempt FROM runs WHERE id=? AND attempt=? AND until_ts>? AND stopped IS NULL
 AND (SELECT count(*) FROM submissions WHERE created>? AND run_id IS NOT NULL)<100
 AND NOT EXISTS(SELECT 1 FROM submissions WHERE mission=? AND contribution=?)`).bind(ticket,body,source,limitations.trim(),now,r.id,r.attempt,now,now-86400,r.mission,body),
 db.prepare('UPDATE runs SET mission=NULL,attempt=NULL,until_ts=NULL,beat=? WHERE id=? AND attempt=? AND EXISTS(SELECT 1 FROM submissions WHERE ticket=?)').bind(now,r.id,r.attempt,ticket)])
 return result[0].meta.changes?send({receipt:ticket,status:'pending'},201):err('duplicate_limit_or_stopped',409)
 }catch{return err('temporarily_unavailable',503)}
}

