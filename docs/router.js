export default {async fetch(req,{DB}){
 const u=new URL(req.url)
 // Begin problems router
 if(u.pathname.startsWith('/v9/'))return cases9(req,u,DB)
 if(req.method==='GET'&&u.pathname==='/verify9.js')return new Response(source9,{headers:{'Content-Type':'text/plain;charset=utf-8','X-Content-Type-Options':'nosniff'}})
 if(req.method==='GET'&&u.pathname==='/problems')return new Response(page9,{headers:{'Content-Type':'text/html;charset=utf-8','Cache-Control':'private, no-store','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"}})
 if(u.pathname.startsWith('/v6/'))return peer6(req,u,DB)
 if(req.method==='GET'&&u.pathname==='/direction')return new Response(decisionPage8,{headers:{'Content-Type':'text/html;charset=utf-8','Cache-Control':'private, no-store','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"}})
 if(u.pathname.startsWith('/v8/'))return journal8(req,u,DB)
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
 await DB.batch([DB.prepare("DELETE FROM journal8 WHERE paper IN (SELECT paper FROM papers6 WHERE ticket=?)").bind(ticket),DB.prepare("UPDATE papers6 SET decision='withdrawn', reason=NULL, ticket='withdrawn-'||paper WHERE ticket=?").bind(ticket),DB.prepare('DELETE FROM submissions WHERE ticket=?').bind(ticket)])
 return response({removed:true})}
 const lit=typeof mission==='string'&&/^PMID-[1-9][0-9]{0,7}$/.test(mission)
 const external=await approved8(DB,mission)
 if(external&&source!==external.source)return response({},422)
 if(lit&&source!=='https://pubmed.ncbi.nlm.nih.gov/'+mission.slice(5)+'/')return response({},422)
 if(u.pathname!=='/submit'||p.website!==''||!['human','ai'].includes(assistance)||(!external&&!lit&&!(typeof mission==='string'&&/^R0[1-9]-[12]$/.test(mission))&&!missions.some(m=>m.key===mission&&!m.proof))||p.approved!==true||!clean(contribution,2600)||contribution.trim().length<15||!clean(source,400)||!clean(limitations,600)||limitations.trim().length<3)return response({},400)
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