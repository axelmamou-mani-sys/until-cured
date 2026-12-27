const steps9=['filed','receipt','opinion','decision','replication','sponsor','ethics','study','results','guidance','access','followup']
const answers9=Object.fromEntries(['relapse','imaging','survival'].map(id=>[id,solve9(id).map(v=>+v.toFixed(7))]))
function next9(events){
 if(!events.length)return 'filed'
 const last=events.at(-1)
 if(last.action==='hold')return 'resume'
 const stage=events.filter(e=>steps9.includes(e.action)).at(-1)
 return steps9[steps9.indexOf(stage.action)+1]||null
}
async function contractFor(db,id){
 const stages=await many(db,'SELECT action,created FROM cases9 WHERE id=? ORDER BY seq',id)
 return {...contracts[id],id,version:1,priorStages:stages,
   onHold:stages.at(-1)?.action==='hold',
   check:'/v9/check?id='+id,
   precision:'At least 6 decimal places for nonintegers. Absolute tolerance 0.00000501.',
   interpretation:'A matching vector is not clinical validation.'}
}
async function cases9(req,u,db){
 const path=u.pathname.slice(4),id=u.searchParams.get('id')
 const pub=(info,status=200)=>Response.json(info,{status,headers:{'Cache-Control':'no-store','Access-Control-Allow-Origin':'*'}})
 const fail=(error,n=400)=>response({error},n)
 if(!Object.hasOwn(answers9,id))return fail('id',404)
 const read=()=>many(db,'SELECT * FROM cases9 WHERE id=? ORDER BY seq',id)
 const eligible=async actor=>!!await one(db,"SELECT member FROM members6 WHERE role='scientist' AND verified IS NOT NULL AND member=?",actor)
 try{
 if(req.method==='GET'&&path==='brief')return pub(await contractFor(db,id))
 if(req.method==='GET'&&path==='status'){
  const events=await read()
  const available=await one(db,"SELECT COUNT(*) AS n FROM members6 WHERE role='scientist' AND verified IS NOT NULL AND member NOT IN (SELECT actor FROM cases9 WHERE id=? AND action='filed')",id)
  const tally=await one(db,`SELECT count(*) AS n FROM (
    SELECT actor AS c FROM cases9 WHERE id=? AND action='filed'
    UNION SELECT contributor AS c FROM reproductions10 WHERE problem=? AND version=1
   )`,id,id)
  return pub({id,checks:tally.n,version:1,reference:answers9[id],eligible:available.n,events:events.map(({action,created,data,seq})=>({action,created,seq,...JSON.parse(data)})),next:next9(events)})
 }
 if(req.method!=='POST'||req.headers.get('Content-Type')?.split(';')[0]!=='application/json')return fail('format',405)
 if(+req.headers.get('content-length')>4000)return fail('size',413)
 const body=await req.text()
 if(body.length>4000)return fail('size',413)
 const p=JSON.parse(body)
 if(p?.version!==1)return fail('version',409)
 if(path==='check')return pub({pass:verify9(id,p.values),version:1})
 if(req.headers.get('Origin')!==u.origin)return fail('origin',403)
 const who=await identity6(req)
 if(!who)return fail('login',401)
 const actor=who.member,events=await read(),expected=next9(events),seq=events.length
 const scientist=await eligible(actor)
 const independent=scientist&&events[0]?.actor!==actor
 const second=events.find(e=>e.action==='opinion')?.actor!==actor
 const contributed=events[0]?.actor===actor||!!await one(db,'SELECT 1 FROM reproductions10 WHERE problem=? AND version=1 AND contributor=?',id,actor)
 if(path==='role')return response({scientist,independent,second,contributed})
 if(path==='reproduce'){
  if(!seq)return fail('not_filed',409)
  if(expected==='resume')return fail('on_hold',409)
  if(p.confirmed!==true||!verify9(id,p.values))return fail('invalid',422)
  if(contributed)return response({counted:false})
  const saved=await query(db,'INSERT OR IGNORE INTO reproductions10(problem,version,contributor,created) VALUES (?,1,?,?)',id,actor,stamp())
  return response({counted:!!saved.meta.changes})
 }
 if(path!=='record'||!expected||p.seq!==seq)return fail('stale',409)
 if(!p.confirmed)return fail('consent')
 const action=p.action
 let data={}
 if(!seq){
  if(action!=='filed'||p.confirmed!==true||!verify9(id,p.values))return fail('invalid',422)
  data={values:answers9[id]}
 }else{
  if(!independent||p.confirmed!==true||(!second&&expected==='decision'&&action==='decision'))return fail('independent',403)
  if(action!==expected&&(action!=='hold'||expected==='resume'))return fail('step',409)
  if(!clean6(p.note,25,550)||!/^[^@<>]+$/u.test(p.note))return fail('note')
  data.note=p.note
  if(action!=='receipt'&&action!=='hold'&&action!=='resume'){
   if(!url6(p.source))return fail('source')
   const url=new URL(p.source)
   if(url.port||url.pathname==='/'||!/(^|\.)(ncbi\.nlm\.nih\.gov|clinicaltrials\.gov|doi\.org|euclinicaltrials\.eu|clinicaltrialsregister\.eu|ema\.europa\.eu|has-sante\.fr|curie\.fr|cancer\.fr|ansm\.sante\.fr|cancer\.gov|fda\.gov|who\.int|osf\.io|zenodo\.org|esmo\.org|nice\.org\.uk|europa\.eu|legifrance\.gouv\.fr)$/.test(url.hostname))return fail('source')
   data.source=url.href
  }
  data.signer=actor
 }
 const result=await query(db,`INSERT OR IGNORE INTO cases9(id,seq,actor,action,created,data)
 SELECT ?,?,?,?,?,? WHERE (SELECT COUNT(*) FROM cases9 WHERE id=?)=?
 AND (?=0 OR EXISTS(SELECT 1 FROM members6 WHERE member=? AND role='scientist' AND verified IS NOT NULL))`,id,seq,actor,action,stamp(),JSON.stringify(data),id,seq,seq,actor)
 return result.meta.changes?response({recorded:true},201):fail('stale',409)
 }catch(e){return fail(e instanceof SyntaxError?'format':'unavailable',e instanceof SyntaxError?400:503)}
}
