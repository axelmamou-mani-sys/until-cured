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
function brief5(r){
 const x=pool().find(j=>j.key===r.mission)
 const task=r.mode==='test'?testTask:x?{id:x.key,title:x.task[3],assignment:x.task[5],source:withSource[x.key]||''}:null
 return {task,attempt:r.attempt,until:r.until_ts,remaining:r.budget-r.spent}
}
async function route5(req,u,db){
 const action=u.pathname.slice(4), now=stamp(), origin=req.headers.get('Origin')
 const allowed=['https://untilcured.org','https://www.untilcured.org',u.origin]
 if(origin&&!allowed.includes(origin))return response({error:'origin'},403)
 const headers={'Cache-Control':'no-store','Access-Control-Allow-Origin':origin||'*','Vary':'Origin','Access-Control-Allow-Methods':'GET,POST,OPTIONS','Access-Control-Allow-Headers':'Content-Type','Access-Control-Max-Age':'3600'}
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
 if(action==='pair'){
 if(!['once','idle','quota','test'].includes(p.mode)||![1,2,3].includes(p.limit)||(!['idle','quota'].includes(p.mode)&&p.limit!==1))return err('budget')
 if(p.preferred&&!pool().some(j=>j.key===p.preferred))return err('manual_only')
 const id=uuid(),invite=uuid(),control=uuid()
 await query(db,"DELETE FROM runs WHERE (client IS NULL AND created<?) OR expires<?",now-1800,now-604800)
 const res=await query(db,'INSERT INTO runs(id,invite,control,mode,created,expires,budget,preferred) SELECT ?,?,?,?,?,?,?,? WHERE (SELECT COUNT(*) FROM runs WHERE created>?)<500',id,invite,control,p.mode,now,now+86400,p.limit,p.preferred||null,now-3600)
 if(!res.meta.changes)return err('busy',429)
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
 if(r.until_ts>now)return send(brief5(r))
 if(r.spent>=r.budget)return send({task:null,reason:'budget'})
 const finished=await many(db,"SELECT p.mission "+subst6+"WHERE p.decision='accepted'")
 let keys=r.mode==='test'?['TEST']:pool().filter(x=>!finished.some(f=>f.mission===x.key)&&(p.sources===true||!withSource[x.key])&&(!r.preferred||r.preferred===x.key)).map(x=>x.key)
 if(!keys.length)return send({task:null,reason:'no_compatible_task'})
 // One SQLite write serializes selection and reservation. At most two independent drafts per task.
 const pick=r.mode==='test'?"'TEST'":`(SELECT k.value FROM json_each(?) k WHERE
 NOT EXISTS (SELECT 1 FROM runs a WHERE a.mission=k.value AND a.until_ts>? AND a.stopped IS NULL)
 AND NOT EXISTS (SELECT 1 FROM submissions s WHERE s.run_id=? AND s.mission=k.value)
 AND (SELECT count(*) FROM submissions s WHERE s.mission=k.value AND s.run_id IS NOT NULL AND s.status NOT IN ('declined','revision requested'))<2
 ORDER BY (SELECT count(*) FROM submissions s WHERE s.mission=k.value),random() LIMIT 1)`
 const params=r.mode==='test'?[]:[JSON.stringify(keys),now,r.id]
 const updated=await one(db,`UPDATE runs SET mission=${pick},spent=spent+1,started=?,beat=?,until_ts=min(expires,?),attempt=? WHERE id=? AND stopped IS NULL AND (until_ts IS NULL OR until_ts<=?) AND spent<budget RETURNING *`,...params,now,now,now+600,uuid(),r.id,now)
 if(!updated)return err('retry',409)
 if(!updated.mission){
 await query(db,'UPDATE runs SET until_ts=NULL,attempt=NULL,spent=spent-1 WHERE id=? AND attempt=?',r.id,updated.attempt)
 return send({task:null,reason:'none_available'})}
 // The attempt budget is charged once per reservation even on release or timeout.
 return send(brief5(updated))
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
 if(!clean(answer,2400)||answer.trim().length<30||!clean(limitations,450)||limitations.trim().length<8||!clean(source,400)||!pool().some(x=>x.key===r.mission))return err('check_fields',422)
 if(withSource[r.mission]&&source!==withSource[r.mission])return err('source_required',422)
 if(source){try{const url=new URL(source);if(url.protocol!=='https:'||url.password||url.username)return err('source',422)}catch{return err('source',422)}}
 const ticket=uuid()
 const result=await db.batch([
 db.prepare(`INSERT OR IGNORE INTO submissions(ticket,mission,contribution,source,limitations,assistance,created,run_id,attempt)
 SELECT ?,mission,?,?,?,'ai',?,id,attempt FROM runs WHERE id=? AND attempt=? AND until_ts>? AND stopped IS NULL
 AND (SELECT count(*) FROM submissions WHERE created>? AND run_id IS NOT NULL)<100
 AND NOT EXISTS(SELECT 1 FROM submissions WHERE mission=? AND contribution=?)`).bind(ticket,answer.trim(),source,limitations.trim(),now,r.id,r.attempt,now,now-86400,r.mission,answer.trim()),
 db.prepare('UPDATE runs SET mission=NULL,attempt=NULL,until_ts=NULL,beat=? WHERE id=? AND attempt=? AND EXISTS(SELECT 1 FROM submissions WHERE ticket=?)').bind(now,r.id,r.attempt,ticket)])
 return result[0].meta.changes?send({receipt:ticket,status:'pending'},201):err('duplicate_limit_or_stopped',409)
 }catch{return err('temporarily_unavailable',503)}
}

