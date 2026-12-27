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
 return many(db,'SELECT '+publicFields6+", (SELECT count(*) FROM reports6 r JOIN members6 m ON m.member=r.member WHERE r.paper=p.paper AND r.role IN ('reviewer','scientist') AND ((p.decision IS NULL AND m.role=r.role) OR (p.decision IS NOT NULL AND r.visible=1))) AS counted "+subst6+"ORDER BY p.created DESC")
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
 if(!item||(!Object.hasOwn(contracts,item.mission)&&!poolMission6(item.mission)&&!await approved8(db,item.mission))||item.source&&!url6(item.source)||await hash6(JSON.stringify([item.contribution,item.source,item.limitations]))!==p.fingerprint)return fail('stale',409)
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
 const contact=req.headers.get('oai-authenticated-user-email')
 const donor=paper.author.startsWith('s')&&await one(db,'SELECT contact_digest FROM run_owners11 WHERE member=? LIMIT 1',paper.author)
 const conflict=donor&&(!contact||donor.contact_digest===await hash6('review-contact:'+contact.toLowerCase().trim()))
 const canVote=!conflict&&who&&!paper.decision&&me!==paper.author&&!own&&grades6.includes(role)&&(!needsScience||role==='scientist')&&['open','expert','arbitration'].includes(state)&&formal.length<3
 const chair=!conflict&&who&&(owner||role==='maintainer')&&!own&&me!==paper.author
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
 if(!who||conflict||paper.decision||me===paper.author||own||p.publish!==true||p.independent!==true||typeof p.ai!=='boolean'||!clean6(p.reason)||p.source&&!url6(p.source))return fail('ineligible',403)
 const signed=p.formal===true
 if(signed&&(!canVote||!verdicts6.includes(p.verdict)||!p.source)||!signed&&p.verdict!=='comment')return fail('not_eligible',403)
 const actual=signed?role:'community'
 // A verified, independent expert can approve a project mission directly.
 // Conflicting opinions still require arbitration. Clinical decisions are separate.
 if(actual==='scientist'&&person?.verified&&p.verdict==='approve'&&formal.every(v=>v.verdict==='approve')){
  if(Object.hasOwn(contracts,paper.mission)&&(await contractFor(db,paper.mission)).onHold)return fail('hold',409)
  const id=paper.paper
  const batch=await db.batch([
   db.prepare(`INSERT OR IGNORE INTO reports6(paper,member,role,verdict,reason,source,ai,created)
    SELECT ?,?,'scientist','approve',?,?,?,? WHERE EXISTS(SELECT 1 FROM papers6 WHERE paper=? AND decision IS NULL AND author<>?)
    AND EXISTS(SELECT 1 FROM members6 WHERE member=? AND verified IS NOT NULL AND role='scientist')
    AND (SELECT count(*) FROM reports6 WHERE paper=?)=?`).bind(id,me,p.reason,p.source,Number(p.ai),now,id,me,me,id,votes.length),
   db.prepare(`UPDATE papers6 SET decision='accepted',reason=?,chair=?,decided=? WHERE paper=? AND decision IS NULL AND (SELECT count(*) FROM reports6 WHERE paper=?)=?
    AND EXISTS(SELECT 1 FROM reports6 WHERE paper=? AND member=? AND verdict='approve' AND role='scientist' AND created=?)`).bind(p.reason,me,now,id,id,votes.length+1,id,me,now),
   db.prepare("UPDATE reports6 SET visible=1 WHERE paper=? AND role IN ('reviewer','scientist') AND EXISTS(SELECT 1 FROM papers6 WHERE paper=? AND decision='accepted' AND chair=? AND decided=?) AND EXISTS(SELECT 1 FROM members6 WHERE member=reports6.member AND role=reports6.role)").bind(id,id,me,now),
   db.prepare("UPDATE submissions SET status='accepted',first_review=COALESCE(first_review,?) WHERE ticket=(SELECT ticket FROM papers6 WHERE paper=? AND decision='accepted' AND chair=? AND decided=?)").bind(now,id,me,now),
   db.prepare("INSERT OR IGNORE INTO journal8(paper,mission,accepted,contribution,limitations,source,reason) SELECT p.paper,p.mission,p.decided,s.contribution,s.limitations,s.source,p.reason "+subst6+"WHERE p.paper=? AND p.decision='accepted' AND p.chair=? AND p.decided=?").bind(id,me,now)])
  return batch[1].meta.changes?out({ok:true,decision:'accepted'}):fail('stale',409)
 }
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
 db.prepare("INSERT OR IGNORE INTO journal8(paper,mission,accepted,contribution,limitations,source,reason) SELECT p.paper,p.mission,p.decided,s.contribution,s.limitations,s.source,p.reason "+subst6+"WHERE p.paper=? AND p.decision='accepted' AND p.chair=? AND p.decided=?").bind(id,me,now),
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
function poolMission6(id){return typeof id==='string' && (/^(?:R0[1-9]-[12]|PMID-[1-9][0-9]{0,7})$/.test(id)||missions.some(m=>m.key===id&&!m.proof&&id!=='NEW'))}

// Public, reproducible, extractive coordinator. No private inbox or votes in the input.
