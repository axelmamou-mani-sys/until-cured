// Public Supabase project settings only. Never accept an account ID from the caller.
async function volunteer11(req){
 const bearer=req.headers.get('authorization')
 if(!accountConfig.key||!/^Bearer [\w.-]{60,7000}$/.test(bearer||''))return null
 const res=await fetch(accountConfig.url+'/auth/v1/user',{redirect:'error',cache:'no-store',
  headers:{Authorization:bearer,apikey:accountConfig.key},signal:AbortSignal.timeout(7000)})
 if(!res.ok)return null
 const user=await res.json()
 if(!valid(user.id)||!user.email_confirmed_at||!user.email||!['github','google'].some(p=>user.app_metadata?.providers?.includes(p)))return null
 return {member:'s'+(await hash6('uc11:'+user.id)).slice(0,32),contact:await hash6('review-contact:'+user.email.toLowerCase().trim())}
}
function extended11(id){
 if(typeof id!=='string')return null
 if(Object.hasOwn(briefs11,id))return {id,...briefs11[id],source:''}
 if(/^PMID-[1-9]\d{0,7}$/.test(id)&&Object.hasOwn(topics8,id.slice(5)))return {id,title:topics8[id.slice(5)][0],
  assignment:'Screen one article for separate Ewing sarcoma results. Name the study, population, outcome, denominator, uncertainty and overlap. Include, exclude or flag as uncertain with reasons. Distinguish abstract from full text.',
  source:'https://pubmed.ncbi.nlm.nih.gov/'+id.slice(5)+'/'}
 if(id==='UC-04')return {id,title:'Compare imaging studies',assignment:missions[3].task[5],source:'https://pubmed.ncbi.nlm.nih.gov/42372754/'}
 return null
}
async function personal11(action,db,member,p,send,err){
 if(action==='offer'){
  if(!token(p.ticket)||p.consent!==true)return err('consent',422)
  const result=await query(db,`UPDATE submissions SET public_author=?
    WHERE ticket=? AND run_id IN (SELECT run_id FROM run_owners11 WHERE member=?)
    AND public_author IS NULL AND NOT EXISTS(SELECT 1 FROM papers6 WHERE ticket=?)`,member,p.ticket,member,p.ticket)
  return result.meta.changes?send({offered:true}):err('unavailable',409)
 }
 const rows=await many(db,`SELECT s.mission,s.created,s.status,s.contribution,s.limitations,s.source,s.ticket,
   s.public_author IS NOT NULL AS offered,p.paper,p.decision
   FROM submissions s JOIN run_owners11 o ON o.run_id=s.run_id LEFT JOIN papers6 p ON p.ticket=s.ticket
   WHERE o.member=? ORDER BY s.created DESC LIMIT 100`,member)
 const tally=await one(db,`SELECT count(DISTINCT p.mission) AS n FROM papers6 p
   JOIN submissions s ON p.ticket=s.ticket JOIN run_owners11 o ON o.run_id=s.run_id
   WHERE o.member=? AND p.author=o.member AND p.decision='accepted'
   AND EXISTS(SELECT 1 FROM reports6 r WHERE r.paper=p.paper AND r.role='scientist' AND r.visible=1 AND r.verdict='approve' AND r.member<>p.author)`,member)
 return send({rows,points:tally.n})
}
