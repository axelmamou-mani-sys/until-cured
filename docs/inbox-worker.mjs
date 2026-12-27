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
 return send({now,active,latest,...totals,open:pool().length})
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
 let keys=r.mode==='test'?['TEST']:pool().filter(x=>(p.sources===true||!withSource[x.key])&&(!r.preferred||r.preferred===x.key)).map(x=>x.key)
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

export default {async fetch(req,{DB,OWNER_HASH:envOwnerHash}){
 const u=new URL(req.url)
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
 if(!email||Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(email.toLowerCase()))),n=>n.toString(16).padStart(2,'0')).join('')!==envOwnerHash)return response({},403)
 if(p.action==='queue'){
 const queue=(await DB.prepare('SELECT * FROM submissions ORDER BY created DESC LIMIT 250 OFFSET ?').bind(Number.isSafeInteger(p.offset)&&p.offset>0?p.offset:0).all()).results
 const stats=(await DB.prepare("SELECT event,sum(total) AS n FROM activity WHERE day>=date('now','-29 days') GROUP BY event").all()).results
 const results=await DB.prepare("SELECT COUNT(*) AS received, sum(assistance='ai') AS ai, count(first_review) AS handled, round(avg(first_review-created)/3600,1) AS hours FROM submissions WHERE created>?").bind(now-2592000).first()
 return response({queue,stats,results})}
 if(!['pending','reviewing','revision requested','reviewed','declined'].includes(p.action))return response({},400)
 await DB.prepare('UPDATE submissions SET status=?,first_review=COALESCE(first_review,?) WHERE ticket=?').bind(p.action,p.action==='pending'?null:now,ticket).run()
 return response({ok:true})}
 if(u.pathname==='/status'){
 const entry=await DB.prepare('SELECT status,mission,created FROM submissions WHERE ticket=?').bind(ticket).first()
 return entry?response(entry):response({},404)}
 if(u.pathname==='/withdraw'){
 await DB.prepare('DELETE FROM submissions WHERE ticket=?').bind(ticket).run()
 return response({removed:true})}
 if(u.pathname!=='/submit'||p.website!==''||!['human','ai'].includes(assistance)||!missions.some(m=>m.key===mission&&!m.proof)||p.approved!==true||!clean(contribution,2600)||contribution.trim().length<15||!clean(source,400)||!clean(limitations,600)||limitations.trim().length<3)return response({},400)
 if(source||['UC-02','UC-04','UC-10'].includes(mission)){
 let url
 try{url=new URL(source)}catch{return response({},422)}
 if(url.protocol!=='https:'||url.password||url.username)return response({},422)}
 const res=await DB.prepare("INSERT OR IGNORE INTO submissions(ticket,mission,contribution,source,limitations,assistance,created) SELECT ?,?,?,?,?,?,? WHERE (SELECT COUNT(*) FROM submissions WHERE created>?)<250").bind(ticket,mission,contribution,source,limitations,assistance,now,now-86400).run()
 if(!res.meta.changes){
 const old=await DB.prepare('SELECT * FROM submissions WHERE ticket=?').bind(ticket).first()
 if(!old)return response({},429)
 if(!['mission','contribution','source','limitations','assistance'].every(k=>old[k]===p[k]))return response({},409)}
 return response({received:true},201)
 }catch{return response({},503)}
}}
const missions=[{"key": "UC-01", "task": [0, 0, 3, "Improve our welcome message", "Améliorer notre message d’accueil", "Rewrite “Help us reproduce findings across independent datasets” in one sentence a 12-year-old could understand.", "Reformulez « Aidez-nous à reproduire les résultats sur des jeux de données indépendants » pour un enfant de 12 ans."], "proof": ""}, {"key": "UC-02", "task": [0, 0, 5, "Check a scientific reference", "Vérifier une référence scientifique", "Open the article. Compare the first author, year and journal against Orth, 2022, Cell Reports. Record any difference.", "Ouvrez l’article. Vérifiez le premier auteur, l’année et la revue par rapport à Orth, 2022, Cell Reports. Notez tout écart."], "proof": ""}, {"key": "UC-03", "task": [1, 3, 5, "Audit the synthetic check", "Auditer le contrôle fictif", "Find the IDs shared by two fictional lists.", "Trouvez les identifiants communs à deux listes fictives."], "proof": ""}, {"key": "UC-04", "task": [2, 2, 30, "Review an imaging question", "Évaluer une question en imagerie", "Can results from imaging studies be compared across hospitals? Identify a missing condition and a public source.", "Les résultats d’imagerie sont-ils comparables entre hôpitaux ? Identifiez une condition manquante et une source publique."], "proof": ""}, {"key": "UC-05", "task": [3, 3, 15, "Test the contribution workflow", "Tester le parcours de contribution", "Navigate this site using only the keyboard. Record any focus or navigation issue and suggest a fix.", "Naviguez au clavier seul. Décrivez un problème de navigation ou de focus et proposez une correction."], "proof": ""}, {"key": "UC-06", "task": [4, 0, 10, "Offer a community workshop", "Proposer un atelier participatif", "Outline the format, skills and time your organization could offer. Do not include names or contact details.", "Décrivez le format, les compétences et le temps proposés. Ne donnez ni noms ni coordonnées."], "proof": ""}, {"key": "UC-07", "task": [2, 1, 20, "Draft a review charter", "Rédiger une charte de relecture", "Define a conflict of interest and a rule for independent review.", "Définissez un conflit d’intérêts et une règle pour une relecture indépendante."], "proof": ""}, {"key": "UC-08", "task": [2, 4, 20, "Document conflicting evidence", "Documenter les résultats contradictoires", "List the fields needed to compare two contradictory studies fairly.", "Listez les éléments nécessaires à une comparaison équitable de deux études contradictoires."], "proof": ""}, {"key": "UC-09", "task": [2, 5, 20, "Set independent review criteria", "Définir les critères de revue", "Describe how an independent reviewer should report uncertainties.", "Décrivez comment signaler les incertitudes lors d’une revue indépendante."], "proof": ""}, {"key": "UC-10", "task": [0, 6, 10, "Make trial terminology clearer", "Simplifier le langage des essais", "Choose a term in the NCI patient guide and explain it in plain language. Include the source.", "Choisissez un terme du guide du NCI et expliquez-le simplement en citant la source."], "proof": ""}, {"key": "UC-11", "task": [0, 7, 5, "Prepare a question for patient groups", "Préparer une question pour les associations", "Draft one open question about priorities for quality of life. Do not include personal stories.", "Rédigez une question ouverte sur les priorités de qualité de vie, sans récit personnel."], "proof": ""}, {"key": "UC-12", "task": [2, 8, 20, "Identify follow-up gaps", "Identifier les limites du suivi", "Draft a checklist for reporting follow-up duration and missing observations in public studies.", "Proposez une liste de contrôle pour rendre compte des durées de suivi et des observations manquantes."], "proof": ""}, {"key": "UC-13", "task": [3, 2, 15, "Design a dataset license checklist", "Créer une grille de licences", "List fields for tracking source, attribution, permissions and restrictions.", "Listez les champs pour suivre les sources, les autorisations et les restrictions."], "proof": ""}, {"key": "UC-14", "task": [4, 1, 10, "Map missing expertise", "Identifier les expertises manquantes", "Suggest two roles a community advisory group needs and explain why.", "Proposez deux compétences pour un comité consultatif et justifiez ce choix."], "proof": ""}, {"key": "NEW", "task": [0, 0, 0, "Propose a mission", "Proposer une mission", "What should we do, and how could someone check it?", "Que faire et comment vérifier le résultat ?"], "proof": ""}]
const page="<!doctype html><html lang=\"en\"><meta charset=utf-8><meta name=viewport content=\"width=device-width, initial-scale=1\"><title>Until Cured · Review desk</title><link rel=icon href=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+CjxyZWN0IHdpZHRoPSI2NCIgaGVpZ2h0PSI2NCIgcng9IjE2IiBmaWxsPSIjMDYwYjE0Ii8+CjxjaXJjbGUgY3g9IjMyIiBjeT0iMzIiIHI9IjIyIiBmaWxsPSJub25lIiBzdHJva2U9IiNkM2VhZmYiIHN0cm9rZS13aWR0aD0iOCIgc3Ryb2tlLWRhc2hhcnJheT0iLjEgMTMuNzIzIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz4KPGNpcmNsZSBjeD0iMzIiIGN5PSIzMiIgcj0iOSIgZmlsbD0iIzgwYmFmZiIvPjwvc3ZnPgo=\">\n<style>\n*{box-sizing:border-box}body{color-scheme:dark;background:#06090e;color:#f4f8ff;font:16px/1.5 system-ui;margin:0 auto;width:min(92%,660px);padding:24px 0 70px}\nheader{display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #29313a;padding-bottom:20px}a,summary,small{color:#abd5ff}a{text-decoration:none}b{font-size:21px;letter-spacing:-.05em}h1{font-size:clamp(34px,6vw,48px);letter-spacing:-.055em;line-height:1.04;margin:32px 0 16px}\ninput,textarea,select,button{font:inherit;padding:12px;border:1px solid #45505e;border-radius:12px;background:#101721;color:inherit;width:100%;margin:6px 0 14px}input[type=checkbox]{width:auto;margin:0 6px}button,summary{cursor:pointer}button{background:#bcddff;color:#071422;font-weight:650}button:disabled{opacity:.5}header button{width:auto;margin:0;background:none;color:white;padding:5px 15px}p,details{color:#bfcbdb}details{margin-top:22px;border-top:1px solid #303844;padding-top:20px}code{overflow-wrap:anywhere}#notice{color:#ffd69e}#withdraw{background:none;color:#ffc1ab}label{display:block;margin:10px 0}textarea{resize:vertical}\n</style>\n<header><a href=\"https://untilcured.org/\"><b>Until Cured</b></a><a href=\"https://github.com/axelmamou-mani-sys/until-cured\">GitHub</a><button id=lang>FR</button></header>\n<main><form id=work>\n<h1 data-fr=\"Soumettre pour relecture\">Submit for review</h1>\n<p data-fr=\"Votre proposition arrive dans la boîte privée du projet Until Cured. Seuls les responsables du projet y ont accès. Aucun compte GitHub requis.\">Your submission goes to the private Until Cured inbox for project maintainers. No GitHub account required.</p>\n<label><span data-fr=\"Mission\">Mission</span><select id=mission></select></label>\n<p id=question></p>\n<label><span data-fr=\"Votre proposition · 15 caractères minimum\">Your contribution · 15 characters minimum</span><textarea rows=5 required minlength=15 maxlength=2600 id=contribution></textarea></label>\n<label><span data-fr=\"Source publique (URL en https)\">Public source (https URL)</span> <small id=needed></small><input type=url id=source maxlength=400 placeholder=\"https://\"></label>\n<label><span data-fr=\"Que reste-t-il à vérifier ?\">What still needs checking?</span><textarea id=limitations rows=2 required minlength=3 maxlength=600></textarea></label>\n<label><span data-fr=\"Usage de l’IA\">AI disclosure</span><select required id=assistance><option value=\"\" data-fr=\"Sélectionner\">Choose one</option><option value=human data-fr=\"Sans IA\">Without AI</option><option value=ai data-fr=\"Avec IA, relu par mes soins\">AI-assisted, checked by me</option></select></label>\n<input id=website hidden tabindex=-1 autocomplete=off>\n<label><input required type=checkbox id=accept><span data-fr=\"J’ai vérifié le contenu. Aucun nom, contact, récit personnel, conseil médical ou dossier patient. J’autorise le stockage pour relecture et la publication anonyme de mon travail original sous CC BY-SA 4.0 après acceptation.\">I reviewed this work. No names, contact details, personal stories, medical advice or patient data. I allow storage for review and anonymous publication of my original work under CC BY-SA 4.0 after acceptance.</span></label>\n<p data-fr=\"Conservation jusqu’au retrait ou à la suppression par l’équipe. Le retrait n’annule pas une licence déjà accordée. Gardez votre reçu privé.\">Stored until you withdraw or maintainers delete it. Withdrawal cannot revoke a license already granted. Keep your receipt private.</p>\n<button id=send data-fr=\"Envoyer pour relecture\">Send for review</button>\n</form>\n<p id=notice role=alert></p>\n<section hidden id=receipt><h1 id=result></h1><p id=explain></p><code id=key></code><button id=copy data-fr=\"Copier le reçu privé\">Copy private receipt</button><button id=withdraw data-fr=\"Retirer de la boîte de réception\">Withdraw from inbox</button><a href=\"/\" data-fr=\"Nouvelle contribution\">New contribution</a></section>\n<details id=track><summary data-fr=\"Suivre ou retirer une proposition\">Track or withdraw a submission</summary><input aria-label=\"Receipt / Reçu\" id=lookup autocomplete=off><button id=find data-fr=\"Vérifier le reçu\">Check receipt</button></details>\n</main><script>\nconst list=__LIST__, $=id=>document.getElementById(id)\nlet data={}\ntry{data=JSON.parse(decodeURIComponent(location.hash.slice(1)))}catch{}\nhistory.replaceState(null,'',location.pathname+location.search)\nlet fr=data?.fr===true||(data?.fr===undefined&&navigator.language.startsWith('fr')),ticket=crypto.randomUUID()\nconst t=(a,b)=>fr?b:a\nfunction update(){\n const m=list.find(x=>x.key===$('mission').value)\n $('question').textContent=m.task[5+Number(fr)]\n $('source').required=['UC-02','UC-04','UC-10'].includes(m.key)\n $('needed').textContent=$('source').required?t('required','obligatoire'):t('optional','facultatif')\n}\nfunction translate(){\n document.documentElement.lang=t('en','fr');$('lang').textContent=t('FR','EN')\n document.querySelectorAll('[data-fr]').forEach(x=>{x.dataset.en??=x.textContent;x.textContent=fr?x.dataset.fr:x.dataset.en})\n const choice=$('mission').value||data?.mission\n $('mission').replaceChildren(...list.filter(x=>!x.proof).map(x=>new Option(x.key+' · '+x.task[3+Number(fr)],x.key,false,x.key===choice)))\n update()\n}\ntranslate()\n$('lang').onclick=()=>{fr=!fr;translate()}\n$('mission').onchange=update\nif(typeof data?.body==='string')$('contribution').value=data.body.slice(0,2600)\nif(data?.ai)$('assistance').value='ai'\nif(typeof data?.source==='string')$('source').value=data.source\nasync function api(path,body){\n $('notice').textContent=''\n try{\n const r=await fetch('/'+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(14000)})\n if(!r.ok)throw Error(r.status)\n return await r.json()\n }catch(e){$('notice').textContent=({'404':t('Receipt not found.','Reçu introuvable.'),'400':t('Check lengths and remove contact or sensitive details.','Vérifiez les longueurs et retirez les données sensibles ou coordonnées.'),'422':t('Supply a public https link.','Ajoutez un lien public https.'),'429':t('Inbox limit reached. Try tomorrow.','Boîte pleine. Réessayez demain.')})[e.message]||t('No confirmation. Keep your text and retry.','Aucune confirmation. Conservez votre texte et réessayez.');return null}\n}\nfunction receipt(id,status){\n $('work').hidden=$('track').hidden=true;$('receipt').hidden=false\n $('key').textContent=id;$('result').textContent=({'pending':t('Received for review','Reçu pour relecture'),'reviewing':t('Under review','En relecture'),'revision requested':t('Revision requested','Révision demandée'),'reviewed':t('Reviewed','Relu'),'declined':t('Declined','Refusé')})[status]||status\n $('explain').textContent=t('Save this code to check or withdraw your submission. Receipt does not imply scientific approval.','Conservez ce code pour suivre ou retirer votre proposition. La réception ne vaut pas validation scientifique.')\n $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(id);$('copy').textContent=t('Copied','Copié')}catch{$('notice').textContent=t('Copy the code above manually.','Copiez manuellement le code ci-dessus.')}}\n $('withdraw').onclick=async()=>{if(confirm(t('Delete this submission from the private inbox?','Supprimer cette proposition de la boîte privée ?'))&&(await api('withdraw',{ticket:id}))?.removed){$('receipt').textContent=t('Withdrawn.','Proposition retirée.')}}\n scrollTo(0,0)\n}\n$('work').onsubmit=async e=>{\n e.preventDefault();$('send').disabled=true\n const p={ticket,approved:$('accept').checked}\n for(const k of ['mission','contribution','source','limitations','assistance','website'])p[k]=$(k).value.trim()\n const r=await api('submit',p);$('send').disabled=false\n if(r?.received)receipt(ticket,'pending');else if(data?.metrics===true)fetch('/count',{method:'POST',body:'submit_error',credentials:'omit',referrerPolicy:'no-referrer'}).catch(()=>{})\n}\n$('find').onclick=async()=>{const id=$('lookup').value.trim(),r=await api('status',{ticket:id});if(r?.status)receipt(id,r.status)}\nasync function desk(offset=0){\n const r=await api('review',{ticket,action:'queue',offset})\n if(!r?.queue){\n $('notice').textContent='Access restricted to the project owner. '\n const link=document.createElement('a');link.href='/signin-with-chatgpt?return_to=%2F%3Fdesk';link.target='_top';link.textContent='Sign in with ChatGPT';$('notice').append(link);$('work').hidden=$('track').hidden=true\n return}\n const {queue,stats,results}=r\n const el=document.createElement('main');document.querySelector('main').replaceWith(el)\n const title=document.createElement('h1');title.textContent='Review inbox · '+queue.length;el.append(title)\n const note=document.createElement('p');note.style.whiteSpace='pre-line'\n note.textContent='Last 30 days · retained submissions\\nReceived '+results.received+' · AI-assisted '+(results.ai||0)+' · Reviewed or in progress '+results.handled+' · Average to first action '+(results.hours===null?'—':results.hours+' h')+'\\n\\nOpt-in navigation · events, not visitors\\n'+(stats.map(x=>x.event+'  '+x.n).join('   /   ')||'No events yet')\n el.append(note)\n for(const dir of [-250,250])if((dir<0&&offset>0)||(dir>0&&queue.length===250)){const btn=document.createElement('button');btn.textContent=dir<0?'Previous':'Next';btn.onclick=()=>desk(offset+dir);el.append(btn)}\n for(const x of queue){\n const a=document.createElement('article')\n a.style='border-top:1px solid #444;padding:16px 0;white-space:pre-wrap;overflow-wrap:anywhere'\n a.textContent=[x.mission,x.status,new Date(x.created*1000).toISOString(),x.contribution,x.source,x.limitations,x.assistance].join('\\n')\n const s=document.createElement('select')\n for(const action of ['pending','reviewing','revision requested','reviewed','declined'])s.add(new Option(action,action,false,x.status===action))\n const b=document.createElement('button');b.textContent='Save review status';b.onclick=async()=>{b.disabled=true;const r=await api('review',{ticket:x.ticket,action:s.value}).catch(()=>null);b.textContent=r?.ok?'Saved':'Failed';b.disabled=false}\n a.append(s,b);el.append(a)}\n el.append(document.createElement('p'));el.lastChild.id='notice'\n}\nif(location.search==='?desk'){document.querySelector('header button').hidden=true;desk()}\nif(location.search==='?track'){\n $('work').hidden=true;$('track').open=true;$('lookup').focus()\n}\n</script></html>\n".replace("__LIST__",JSON.stringify(missions))
