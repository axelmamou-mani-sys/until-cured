const read8="SELECT p.paper,p.mission,p.decided AS accepted,p.reason,s.contribution,s.limitations,s.source "+subst6+"WHERE p.decision='accepted' ORDER BY p.decided DESC,p.paper"
const journalKey8=x=>typeof x==='string'&&/^J-[a-f0-9]{16}$/.test(x)
const link8=id=>'https://pubmed.ncbi.nlm.nih.gov/'+id+'/'
const prompts8={
 overlap:['Check for double counting','Vérifier le risque de double comptage','Compare PMID 23091096 and 37651654. Identify the trial, enrolment and follow-up in each. Cite a precise location in each report, flag uncertainties and say whether the cohorts can be counted independently.','Comparer les articles 23091096 et 37651654. Relever pour chacun l’essai, les inclusions et le suivi. Citer les passages précis, signaler les incertitudes et vérifier si les cohortes peuvent être comptées séparément.'],
 trace:['Trace the evidence','Retrouver les preuves','Find the exact location of the study population, comparator, endpoint, follow-up and missing observations in this publication. Separate reported facts from unavailable information. Cite the section or table.','Retrouver dans cette publication la population, le comparateur, le critère, le suivi et les données manquantes. Citer la section ou le tableau et distinguer ce qui est indiqué de ce qui manque.'],
 check:['Check a reported limitation','Examiner une limite signalée','Check whether the source distinguishes Ewing sarcoma from other populations and reports follow-up, denominators and missing data. Give exact locations and state what remains uncertain.','Vérifier si la source distingue le sarcome d’Ewing des autres populations et indique suivi, effectifs et données manquantes. Citer les passages précis et signaler les incertitudes restantes.'],
 map:['Identify a related study','Identifier une étude liée','Look for the trial ID, recruitment dates, eligibility and references to other reports in this source. Record exact locations and possible overlap without pooling participants.','Relever dans cette source l’identifiant de l’essai, les dates de recrutement, les critères et les autres publications citées. Documenter les chevauchements possibles sans additionner les effectifs.']
}
function decorate8(r){
 const a=prompts8[r.kind]
 return {...r,title:a.slice(0,2),brief:a.slice(2),source:link8(r.pmid),reference:topics8[r.pmid]?.[0]||r.pmid}
}
// Keep sentences intact. Per-topic coverage, common uncertainties and verbatim excerpts only.
function digest8(entries,groups){
 const flags=[['follow',/follow.up|suivi|attrition|loss to follow|seguimiento|随访/i],['missing',/missing|incomplete|manquan|absen|incomplet|fehlend|缺失/i],['overlap',/cohort|double.count|doublon|chevauch|overlap|重复/i],['precision',/confidence|confiance|imprecis|interval|intervalle|variance|effectif|sample size/i]]
 const signals=flags.map(([key,re])=>({key,ids:entries.filter(e=>re.test(e.limitations)).map(e=>e.paper)})).filter(x=>x.ids.length).sort((a,b)=>b.ids.length-a.ids.length)
 const byId=new Map(entries.map(e=>[e.paper,e]))
 const sections=Array.from(groups,([tag,ids])=>{
  const excerpts=ids.slice(0,3).map(id=>{
   const e=byId.get(id)
   const lines=e.contribution.split(/(?<=[.!?。！？])\s+(?=[A-ZÀ-Ü])|\n/u)
   const sentence=lines.find(x=>x.trim().length>=35&&x.trim().length<=420)
   return {id,text:sentence?.trim()||e.contribution,limit:e.limitations}
  })
  return {tag,ids,excerpts}
 })
 return {signals,sections}
}
async function agenda8(db){
 const entries=await many(db,read8)
 const inputs=entries.map(x=>x.paper), revision=(await hash6(JSON.stringify(['journal-1',inputs]))).slice(0,20)
 const rows=await many(db,'SELECT id,revision,inputs,kind,pmid,verdict,reason,actor,decided FROM direction8 ORDER BY rowid DESC')
 const publicRows=await many(db,"SELECT paper,mission,decision FROM papers6 WHERE decision IS NULL OR decision='accepted'")
 const busy=new Map(publicRows.map(x=>[x.mission,x.paper]))
 const history=rows.map(r=>{
  const active=JSON.parse(r.inputs).every(k=>inputs.includes(k))
  return decorate8({...r,inputs:JSON.parse(r.inputs),actor:title6(r.actor),active,paper:busy.get(r.id)||null})
 })
 const released=history.filter(x=>x.active&&x.verdict==='release')
 const queue=released.filter(x=>!x.paper)
 const used=new Set(history.filter(x=>x.active&&(x.verdict==='release'||x.revision===revision)).map(x=>x.kind+'-'+x.pmid))
 const groups=new Map(),refs=new Map()
 for(const e of entries){
  const pmid=e.mission.startsWith('PMID-')?e.mission.slice(5):e.source?.match(/^https:\/\/pubmed\.ncbi\.nlm\.nih\.gov\/(\d+)\/?$/)?.[1]
  e.pmid=pmid||null
  const tag=pmid&&topics8[pmid]?.[1]||(pmid?'literature':e.mission.startsWith('R0')?'road':'methods')
  if(!groups.has(tag))groups.set(tag,[])
  groups.get(tag).push(e.paper)
  if(e.source){if(!refs.has(e.source))refs.set(e.source,[]);refs.get(e.source).push(e.paper)}
 }
 const overlaps=Array.from(refs.values()).filter(v=>v.length>1)
 let pick
 function suggest(kind,pmid,basis){
  if(!pick&&topics8[pmid]&&!used.has(kind+'-'+pmid))pick={kind,pmid,basis}
 }
 // Avoid counting a trial report and a follow-up twice. Screen only an indexed source.
 if(!history.some(r=>r.active&&r.revision===revision&&r.verdict==='release')){
  for(const e of entries)if(e.pmid&&/missing|follow.up|denominator|manquan|effectif|suivi|incomplet/i.test(e.limitations))suggest('check',e.pmid,[e.paper])
  if(!busy.has('R03-1'))suggest('overlap','23091096',entries.filter(e=>['23091096','37651654'].includes(e.pmid)||e.mission==='UC-09').map(e=>e.paper))
  for(const e of entries)if(e.pmid)suggest('map',e.pmid,[e.paper])
  const order=Object.keys(topics8).sort((a,b)=>Number(b)-Number(a))
  for(const id of order)if(!busy.has('PMID-'+id)&&!entries.some(e=>e.pmid===id)&&!released.some(r=>r.pmid===id))suggest('trace',id,[])
 }
 const proposal=pick?decorate8({...pick,id:'J-'+(await hash6([revision,pick.kind,pick.pmid].join(':'))).slice(0,16)}):null
 return {revision,entries,...digest8(entries,groups),groups:Object.fromEntries(groups),overlaps,proposal,history,queue}
}
async function approved8(db,key){
 if(!journalKey8(key))return null
 const r=await one(db,`SELECT id,kind,pmid FROM direction8 d WHERE d.id=? AND d.verdict='release'
 AND NOT EXISTS(SELECT 1 FROM json_each(d.inputs) j WHERE NOT EXISTS(SELECT 1 FROM papers6 p WHERE p.paper=j.value AND p.decision='accepted'))`,key)
 return r?decorate8(r):null
}
async function journal8(req,u,db){
 const reply=(v,n=200,open=false)=>Response.json(v,{status:n,headers:{'Cache-Control':'private, no-store',...(open?{'Access-Control-Allow-Origin':'*'}:{})}})
 try{
 if(req.method==='GET'&&u.pathname==='/v8/journal')return reply(await agenda8(db),200,true)
 if(req.method!=='POST'||req.headers.get('Origin')!==u.origin||req.headers.get('Content-Type')!=='application/json')return reply({error:'origin'},403)
 const who=await identity6(req)
 if(!who)return reply({error:'login'},401)
 const scientist=await one(db,"SELECT member FROM members6 WHERE member=? AND role='scientist' AND verified IS NOT NULL",who.member)
 if(!scientist)return reply({error:'scientist'},403)
 const data=await agenda8(db),item=data.proposal
 const conflict=await one(db,"SELECT 1 AS n FROM papers6 WHERE decision='accepted' AND author=?",who.member)
 if(conflict)return reply({error:'conflict'},403)
 if(u.pathname==='/v8/check')return reply(data)
 if(u.pathname!=='/v8/decide'||!item)return reply({error:'closed'},409)
 const text=await req.text()
 if(text.length>4000)return reply({error:'length'},400)
 const d=JSON.parse(text)
 if(d.id!==item.id||d.revision!==data.revision)return reply({error:'stale'},409)
 if(d.independent!==true||d.checked!==true||!clean6(d.reason,40,800)||!['release','hold'].includes(d.verdict))return reply({error:'fields'},422)
 const inputs=JSON.stringify(data.entries.map(x=>x.paper))
 const res=await query(db,`INSERT OR IGNORE INTO direction8(id,revision,inputs,kind,pmid,verdict,reason,actor,decided)
 SELECT ?,?,?,?,?,?,?,?,? WHERE EXISTS(SELECT 1 FROM members6 WHERE member=? AND role='scientist' AND verified IS NOT NULL)
 AND NOT EXISTS(SELECT 1 FROM direction8 WHERE revision=? AND verdict='release')
 AND (SELECT count(*) FROM papers6 WHERE decision='accepted')=?
 AND NOT EXISTS(SELECT 1 FROM json_each(?) j WHERE NOT EXISTS(SELECT 1 FROM papers6 p WHERE p.paper=j.value AND p.decision='accepted' AND p.author<>?))`,item.id,data.revision,inputs,item.kind,item.pmid,d.verdict,d.reason.trim(),who.member,stamp(),who.member,data.revision,data.entries.length,inputs,who.member)
 return res.meta.changes?reply({ok:true,id:item.id}):reply({error:'stale'},409)
 }catch{return reply({error:'unavailable'},503)}
}