const DEPLOYMENT_OWNER_HASH=globalThis.UNTIL_CURED_OWNER_HASH
const OWNER6=DEPLOYMENT_OWNER_HASH,SEED6='573c5e175ac6cf60ca8175c20e484d691eb171bdbe9d293e446b1fc0613f7033'
// Access depends on the hosting gateway replacing all identity headers.
const hash6=async value=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value))),n=>n.toString(16).padStart(2,'0')).join('')
async function identity6(req){
 const uid=req.headers.get('oai-authenticated-user-id')
 if(!uid)return null
 const mail=req.headers.get('oai-authenticated-user-email')
 const owner=!!mail&&(await hash6(mail.toLowerCase()))===OWNER6
 return {member:owner?'owner':'u'+(await hash6('uc-review:'+uid)).slice(0,20),owner}
}
const grades6=['reviewer','scientist'],verdicts6=['approve','changes','reject']
const title6=k=>'R-'+k.slice(-10)
const clean6=(s,min=40,max=1600)=>clean(s,max)&&s.trim().length>=min&&!/<[^>]*>|https?:\/\/|(?:\d[ .-]?){10,}/i.test(s)
function url6(s){
 try{let u=new URL(s);return clean(s,400)&&u.protocol==='https:'&&!u.username&&!u.password&&!u.search&&!u.hash}catch{return false}
}
const subst6=" FROM papers6 p JOIN submissions s ON s.ticket=p.ticket "
const publicFields6='p.paper,p.mission,p.version,p.created,p.decision,p.reason,p.decided,p.chair,s.assistance'
async function list6(db){
 return many(db,'SELECT '+publicFields6+", (SELECT count(*) FROM reports6 r WHERE r.paper=p.paper AND r.role IN ('reviewer','scientist')) AS counted "+subst6+"ORDER BY p.created DESC")
}
function assessment6(votes){
 const signed=votes.filter(v=>grades6.includes(v.role))
 if(signed.length<2)return 'open'
 if(!signed.some(v=>v.role==='scientist'))return 'expert'
 const a=signed[0].verdict,b=signed[1].verdict
 if(a!==b&&signed.length===2)return 'arbitration'
 const v=a===b?a:signed[2].verdict
 if(v==='approve'&&!signed.some(x=>x.role==='scientist'&&x.verdict==='approve'))return 'changes'
 return v==='approve'?'accepted':v==='reject'?'declined':'changes'
}
async function peer6(req,u,db){
 const action=u.pathname.slice(4),now=stamp(),publicGet=req.method==='GET'&&['list','paper'].includes(action)
 const headers={'Cache-Control':'private, no-store','Vary':'Origin'}
 if(publicGet)headers['Access-Control-Allow-Origin']='*'
 const out=(info,status=200)=>Response.json(info,{status,headers})
 const fail=(error,n=400)=>out({error},n)
 const log=(actor,what,target)=>query(db,'INSERT INTO events6(actor,action,target,at) VALUES (?,?,?,?)',actor,what,target,now)
 try{
 if(publicGet&&action==='list')return out({papers:await list6(db)})
 if(!publicGet&&(req.method!=='POST'||req.headers.get('Origin')!==u.origin||req.headers.get('Content-Type')!=='application/json'))return fail('origin',403)
 if(Number(req.headers.get('content-length'))>10000)return fail('size')
 const p=publicGet?{paper:u.searchParams.get('paper')}:await req.json()
 if(!p||typeof p!=='object')return fail('input')
 const who=publicGet?null:await identity6(req)
 const me=who?.member,owner=!!who?.owner
 // One pre-screened V5 assignment explicitly authorized for public review.
 if(action==='launch'){
 if(!token(p.ticket))return fail('not_found',404)
 const row=await one(db,"SELECT * FROM submissions WHERE ticket=? AND mission='UC-09' AND assistance='ai' AND run_id IS NOT NULL",p.ticket)
 if(!row||await hash6(JSON.stringify([row.contribution,row.limitations,row.source]))!==SEED6)return fail('not_found',404)
 await query(db,"INSERT OR IGNORE INTO papers6(paper,ticket,mission,version,author,created) VALUES('UC-09',?,'UC-09',1,'owner',?)",row.ticket,now)
 return out({opened:true})
 }
 if(!who&&!publicGet&&action!=='view')return fail('login',401)
 const person=me?await one(db,'SELECT * FROM members6 WHERE member=?',me):null
 const role=owner?'owner':person?.role||'community'
 if(action==='apply'){
 if(owner||!['reviewer','scientist','maintainer'].includes(p.role)||!clean6(p.field,12,400)||!url6(p.evidence))return fail('profile')
 await query(db,"INSERT INTO members6(member,requested,field,evidence,created) VALUES(?,?,?,?,?) ON CONFLICT(member) DO UPDATE SET requested=excluded.requested,field=excluded.field,evidence=excluded.evidence",me,p.role,p.field,p.evidence,now)
 return out({ok:true})
 }
 if(action==='admin'){
 if(!owner)return fail('owner',403)
 return out({people:await many(db,"SELECT member,requested,role,field,evidence,verified FROM members6 ORDER BY created DESC LIMIT 300"),
 pending:await many(db,"SELECT s.rowid AS ref,s.mission,s.contribution,s.limitations,s.source,s.assistance FROM submissions s WHERE public_author IS NOT NULL AND mission!='NEW' AND NOT EXISTS (SELECT 1 FROM papers6 p WHERE p.ticket=s.ticket) ORDER BY s.created DESC LIMIT 100"),
 log:await many(db,'SELECT * FROM events6 ORDER BY rowid DESC LIMIT 40')})
 }
 if(action==='role'){
 if(!owner||me===p.member||!['community','reviewer','scientist','maintainer'].includes(p.role)||p.checked!==true)return fail('forbidden',403)
 const r=await query(db,"UPDATE members6 SET role=?,verified=?,reviewer=?,requested=NULL WHERE member=? AND (requested=? OR ?='community')",p.role,now,me,p.member,p.role,p.role)
 if(!r.meta.changes)return fail('stale',409)
 await log(me,p.role,p.member);return out({ok:true})
 }
 if(action==='publish'){
 if(!owner||!Number.isInteger(p.ref)||p.checked!==true)return fail('moderate',403)
 const item=await one(db,'SELECT * FROM submissions WHERE rowid=? AND public_author IS NOT NULL',p.ref)
 if(!item||!poolMission6(item.mission)||item.source&&!url6(item.source)||await hash6(JSON.stringify([item.contribution,item.source,item.limitations]))!==p.fingerprint)return fail('stale',409)
 const prev=await one(db,'SELECT * '+subst6+'WHERE p.mission=? ORDER BY p.version DESC LIMIT 1',item.mission)
 if(prev&&!['declined','changes'].includes(prev.decision))return fail('open_version',409)
 const v=1+((await one(db,'SELECT max(version) AS n FROM papers6 WHERE mission=?',item.mission)).n||0)
 const key=item.mission+'-v'+v
 await query(db,'INSERT INTO papers6(paper,ticket,mission,version,author,created) VALUES(?,?,?,?,?,?)',key,item.ticket,item.mission,v,item.public_author,now)
 await log(me,'publish',key);return out({ok:true,paper:key})
 }
 const paper=await one(db,"SELECT "+publicFields6+",p.author,s.contribution,s.limitations,s.source "+subst6+"WHERE p.paper=?",p.paper||'UC-09')
 if(!paper)return fail('not_found',404)
 const votes=await many(db,'SELECT r.*,m.role AS currentRole FROM reports6 r LEFT JOIN members6 m ON m.member=r.member WHERE r.paper=? ORDER BY r.rowid',paper.paper)
 const active=votes.filter(v=>!grades6.includes(v.role)||v.currentRole===v.role||paper.decision)
 const formal=active.filter(v=>grades6.includes(v.role))
 const state=paper.decision||assessment6(active)
 const own=votes.find(v=>v.member===me)
 const needsScience=formal.length===1&&formal[0].role!=='scientist'||formal.length>=2
 const canVote=who&&!paper.decision&&me!==paper.author&&!own&&grades6.includes(role)&&(!needsScience||role==='scientist')&&['open','expert','arbitration'].includes(state)&&formal.length<3
 const chair=who&&(owner||role==='maintainer')&&!own&&me!==paper.author
 const ready=['accepted','changes','declined'].includes(state)
 if(publicGet||action==='view'){
 const result={...paper,author:paper.author==='owner'?'Codex':title6(paper.author),chair:paper.chair?title6(paper.chair):null}
 const credits=await many(db,"SELECT r.member,count(*) AS n FROM reports6 r JOIN papers6 p ON p.paper=r.paper JOIN submissions s ON p.ticket=s.ticket WHERE p.decision IS NOT NULL AND r.visible=1 AND r.role IN ('reviewer','scientist') GROUP BY r.member ORDER BY r.member")
 return out({paper:result,state:paper.decision||(!chair&&ready?'decision':state),count:formal.length,expert:formal.some(x=>x.role==='scientist'),
 reports:active.filter(x=>x.visible||me===x.member||chair&&ready||owner&&x.role==='community').map(x=>({id:title6(x.member),role:x.role,verdict:x.verdict,reason:x.reason,source:x.source,ai:x.ai,created:x.created,visible:x.visible})),
 community:votes.filter(x=>x.role==='community').length,
 credits:credits.map(x=>({alias:title6(x.member),n:x.n})),
 user:who?{id:title6(me),role,owner,requested:person?.requested,authored:me===paper.author,voted:!!own,canVote:!!canVote,canDecide:!!(chair&&ready&&!paper.decision)}:null})
 }
 if(action==='vote'){
 if(!who||paper.decision||me===paper.author||own||p.publish!==true||p.independent!==true||typeof p.ai!=='boolean'||!clean6(p.reason)||p.source&&!url6(p.source))return fail('ineligible',403)
 const signed=p.formal===true
 if(signed&&(!canVote||!verdicts6.includes(p.verdict)||!p.source)||!signed&&p.verdict!=='comment')return fail('not_eligible',403)
 const actual=signed?role:'community'
 // A stale page cannot cast an extra vote in parallel or vote on a closed version.
 const r=await query(db,`INSERT OR IGNORE INTO reports6(paper,member,role,verdict,reason,source,ai,created)
 SELECT ?,?,?,?,?,?,?,? WHERE EXISTS(SELECT 1 FROM papers6 WHERE paper=? AND decision IS NULL)
 AND (SELECT count(*) FROM reports6 WHERE paper=?)=?`,paper.paper,me,actual,p.verdict,p.reason,p.source||'',Number(p.ai),now,paper.paper,paper.paper,votes.length)
 if(!r.meta.changes)return fail('stale',409)
 await query(db,"UPDATE submissions SET status='reviewing',first_review=COALESCE(first_review,?) WHERE ticket=(SELECT ticket FROM papers6 WHERE paper=?)",now,paper.paper)
 return out({ok:true})
 }
 if(action==='decide'){
 if(!chair||paper.decision||!ready||p.decision!==state||!clean6(p.reason,60)||p.checked!==true||p.independent!==true)return fail('decision_blocked',403)
 const id=paper.paper
 const res=await db.batch([
 db.prepare(`UPDATE papers6 SET decision=?,reason=?,chair=?,decided=? WHERE paper=? AND decision IS NULL
 AND (SELECT count(*) FROM reports6 r JOIN members6 m ON r.member=m.member WHERE r.paper=? AND r.role=m.role AND r.role IN ('reviewer','scientist'))=?`).bind(state,p.reason,me,now,id,id,formal.length),
 db.prepare("UPDATE submissions SET status=? WHERE ticket=(SELECT ticket FROM papers6 WHERE paper=? AND chair=? AND decided=? AND decision=?)").bind(state==='changes'?'revision requested':state,id,me,now,state),
 db.prepare("UPDATE reports6 SET visible=1 WHERE paper=? AND role IN ('reviewer','scientist') AND EXISTS(SELECT 1 FROM papers6 WHERE paper=? AND chair=? AND decided=?) AND EXISTS(SELECT 1 FROM members6 m WHERE m.member=reports6.member AND m.role=reports6.role)").bind(id,id,me,now)])
 if(!res[0].meta.changes)return fail('stale',409)
 await log(me,state,id);return out({ok:true})
 }
 if(action==='comment'){
 if(!owner)return fail('owner',403)
 const review=votes.find(v=>title6(v.member)===p.alias&&v.role==='community')
 if(!review)return fail('unknown')
 await query(db,"UPDATE reports6 SET visible=? WHERE paper=? AND member=?",p.visible===true?1:0,paper.paper,review.member)
 return out({ok:true})
 }
 return fail('action',404)
 }catch(e){return fail('unavailable',503)}
}
function poolMission6(id){return missions.some(m=>m.key===id&&!m.proof&&id!=='NEW')}

export default {async fetch(req,{DB}){
 const u=new URL(req.url)
 if(u.pathname.startsWith('/v6/'))return peer6(req,u,DB)
 if(req.method==='GET'&&u.pathname==='/review')return new Response(reviewPage,{headers:{'Content-Type':'text/html;charset=utf-8','Cache-Control':'private, no-store','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"}})
 if(u.pathname.startsWith('/v5/'))return route5(req,u,DB)
 if(req.method==='GET' && u.pathname==='/')return new Response(page,{headers:{'Content-Type':'text/html;charset=utf-8','Referrer-Policy':'no-referrer','Cache-Control':'no-store','Content-Security-Policy':"default-src 'none'; script-src 'unsafe-inline'; img-src data:; style-src 'unsafe-inline'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"}})
 if(req.method==='POST' && u.pathname==='/count'){
 const origin=req.headers.get('Origin')
 if(!['https://untilcured.org','https://www.untilcured.org',u.origin].includes(origin)||Number(req.headers.get('content-length'))>32)return response({},403)
 const event=await req.text()
 if(!['home','mission','agent','copy','draft','handoff','tracking','work','roadmap','submit_error'].includes(event))return response({},400)
 const day=new Date().toISOString().slice(0,10)
 await DB.prepare('INSERT INTO activity(day,event,total) VALUES(?,?,1) ON CONFLICT(day,event) DO UPDATE SET total=total+1').bind(day,event).run()
 await DB.prepare("DELETE FROM activity WHERE day<date('now','-89 days')").run()
 return new Response(null,{status:204,headers:{'Access-Control-Allow-Origin':origin,'Vary':'Origin'}})
 }
 if(req.method!=='POST'||req.headers.get('Origin')!==u.origin||req.headers.get('Content-Type')!=='application/json')return response({},403)
 if(Number(req.headers.get('content-length'))>18000)return response({},413)
 const body=await req.text()
 if(body.length>14000)return response({},413)
 let p
 try{p=JSON.parse(body)}catch{return response({},400)}
 if(!valid(p?.ticket))return response({},400)
 const {ticket,mission,contribution,source,limitations,assistance}=p
 const now=Math.floor(Date.now()/1000)
 try{
 if(u.pathname==='/review'){
 const email=req.headers.get('oai-authenticated-user-email')
 if(!email||Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(email.toLowerCase()))),n=>n.toString(16).padStart(2,'0')).join('')!==DEPLOYMENT_OWNER_HASH)return response({},403)
 if(p.action==='queue'){
 const queue=(await DB.prepare('SELECT * FROM submissions ORDER BY created DESC LIMIT 250 OFFSET ?').bind(Number.isSafeInteger(p.offset)&&p.offset>0?p.offset:0).all()).results
 const stats=(await DB.prepare("SELECT event,sum(total) AS n FROM activity WHERE day>=date('now','-29 days') GROUP BY event").all()).results
 const results=await DB.prepare("SELECT COUNT(*) AS received, sum(assistance='ai') AS ai, count(first_review) AS handled, round(avg(first_review-created)/3600,1) AS hours FROM submissions WHERE created>?").bind(now-2592000).first()
 return response({queue,stats,results})}
 if(await one(DB,'SELECT paper FROM papers6 WHERE ticket=?',ticket))return response({error:'use_peer_review'},409)
 if(!['pending','reviewing','revision requested','reviewed','declined'].includes(p.action))return response({},400)
 await DB.prepare('UPDATE submissions SET status=?,first_review=COALESCE(first_review,?) WHERE ticket=?').bind(p.action,p.action==='pending'?null:now,ticket).run()
 return response({ok:true})}
 if(u.pathname==='/status'){
 const entry=await DB.prepare('SELECT status,mission,created FROM submissions WHERE ticket=?').bind(ticket).first()
 return entry?response(entry):response({},404)}
 if(u.pathname==='/withdraw'){
 await DB.batch([DB.prepare("UPDATE papers6 SET decision='withdrawn', reason=NULL, ticket='withdrawn-'||paper WHERE ticket=?").bind(ticket),DB.prepare('DELETE FROM submissions WHERE ticket=?').bind(ticket)])
 return response({removed:true})}
 const lit=typeof mission==='string'&&/^PMID-[1-9][0-9]{0,7}$/.test(mission)
 if(lit&&source!=='https://pubmed.ncbi.nlm.nih.gov/'+mission.slice(5)+'/')return response({},422)
 if(u.pathname!=='/submit'||p.website!==''||!['human','ai'].includes(assistance)||(!lit&&!missions.some(m=>m.key===mission&&!m.proof))||p.approved!==true||!clean(contribution,2600)||contribution.trim().length<15||!clean(source,400)||!clean(limitations,600)||limitations.trim().length<3)return response({},400)
 if(source||['UC-02','UC-04','UC-10'].includes(mission)){
 let url
 try{url=new URL(source)}catch{return response({},422)}
 if(url.protocol!=='https:'||url.password||url.username)return response({},422)}
 const publicBy=p.share===true?(await identity6(req))?.member:null
 if(p.share===true&&!publicBy)return response({},401)
 const res=await DB.prepare("INSERT OR IGNORE INTO submissions(ticket,mission,contribution,source,limitations,assistance,created,public_author) SELECT ?,?,?,?,?,?,?,? WHERE (SELECT COUNT(*) FROM submissions WHERE created>?)<250").bind(ticket,mission,contribution,source,limitations,assistance,now,publicBy,now-86400).run()
 if(!res.meta.changes){
 const old=await DB.prepare('SELECT * FROM submissions WHERE ticket=?').bind(ticket).first()
 if(!old)return response({},429)
 if(!['mission','contribution','source','limitations','assistance'].every(k=>old[k]===p[k]))return response({},409)}
 return response({received:true},201)
 }catch{return response({},503)}
}}
const missions=[{"key": "UC-01", "task": [0, 0, 3, "Improve our welcome message", "Améliorer notre message d’accueil", "Rewrite “Help us reproduce findings across independent datasets” in one sentence a 12-year-old could understand.", "Reformulez « Aidez-nous à reproduire les résultats sur des jeux de données indépendants » pour un enfant de 12 ans."], "proof": ""}, {"key": "UC-02", "task": [0, 0, 5, "Check a scientific reference", "Vérifier une référence scientifique", "Open the article. Compare the first author, year and journal against Orth, 2022, Cell Reports. Record any difference.", "Ouvrez l’article. Vérifiez le premier auteur, l’année et la revue par rapport à Orth, 2022, Cell Reports. Notez tout écart."], "proof": ""}, {"key": "UC-03", "task": [1, 3, 5, "Audit the synthetic check", "Auditer le contrôle fictif", "Find the IDs shared by two fictional lists.", "Trouvez les identifiants communs à deux listes fictives."], "proof": ""}, {"key": "UC-04", "task": [2, 2, 30, "Review an imaging question", "Évaluer une question en imagerie", "Can results from imaging studies be compared across hospitals? Identify a missing condition and a public source.", "Les résultats d’imagerie sont-ils comparables entre hôpitaux ? Identifiez une condition manquante et une source publique."], "proof": ""}, {"key": "UC-05", "task": [3, 3, 15, "Test the contribution workflow", "Tester le parcours de contribution", "Navigate this site using only the keyboard. Record any focus or navigation issue and suggest a fix.", "Naviguez au clavier seul. Décrivez un problème de navigation ou de focus et proposez une correction."], "proof": ""}, {"key": "UC-06", "task": [4, 0, 10, "Offer a community workshop", "Proposer un atelier participatif", "Outline the format, skills and time your organization could offer. Do not include names or contact details.", "Décrivez le format, les compétences et le temps proposés. Ne donnez ni noms ni coordonnées."], "proof": ""}, {"key": "UC-07", "task": [2, 1, 20, "Draft a review charter", "Rédiger une charte de relecture", "Define a conflict of interest and a rule for independent review.", "Définissez un conflit d’intérêts et une règle pour une relecture indépendante."], "proof": ""}, {"key": "UC-08", "task": [2, 4, 20, "Document conflicting evidence", "Documenter les résultats contradictoires", "List the fields needed to compare two contradictory studies fairly.", "Listez les éléments nécessaires à une comparaison équitable de deux études contradictoires."], "proof": ""}, {"key": "UC-09", "task": [2, 5, 20, "Set independent review criteria", "Définir les critères de revue", "Describe how an independent reviewer should report uncertainties.", "Décrivez comment signaler les incertitudes lors d’une revue indépendante."], "proof": ""}, {"key": "UC-10", "task": [0, 6, 10, "Make trial terminology clearer", "Simplifier le langage des essais", "Choose a term in the NCI patient guide and explain it in plain language. Include the source.", "Choisissez un terme du guide du NCI et expliquez-le simplement en citant la source."], "proof": ""}, {"key": "UC-11", "task": [0, 7, 5, "Prepare a question for patient groups", "Préparer une question pour les associations", "Draft one open question about priorities for quality of life. Do not include personal stories.", "Rédigez une question ouverte sur les priorités de qualité de vie, sans récit personnel."], "proof": ""}, {"key": "UC-12", "task": [2, 8, 20, "Identify follow-up gaps", "Identifier les limites du suivi", "Draft a checklist for reporting follow-up duration and missing observations in public studies.", "Proposez une liste de contrôle pour rendre compte des durées de suivi et des observations manquantes."], "proof": ""}, {"key": "UC-13", "task": [3, 2, 15, "Design a dataset license checklist", "Créer une grille de licences", "List fields for tracking source, attribution, permissions and restrictions.", "Listez les champs pour suivre les sources, les autorisations et les restrictions."], "proof": ""}, {"key": "UC-14", "task": [4, 1, 10, "Map missing expertise", "Identifier les expertises manquantes", "Suggest two roles a community advisory group needs and explain why.", "Proposez deux compétences pour un comité consultatif et justifiez ce choix."], "proof": ""}, {"key": "NEW", "task": [0, 0, 0, "Propose a mission", "Proposer une mission", "What should we do, and how could someone check it?", "Que faire et comment vérifier le résultat ?"], "proof": ""}]
const reviewPage="<!doctype html>\n<html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><meta name=\"referrer\" content=\"no-referrer\">\n<title>Until Cured · Review</title>\n<link rel=\"icon\" href=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+CjxyZWN0IHdpZHRoPSI2NCIgaGVpZ2h0PSI2NCIgcng9IjE2IiBmaWxsPSIjMDYwYjE0Ii8+CjxjaXJjbGUgY3g9IjMyIiBjeT0iMzIiIHI9IjIyIiBmaWxsPSJub25lIiBzdHJva2U9IiNkM2VhZmYiIHN0cm9rZS13aWR0aD0iOCIgc3Ryb2tlLWRhc2hhcnJheT0iLjEgMTMuNzIzIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz4KPGNpcmNsZSBjeD0iMzIiIGN5PSIzMiIgcj0iOSIgZmlsbD0iIzgwYmFmZiIvPjwvc3ZnPgo=\">\n<style>\n*{box-sizing:border-box}html{color-scheme:dark;scroll-behavior:smooth;--ice:#b6dcff;--muted:#a9bace;--line:#253040}body{margin:0 auto;width:min(92%,1160px);background:#06090e;color:#f6f9ff;font:16px/1.57 -apple-system,BlinkMacSystemFont,\"Segoe UI\",sans-serif;padding-bottom:80px}\nheader,.row,nav{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}\nheader{padding:18px 0;border-bottom:1px solid var(--line)}.brand{font-size:23px;letter-spacing:-.05em;font-weight:680;display:flex;align-items:center;gap:10px;color:white}.brand:before{content:'';border:4px dotted #baddfa;border-radius:50%;width:19px;height:19px}\nbutton,input,textarea,select{font:inherit;color:inherit}button,a,summary{cursor:pointer}a,summary{color:var(--ice);text-decoration:none}a:hover{text-decoration:underline}button,.btn{border-radius:34px;background:none;border:1px solid #43536b;padding:10px 17px;font-size:15px;font-weight:560;display:inline-block}button:hover,.btn:hover{border-color:var(--ice);text-decoration:none}button:disabled{opacity:.5}.primary{background:var(--ice);color:#091729;border-color:transparent}.ghost{border:0;padding:8px 0;color:var(--ice)}\nh1,h2,h3{letter-spacing:-.04em;line-height:1.13}h1{font-size:clamp(34px,4.4vw,60px);margin:14px 0}h2{font-size:26px;margin:6px 0 18px}h3{font-size:20px;margin:10px 0}\np{margin:9px 0 16px;color:#c1cdde}.heading{padding:40px 0 28px}.heading p{max-width:740px;font-size:17px}\nsmall,.eyebrow{font-size:13px;font-weight:560;color:var(--ice);letter-spacing:.065em;text-transform:uppercase}\n.layout{display:grid;grid-template-columns:minmax(0,1.8fr) minmax(310px,1fr);gap:30px;align-items:start}\nsection,article,.card{padding:24px;border:1px solid var(--line);border-radius:19px;background:#0d131c;margin-bottom:16px}\narticle{background:none}.body{white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.7}.note{font-size:14px;color:var(--muted)}\n.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:18px 0 8px}.steps i{height:5px;border-radius:8px;background:#2c3948}.steps .yes{background:#90d5bb}\n.mini{border-top:1px solid var(--line);margin-top:16px;padding-top:16px;overflow-wrap:anywhere}\nlabel{display:block;margin:16px 0}textarea,select,input:not([type=checkbox]){background:#070b11;padding:11px;width:100%;border:1px solid #425066;border-radius:10px;margin-top:7px;min-width:0}textarea{resize:vertical}input[type=checkbox]{width:17px;height:17px;vertical-align:-2px;accent-color:var(--ice)}\ndetails{margin-top:18px}details[open] summary{margin-bottom:14px}#msg:not(:empty){position:sticky;z-index:9;top:8px;padding:12px;background:#243853;border-radius:12px;box-shadow:0 10px 40px #000b}\n#admin{scroll-margin:20px}.adminItem{padding:20px 0;border-bottom:1px solid var(--line)}\nbutton:focus-visible,a:focus-visible,summary:focus-visible{outline:3px solid #92cfff;outline-offset:3px}\n@media(max-width:820px){.layout{grid-template-columns:1fr;gap:0}article,section{padding:18px}.heading{padding:24px 0 8px}header{gap:10px}nav{gap:10px;font-size:14px}.brand{font-size:20px}.btn,button{padding:9px 13px}.body{line-height:1.55}}\n</style></head>\n<body><header><a class=brand href=\"https://untilcured.org/\">Until Cured</a><nav id=nav></nav></header>\n<div id=msg role=status></div><main id=main>Loading reviews…</main>\n<script>\nconst host='https://until-cured-contributions.rainer-schoo-3713.chatgpt.site',native=location.origin===host,params=new URLSearchParams(location.search)\nlet fr=params.get('lang')==='fr'||(!params.has('lang')&&navigator.language.startsWith('fr')),key=params.get('paper')||'UC-09',detail,queue=[],busy=false\nconst $=id=>document.getElementById(id),t=(en,frText)=>fr?frText:en\nconst esc=x=>String(x??'').replace(/[&<>\"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}[c]))\nconst when=n=>new Date(n*1000).toLocaleDateString(t('en-GB','fr-FR'),{day:'numeric',month:'short',year:'numeric'})\nconst url=(id=key)=>'?paper='+encodeURIComponent(id)+'&lang='+t('en','fr')\nconst sign=()=>host+'/signin-with-chatgpt?return_to='+encodeURIComponent('/review'+url())\nfunction label(s){\n const dict={owner:['Owner','Propriétaire'],reviewer:['Reviewer','Relecteur'],scientist:['Scientific reviewer','Relecteur scientifique'],maintainer:['Maintainer','Responsable'],community:['Community','Communauté'],open:['Open for review','En relecture'],expert:['Scientific opinion needed','Avis scientifique requis'],arbitration:['Independent arbitration needed','Arbitrage indépendant requis'],decision:['Final decision needed','Décision finale attendue'],accepted:['Accepted','Accepté'],declined:['Declined','Refusé'],changes:['Revision requested','À réviser'],approve:['Approve','Approuver'],reject:['Reject','Refuser'],comment:['Community feedback','Avis consultatif']}\n return dict[s]?t(...dict[s]):esc(s)\n}\nfunction source(s){try{let u=new URL(s);if(u.protocol==='https:')return `<a href=\"${esc(u.href)}\" target=\"_blank\" rel=\"noopener noreferrer\">${esc(u.hostname)} · ${t('Read source','Lire la source')}</a>`}catch{}return ''}\nasync function get(path,p){\n const r=await fetch(host+'/v6/'+path,p?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(p),cache:'no-store'}:{cache:'no-store',credentials:'omit'})\n const x=await r.json();if(!r.ok)throw Error(x.error||'unavailable')\n return x\n}\nconst check=(id,str)=>`<label><input id=\"${id}\" type=checkbox required> ${str}</label>`\nfunction nav(){\n document.documentElement.lang=t('en','fr')\n $('nav').innerHTML=`<a href=\"https://untilcured.org/#road\">${t('Roadmap','Parcours')}</a><a href=\"#queue\">${t('Queue','File')} · ${queue.filter(x=>!x.decision).length}</a><button class=ghost id=language>${t('FR','EN')}</button>`+(detail?.user?`<a href=\"${host}/signout-with-chatgpt?return_to=%2Freview\">${t('Sign out','Déconnexion')}</a>`:`<a class=btn href=\"${sign()}\" target=_top>${t('Sign in','Connexion')}</a>`)\n $('language').onclick=()=>{fr=!fr;location.search=url()}\n}\nfunction roleForm(u){\n if(!u||u.owner)return ''\n return `<details id=join><summary>${t('Apply for a role','Demander un rôle')}</summary>\n <p class=note>${t('The owner checks your identity, relevant expertise and independence outside this form. Provide a public institutional page or ORCID. Evidence is visible to the owner only.','Le propriétaire vérifie votre identité, votre expertise pertinente et votre indépendance hors du formulaire. Donnez un profil institutionnel public ou ORCID. Justificatifs visibles du propriétaire uniquement.')}</p>\n ${u.requested?'<p>'+t('Pending','En attente')+' · '+label(u.requested)+'</p>':''}\n <form id=apply><label>${t('Role','Rôle')}<select id=role>${['reviewer','scientist','maintainer'].map(k=>'<option value=\"'+k+'\">'+label(k)+'</option>').join('')}</select></label>\n <label>${t('Expertise and scope','Expertise et périmètre')}<textarea id=field rows=3 minlength=12 maxlength=400 required></textarea></label>\n <label>${t('Public profile without query string','Profil public sans paramètres')}<input type=url placeholder=\"https://\" id=evidence required maxlength=400></label>\n <button>${t('Send application','Envoyer ma demande')}</button></form></details>`\n}\nfunction actions(d){\n const u=d.user,p=d.paper\n if(!u)return `<p>${t('Read freely. Sign in with ChatGPT to comment, request a verified role or submit an independent assessment.','Lecture libre. Connectez-vous avec ChatGPT pour commenter, demander un rôle vérifié ou rendre un avis indépendant.')}</p>\n <a class=\"btn primary\" href=\"${sign()}\" target=\"_top\">${t('Sign in to review','Se connecter pour relire')}</a><p class=note>${t('No GitHub account required.','Aucun compte GitHub requis.')}</p>`\n let text=`<small>${label(u.role)} · ${esc(u.id)}</small>`\n if(u.owner)text+='<p><a href=\"#admin\">'+t('Manage roles and releases','Gérer les rôles et publications')+'</a></p>'\n if(u.authored)text+='<p>'+t('You sponsored or authored this contribution. You cannot vote or make the decision.','Vous avez rédigé ou commandé cette contribution. Vous ne pouvez ni voter ni trancher.')+'</p>'\n else if(u.voted)text+='<p>'+t('Your assessment is recorded for this version.','Votre avis est enregistré pour cette version.')+'</p>'\n else if(u.canDecide)text+=`<form id=decide><h3>${t('Record decision','Acter la décision')} · ${label(d.state)}</h3><p>${t('Read the reports below. Resolve objections and record dissent. The outcome is constrained by independent votes.','Lisez les avis plus bas. Répondez aux réserves et conservez les désaccords. Le verdict est déterminé par les avis indépendants.')}</p><label>${t('Public rationale','Motivation publique')}<textarea id=reason required minlength=60 maxlength=1600 rows=6></textarea></label>${check('independent',independence())}${check('checked',t('I checked all formal reviews and reasons for privacy, source accuracy, relevant expertise and independence. Publish these reports and the decision.','J’ai vérifié la confidentialité, les sources, les expertises pertinentes et l’indépendance des avis formels. Publier ces avis et la décision.'))}<button class=primary>${t('Publish decision','Publier la décision')}</button></form>`\n else if(!p.decision&&u.role!=='maintainer'&&u.role!=='owner'){\n const formal=u.canVote\n if(!formal&&u.role!=='community')text+='<p>'+t('A different role is needed for the next opinion.','Un autre rôle est requis pour l’avis suivant.')+'</p>'\n else text+=`<form id=vote><h3>${formal?t('Independent assessment','Avis indépendant'):t('Community feedback','Avis consultatif')}</h3>\n <p class=note>${formal?t('Assess one version independently. One final opinion per account.','Évaluez cette version indépendamment. Un seul avis définitif par compte.'):t('Feedback does not count towards acceptance. If applying to be a formal reviewer, wait for role approval before commenting.','Ce commentaire ne vaut pas validation. Si vous demandez un rôle de relecteur, attendez son attribution avant de commenter.')}</p>\n ${formal?`<label>${t('Recommendation','Recommandation')}<select id=verdict required><option value=\"\">—</option>${['approve','changes','reject'].map(s=>'<option value=\"'+s+'\">'+label(s)+'</option>').join('')}</select></label>`:''}\n <label>${t('Evidence, limitations and changes needed','Éléments vérifiés, limites et corrections')}<textarea rows=6 id=reason required minlength=40 maxlength=1600></textarea></label>\n <label>${t('Public reference','Référence publique')} · ${formal?t('required','obligatoire'):t('optional','facultatif')}<input type=url id=source placeholder=\"https://\" ${formal?'required':''} maxlength=400></label>\n <label>${t('AI assistance','Assistance IA')}<select id=ai required><option value=\"\">—</option><option value=yes>${t('Yes','Oui')}</option><option value=no>${t('No','Non')}</option></select></label>\n ${check('independent',independence())}${check('publish',t('No personal or clinical records. I allow pseudonymous publication under CC BY-SA 4.0 after moderation.','Aucune donnée personnelle ou de patient. J’accepte la publication sous pseudonyme et licence CC BY-SA 4.0 après modération.'))}\n <button class=primary>${t('Submit assessment','Déposer mon avis')}</button></form>`\n }\n return text+roleForm(u)\n}\nfunction independence(){return t('I did not author, commission or assist this submission. I have relevant expertise and no conflict of interest. Otherwise, abstain.','Je n’ai ni rédigé, ni commandé, ni aidé cette contribution. Je suis compétent et sans conflit d’intérêts. Sinon, je m’abstiens.')}\nfunction render6(){\n nav()\n const d=detail,p=d.paper,u=d.user\n const title=p.mission==='UC-09'?t('How should reviewers report uncertainty?','Comment décrire les incertitudes ?'):t('Review a contribution','Relire une contribution')\n const active=queue.filter(x=>!x.decision).length\n const link='https://untilcured.org/review.html'+url()\n $('main').innerHTML=`<div class=heading><small>${esc(p.mission)} · V${p.version} · ${when(p.created)}</small><h1>${title}</h1>\n <p>${p.mission==='UC-09'?t('Can another reader find the evidence, identify the main uncertainty and explain what would change the verdict? The original draft is in French.','Une autre personne peut-elle retrouver la preuve, identifier la limite décisive et dire ce qui changerait le verdict ?'):t('Check the primary source and the limits of each claim.','Vérifiez la source et les limites de chaque affirmation.')}</p></div>\n <div class=layout><div><article><div class=row><small>${esc(p.author)} · ${p.assistance==='ai'?t('AI-assisted','Avec IA'):t('Human','Sans IA')}</small><button class=ghost id=share>${t('Copy public link','Copier le lien public')}</button></div>\n <p class=body>${esc(p.contribution)}</p><h3>${t('Limitations','Limites')}</h3><p class=body>${esc(p.limitations)}</p>${source(p.source)}</article>\n <section><h2>${t('Reports & decisions','Avis et décisions')}</h2>\n ${p.decision?`<small>${label(p.decision)} · ${esc(p.chair)} · ${when(p.decided)}</small><p class=body>${esc(p.reason)}</p>`:''}\n <p class=note>${t('Independent reports stay hidden from other reviewers until a decision. Community comments are moderated.','Les avis indépendants restent masqués aux autres relecteurs jusqu’à la décision. Les commentaires sont modérés.')}</p>\n ${d.reports.map(x=>`<div class=mini><small>${esc(x.id)} · ${label(x.role)} · ${when(x.created)}${x.ai?' · IA':''}</small><h3>${label(x.verdict)}</h3><p class=body>${esc(x.reason)}</p>${source(x.source)}${x.visible?'':'<p class=note>'+t('Not public','Non public')+'</p>'}${u?.owner&&x.role==='community'?'<button data-alias=\"'+esc(x.id)+'\" data-show=\"'+(!x.visible)+'\">'+(x.visible?t('Hide','Masquer'):t('Publish comment','Publier le commentaire'))+'</button>':''}</div>`).join('')}\n </section></div><aside><section><small>${t('Review status','État de la relecture')}</small>\n <h2>${label(d.state)}</h2><div class=steps><i class=\"${d.count?'yes':''}\"></i><i class=\"${d.count>=2&&d.expert?'yes':''}\"></i><i class=\"${p.decision?'yes':''}\"></i></div>\n <b>${d.count} ${t('formal opinion(s)','avis formel(s)')} · ${d.community} ${t('comment(s)','commentaire(s)')}</b>\n <p>${t('Two independent reviews, including a verified scientific reviewer. Disagreement requires another scientist. An independent maintainer records the decision.','Deux avis indépendants dont un scientifique vérifié. En cas de désaccord, un autre scientifique arbitre. Un responsable indépendant acte la décision.')}</p>\n <p class=note>${t('Project acceptance applies to this work only. It is not clinical validation.','L’acceptation porte sur ce travail uniquement. Elle ne constitue pas une validation clinique.')}</p><button class=ghost id=export>${t('Download public record','Exporter le dossier public')}</button></section>\n <section id=your>${actions(d)}</section>\n <section id=queue><h3>${t('Review queue','File de relecture')} · ${active}</h3>${queue.map(x=>`<div class=mini><a href=\"${url(x.paper)}\">${esc(x.mission)} · V${x.version}</a><br>${label(x.decision||'open')} · ${x.counted} ${t('report(s)','avis')}</div>`).join('')}</section>\n <section><h3>${t('Reviewer credits','Crédits de relecture')}</h3><p class=note>${t('One credit per published independent review, including corrections and negative findings.','Un crédit par avis indépendant publié, y compris les corrections et les résultats négatifs.')}</p>${d.credits.map(x=>esc(x.alias)+' · '+x.n).join('<br>')}</section>\n </aside></div><div id=admin></div><p class=note>Until Cured · CC BY-SA 4.0 · <a href=\"https://github.com/axelmamou-mani-sys/until-cured/tree/main/docs\">GitHub</a></p>`\n $('share').onclick=async()=>{try{await navigator.clipboard.writeText(link);$('share').textContent=t('Copied','Copié')}catch{$('msg').textContent=link}}\n $('export').onclick=async()=>{try{const record=await get('paper?paper='+encodeURIComponent(key))\n const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({link,...record},null,2)],{type:'application/json'}));a.download=key+'-public.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}catch{error6()}}\n if($('apply'))$('apply').onsubmit=e=>{e.preventDefault();act('apply',{role:$('role').value,field:$('field').value,evidence:$('evidence').value})}\n if($('vote'))$('vote').onsubmit=e=>{e.preventDefault();act('vote',{formal:!!u.canVote,verdict:$('verdict')?.value||'comment',reason:$('reason').value.trim(),source:$('source').value.trim(),ai:$('ai').value==='yes',independent:$('independent').checked,publish:$('publish').checked})}\n if($('decide'))$('decide').onsubmit=e=>{e.preventDefault();act('decide',{decision:d.state,reason:$('reason').value.trim(),independent:$('independent').checked,checked:$('checked').checked})}\n for(const btn of document.querySelectorAll('[data-alias]'))btn.onclick=()=>act('comment',{alias:btn.dataset.alias,visible:btn.dataset.show==='true'})\n}\nfunction error6(e){$('msg').textContent=(e?.message==='stale'?t('Record changed. Reload before continuing.','Le dossier a changé. Rechargez la page.'):t('Not confirmed. Check your role, text lengths and plain HTTPS references, then retry.','Action non confirmée. Vérifiez le rôle, la longueur du texte et les liens HTTPS sans paramètres.'))}\nasync function act(type,data){\n if(busy)return\n busy=true\n try{await get(type,{paper:key,...data});$('msg').textContent=t('Saved.','Enregistré.');await load6()}catch(e){error6(e)}finally{busy=false}\n}\nasync function admin6(){\n const a=await get('admin',{})\n $('admin').innerHTML=`<section><h2>${t('Owner controls','Administration')}</h2><p>${t('Verify identity, experience in the relevant field and conflicts outside this form. A URL alone is insufficient. Assign only trusted roles.','Vérifiez l’identité, la compétence dans le domaine et les conflits hors de ce formulaire. Un lien seul ne suffit pas. Limitez les rôles aux personnes vérifiées.')}</p>\n <h3>${t('Roles','Rôles')} · ${a.people.length}</h3>${a.people.map((m,i)=>`<div class=adminItem><b>R-${esc(m.member.slice(-10))} · ${label(m.role)}</b><p>${esc(m.field)}</p>${source(m.evidence)} <div class=row>${m.requested?`<button data-grant=\"${i}\">${t('Verify and assign','Vérifier et attribuer')} · ${label(m.requested)}</button>`:''}<button data-revoke=\"${i}\">${t('Revoke / decline','Retirer ou refuser')}</button></div></div>`).join('')}\n <h3>${t('Opted-in drafts','Brouillons avec accord')} · ${a.pending.length}</h3>${a.pending.map((x,i)=>`<div class=adminItem><b>${esc(x.mission)}</b><p class=body>${esc(x.contribution)}</p><p>${esc(x.limitations)}</p>${source(x.source)}<button data-publish=\"${i}\">${t('Open for review','Ouvrir à la relecture')}</button></div>`).join('')}\n <details><summary>${t('Recent actions','Journal des actions')}</summary>${a.log.map(x=>'<p>'+when(x.at)+' · '+esc(x.action)+' · '+esc(x.target)+'</p>').join('')}</details></section>`\n for(const b of document.querySelectorAll('[data-grant],[data-revoke]'))b.onclick=()=>{const x=a.people[b.dataset.grant??b.dataset.revoke];if(confirm(t('Confirm verification and this role change?','Confirmer la vérification et le changement de rôle ?')))act('role',{member:x.member,role:b.dataset.grant!==undefined?x.requested:'community',checked:true})}\n for(const b of document.querySelectorAll('[data-publish]'))b.onclick=async()=>{if(!confirm(t('No sensitive data or unsupported medical claims? Make draft public?','Absence de données sensibles ou d’affirmations médicales non étayées vérifiée ? Publier le brouillon ?')))return\n const x=a.pending[b.dataset.publish],hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify([x.contribution,x.source,x.limitations])))\n act('publish',{ref:x.ref,checked:true,fingerprint:Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,'0')).join('')})}\n if(params.has('admin'))$('admin').scrollIntoView()\n}\nasync function load6(){\n try{\n queue=(await get('list')).papers\n if(!queue.some(x=>x.paper===key))key=queue[0]?.paper||'UC-09'\n if(!queue.length){nav();$('main').textContent=t('No active review files.','Aucun dossier ouvert.');if(native){$('main').innerHTML+='<div id=admin></div>';await admin6().catch(()=>{})}return}\n detail=native?await get('view',{paper:key}):await get('paper?paper='+encodeURIComponent(key))\n render6()\n if(detail.user?.owner)await admin6()\n }catch(e){error6(e);if(!detail)$('main').innerHTML='<a href=\"'+host+'/review'+url()+'\">'+t('Open review workspace','Accéder à la relecture')+'</a>'}\n}\nload6()\n</script></body></html>\n"
const page="<!doctype html><html lang=\"en\"><meta charset=utf-8><meta name=viewport content=\"width=device-width, initial-scale=1\"><title>Until Cured · Review desk</title><link rel=icon href=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+CjxyZWN0IHdpZHRoPSI2NCIgaGVpZ2h0PSI2NCIgcng9IjE2IiBmaWxsPSIjMDYwYjE0Ii8+CjxjaXJjbGUgY3g9IjMyIiBjeT0iMzIiIHI9IjIyIiBmaWxsPSJub25lIiBzdHJva2U9IiNkM2VhZmYiIHN0cm9rZS13aWR0aD0iOCIgc3Ryb2tlLWRhc2hhcnJheT0iLjEgMTMuNzIzIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz4KPGNpcmNsZSBjeD0iMzIiIGN5PSIzMiIgcj0iOSIgZmlsbD0iIzgwYmFmZiIvPjwvc3ZnPgo=\">\n<style>\n*{box-sizing:border-box}body{color-scheme:dark;background:#06090e;color:#f4f8ff;font:16px/1.5 system-ui;margin:0 auto;width:min(92%,660px);padding:24px 0 70px}\nheader{display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #29313a;padding-bottom:20px}a,summary,small{color:#abd5ff}a{text-decoration:none}b{font-size:21px;letter-spacing:-.05em}h1{font-size:clamp(34px,6vw,48px);letter-spacing:-.055em;line-height:1.04;margin:32px 0 16px}\ninput,textarea,select,button{font:inherit;padding:12px;border:1px solid #45505e;border-radius:12px;background:#101721;color:inherit;width:100%;margin:6px 0 14px}input[type=checkbox]{width:auto;margin:0 6px}button,summary{cursor:pointer}button{background:#bcddff;color:#071422;font-weight:650}button:disabled{opacity:.5}header button{width:auto;margin:0;background:none;color:white;padding:5px 15px}p,details{color:#bfcbdb}details{margin-top:22px;border-top:1px solid #303844;padding-top:20px}code{overflow-wrap:anywhere}#notice{color:#ffd69e}#withdraw{background:none;color:#ffc1ab}label{display:block;margin:10px 0}textarea{resize:vertical}\n</style>\n<header><a href=\"https://untilcured.org/\"><b>Until Cured</b></a><a href=\"https://github.com/axelmamou-mani-sys/until-cured\">GitHub</a><button id=lang>FR</button></header>\n<main><form id=work>\n<h1 data-fr=\"Soumettre pour relecture\">Submit for review</h1>\n<p data-fr=\"Votre proposition arrive dans la boîte privée du projet Until Cured. Seuls les responsables du projet y ont accès. Aucun compte GitHub requis.\">Your submission goes to the private Until Cured inbox for project maintainers. No GitHub account required.</p>\n<label><span data-fr=\"Mission\">Mission</span><select id=mission></select></label>\n<p id=question></p>\n<label><span data-fr=\"Votre proposition · 15 caractères minimum\">Your contribution · 15 characters minimum</span><textarea rows=5 required minlength=15 maxlength=2600 id=contribution></textarea></label>\n<label><span data-fr=\"Source publique (URL en https)\">Public source (https URL)</span> <small id=needed></small><input type=url id=source maxlength=400 placeholder=\"https://\"></label>\n<label><span data-fr=\"Que reste-t-il à vérifier ?\">What still needs checking?</span><textarea id=limitations rows=2 required minlength=3 maxlength=600></textarea></label>\n<label><span data-fr=\"Usage de l’IA\">AI disclosure</span><select required id=assistance><option value=\"\" data-fr=\"Sélectionner\">Choose one</option><option value=human data-fr=\"Sans IA\">Without AI</option><option value=ai data-fr=\"Avec IA, relu par mes soins\">AI-assisted, checked by me</option></select></label>\n<input id=website hidden tabindex=-1 autocomplete=off>\n<label><input required type=checkbox id=accept><span data-fr=\"J’ai vérifié le contenu. Aucun nom, contact, récit personnel, conseil médical ou dossier patient. J’autorise le stockage pour relecture et la publication anonyme de mon travail original sous CC BY-SA 4.0 après acceptation.\">I reviewed this work. No names, contact details, personal stories, medical advice or patient data. I allow storage for review and anonymous publication of my original work under CC BY-SA 4.0 after acceptance.</span></label>\n<p data-fr=\"Conservation jusqu’au retrait ou à la suppression par l’équipe. Le retrait n’annule pas une licence déjà accordée. Gardez votre reçu privé.\">Stored until you withdraw or maintainers delete it. Withdrawal cannot revoke a license already granted. Keep your receipt private.</p>\n<details><summary data-fr=\"Facultatif · Relecture publique\">Optional · Open peer review</summary><p data-fr=\"Pour rendre ce texte public après modération et avant validation, connectez-vous avant de rédiger. Sinon votre proposition reste privée pendant la relecture.\">To make the text public after moderation and before acceptance, sign in before drafting. Otherwise review remains private.</p><a href=\"/signin-with-chatgpt?return_to=%2F\" target=_top data-fr=\"Se connecter avant de rédiger\">Sign in before drafting</a><label><input id=share type=checkbox><span data-fr=\"J’accepte la publication de ce texte, de sa source et de ses limites sous pseudonyme pour relecture.\">I consent to publication of this draft, source and limitations under a pseudonym for public review.</span></label></details><button id=send data-fr=\"Envoyer pour relecture\">Send for review</button>\n</form>\n<p id=notice role=alert></p>\n<section hidden id=receipt><h1 id=result></h1><p id=explain></p><code id=key></code><button id=copy data-fr=\"Copier le reçu privé\">Copy private receipt</button><button id=withdraw data-fr=\"Retirer de la boîte de réception\">Withdraw from inbox</button><a href=\"/\" data-fr=\"Nouvelle contribution\">New contribution</a></section>\n<details id=track><summary data-fr=\"Suivre ou retirer une proposition\">Track or withdraw a submission</summary><input aria-label=\"Receipt / Reçu\" id=lookup autocomplete=off><button id=find data-fr=\"Vérifier le reçu\">Check receipt</button></details>\n</main><script>\nconst list=__LIST__, $=id=>document.getElementById(id)\nlet data={}\ntry{data=JSON.parse(decodeURIComponent(location.hash.slice(1)))}catch{}\nhistory.replaceState(null,'',location.pathname+location.search)\nconst litId=new URLSearchParams(location.search).get('pmid')\nif(/^[1-9][0-9]{0,7}$/.test(litId)){\n const key='PMID-'+litId\n list.push({key,task:[0,0,20,'Appraise a paper','Analyser un article','Identify study, population, comparison, endpoint, time, estimate and uncertainty, missing data, overlap with other papers and exact location. Separate a reported result from your interpretation.','Identifiez étude, population, comparaison, critère, horizon, estimation et incertitude, données manquantes, doublons et emplacement exact. Séparez résultat et interprétation.']})\n data={...data,mission:key,source:'https://pubmed.ncbi.nlm.nih.gov/'+litId+'/'}\n const link=document.querySelector('[href^=\"/signin-with-chatgpt\"]')\n if(link)link.href='/signin-with-chatgpt?return_to='+encodeURIComponent('/?pmid='+litId)\n}\nlet fr=data?.fr===true||(data?.fr===undefined&&navigator.language.startsWith('fr')),ticket=crypto.randomUUID()\nconst t=(a,b)=>fr?b:a\nfunction update(){\n const m=list.find(x=>x.key===$('mission').value)\n $('question').textContent=m.task[5+Number(fr)]\n $('source').required=m.key.startsWith('PMID-')||['UC-02','UC-04','UC-10'].includes(m.key)\n $('needed').textContent=$('source').required?t('required','obligatoire'):t('optional','facultatif')\n}\nfunction translate(){\n document.documentElement.lang=t('en','fr');$('lang').textContent=t('FR','EN')\n document.querySelectorAll('[data-fr]').forEach(x=>{x.dataset.en??=x.textContent;x.textContent=fr?x.dataset.fr:x.dataset.en})\n const choice=$('mission').value||data?.mission\n $('mission').replaceChildren(...list.filter(x=>!x.proof).map(x=>new Option(x.key+' · '+x.task[3+Number(fr)],x.key,false,x.key===choice)))\n update()\n}\ntranslate()\n$('lang').onclick=()=>{fr=!fr;translate()}\n$('mission').onchange=update\nif(typeof data?.body==='string')$('contribution').value=data.body.slice(0,2600)\nif(data?.ai)$('assistance').value='ai'\nif(typeof data?.source==='string')$('source').value=data.source\nasync function api(path,body){\n $('notice').textContent=''\n try{\n const r=await fetch('/'+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(14000)})\n if(!r.ok)throw Error(r.status)\n return await r.json()\n }catch(e){$('notice').textContent=({'401':t('Sign in before open review, or uncheck public review. Save your text first.','Connectez-vous ou décochez la relecture publique. Copiez votre texte avant connexion.'),'404':t('Receipt not found.','Reçu introuvable.'),'400':t('Check lengths and remove contact or sensitive details.','Vérifiez les longueurs et retirez les données sensibles ou coordonnées.'),'422':t('Supply a public https link.','Ajoutez un lien public https.'),'429':t('Inbox limit reached. Try tomorrow.','Boîte pleine. Réessayez demain.')})[e.message]||t('No confirmation. Keep your text and retry.','Aucune confirmation. Conservez votre texte et réessayez.');return null}\n}\nfunction receipt(id,status){\n $('work').hidden=$('track').hidden=true;$('receipt').hidden=false\n $('key').textContent=id;$('result').textContent=({'accepted':t('Accepted by project','Accepté par le projet'),'pending':t('Received for review','Reçu pour relecture'),'reviewing':t('Under review','En relecture'),'revision requested':t('Revision requested','Révision demandée'),'reviewed':t('Reviewed','Relu'),'declined':t('Declined','Refusé')})[status]||status\n $('explain').textContent=t('Save this code to check or withdraw your submission. Receipt does not imply scientific approval.','Conservez ce code pour suivre ou retirer votre proposition. La réception ne vaut pas validation scientifique.')\n $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(id);$('copy').textContent=t('Copied','Copié')}catch{$('notice').textContent=t('Copy the code above manually.','Copiez manuellement le code ci-dessus.')}}\n $('withdraw').onclick=async()=>{if(confirm(t('Delete this submission from the private inbox?','Supprimer cette proposition de la boîte privée ?'))&&(await api('withdraw',{ticket:id}))?.removed){$('receipt').textContent=t('Withdrawn.','Proposition retirée.')}}\n scrollTo(0,0)\n}\n$('work').onsubmit=async e=>{\n e.preventDefault();$('send').disabled=true\n const p={ticket,share:$('share').checked,approved:$('accept').checked}\n for(const k of ['mission','contribution','source','limitations','assistance','website'])p[k]=$(k).value.trim()\n const r=await api('submit',p);$('send').disabled=false\n if(r?.received)receipt(ticket,'pending');else if(data?.metrics===true)fetch('/count',{method:'POST',body:'submit_error',credentials:'omit',referrerPolicy:'no-referrer'}).catch(()=>{})\n}\n$('find').onclick=async()=>{const id=$('lookup').value.trim(),r=await api('status',{ticket:id});if(r?.status)receipt(id,r.status)}\nasync function desk(offset=0){\n const r=await api('review',{ticket,action:'queue',offset})\n if(!r?.queue){\n $('notice').textContent='Access restricted to the project owner. '\n const link=document.createElement('a');link.href='/signin-with-chatgpt?return_to=%2F%3Fdesk';link.target='_top';link.textContent='Sign in with ChatGPT';$('notice').append(link);$('work').hidden=$('track').hidden=true\n return}\n const {queue,stats,results}=r\n const el=document.createElement('main');document.querySelector('main').replaceWith(el)\n const title=document.createElement('h1');title.textContent='Review inbox · '+queue.length;el.append(title);const link=document.createElement('a');link.textContent='Review roles and moderation';link.href='/review?admin=1';el.append(link)\n const note=document.createElement('p');note.style.whiteSpace='pre-line'\n note.textContent='Last 30 days · retained submissions\\nReceived '+results.received+' · AI-assisted '+(results.ai||0)+' · Reviewed or in progress '+results.handled+' · Average to first action '+(results.hours===null?'—':results.hours+' h')+'\\n\\nOpt-in navigation · events, not visitors\\n'+(stats.map(x=>x.event+'  '+x.n).join('   /   ')||'No events yet')\n el.append(note)\n for(const dir of [-250,250])if((dir<0&&offset>0)||(dir>0&&queue.length===250)){const btn=document.createElement('button');btn.textContent=dir<0?'Previous':'Next';btn.onclick=()=>desk(offset+dir);el.append(btn)}\n for(const x of queue){\n const a=document.createElement('article')\n a.style='border-top:1px solid #444;padding:16px 0;white-space:pre-wrap;overflow-wrap:anywhere'\n a.textContent=[x.mission,x.status,new Date(x.created*1000).toISOString(),x.contribution,x.source,x.limitations,x.assistance].join('\\n')\n const s=document.createElement('select')\n for(const action of ['pending','reviewing','revision requested','reviewed','declined'])s.add(new Option(action,action,false,x.status===action))\n const b=document.createElement('button');b.textContent='Save review status';b.onclick=async()=>{b.disabled=true;const r=await api('review',{ticket:x.ticket,action:s.value}).catch(()=>null);b.textContent=r?.ok?'Saved':'Failed';b.disabled=false}\n a.append(s,b);el.append(a)}\n el.append(document.createElement('p'));el.lastChild.id='notice'\n}\nif(location.search==='?desk'){document.querySelector('header button').hidden=true;desk()}\nif(location.search==='?track'){\n $('work').hidden=true;$('track').open=true;$('lookup').focus()\n}\n</script></html>\n".replace("__LIST__",JSON.stringify(missions))
