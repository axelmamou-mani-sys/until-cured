const record6='https://www.isrctn.com/pdf/ISRCTN36453794',asco6='https://www.asco.org/abstracts-presentations/209024'
const reviewLink=(key='UC-09')=>'review.html?paper='+encodeURIComponent(key)+'&lang='+t('en','fr')
const pubmed6=id=>'https://pubmed.ncbi.nlm.nih.gov/'+id+'/'
const notes6=()=>[
['39158802','GEIS',t('Specialist teams combine systemic and local care. Separate newly diagnosed, metastatic and relapsed cases in every synthesis.','Les équipes spécialisées associent traitements généraux et locaux. Distinguer diagnostic initial, présence de métastases et rechute dans chaque synthèse.')],
['23091096','AEWS0031 · 2012',t('Localized disease. Of 568 eligible participants, estimated five-year event-free survival was 73% with shorter intervals vs 65% with standard intervals. This endpoint is not a cure rate.','Maladie localisée, 568 participants éligibles. Survie sans événement estimée à cinq ans de 73 % avec intervalles raccourcis contre 65 % dans le groupe standard. Ce critère ne mesure pas un taux de guérison.')],
['37651654','AEWS0031 · 2023',t('Longer follow-up supports the earlier finding. Count both papers as one trial and preserve the time points.','Le suivi prolongé conforte le résultat initial. Compter un seul essai pour les deux publications et conserver les deux horizons.')],
['36522207','EE2012 · R1',t('Newly diagnosed disease. The first randomisation compared two chemotherapy strategies in 640 participants. Do not extrapolate to relapse.','Au diagnostic, la première randomisation compare deux stratégies de chimiothérapie chez 640 participants. Ne pas extrapoler à la rechute.')],
['41832299','EE2012 · R2',t('A second question in 272 of those participants. Adding zoledronic acid did not demonstrate improved event-free survival (HR 0.92, 95% CI 0.64–1.31). The interval leaves uncertainty.','Autre question chez 272 de ces participants. Aucun gain démontré de survie sans événement avec l’ajout d’acide zolédronique (HR 0,92, IC 95 % 0,64–1,31). L’intervalle laisse une incertitude.')],
['40216575','FSG / NETSARC · GroupOs',t('French guidance recommends expert multidisciplinary discussion for recurrence or refractory disease. Extract Ewing data separately from osteosarcoma.','Les recommandations françaises orientent les rechutes et les résistances vers une discussion multidisciplinaire spécialisée. Isoler les données Ewing de celles de l’ostéosarcome.')],
['42372754',t('Imaging · 2026','Imagerie · 2026'),t('The European guidance identifies uncertainty about follow-up imaging frequency. Compare definitions and timing across studies before pooling.','Les recommandations européennes signalent une incertitude sur la fréquence optimale des examens de suivi. Comparer les définitions et calendriers avant tout regroupement.')]]
function synthesis6(){
return `<section id=evidence class=story><small>00 / ${t('Shared evidence · working draft','Socle commun · synthèse provisoire')}</small><h2>${t('What do we know so far?','Que sait-on déjà ?')}</h2>
<p>${t('We found 195 records to screen. Seven reading notes below connect reports from the same trials and identify open questions. These AI-assisted notes await independent review.','195 références à examiner. Sept notes de lecture relient les publications des mêmes essais et identifient les questions ouvertes. Ces notes rédigées avec une IA attendent une relecture indépendante.')}</p>
<div class=flex><button class=btn onclick="showPapers6()">${t('Browse 195 records','Explorer les 195 références')}</button><a class=line href="evidence.json" download>${t('Download data','Télécharger les données')} ↓</a></div>
<div class=notes>${notes6().map(([id,k,v])=>`<div><a target="_blank" rel=noopener href="${pubmed6(id)}">${k} ↗</a><div>${v} <button class=sub onclick="open6('PMID-${id}')">${t('Check paper','Vérifier l’article')}</button></div></div>`).join('')}</div>
<details><summary>${t('Search method and limits','Méthode et limites')}</summary><p>Europe PMC · MED · 27/12/2026. ${t('Title or abstract search using Ewing name variants. Priority to randomized trials, reviews indexed as systematic, guidelines, meta-analyses and rEECur. Unique PubMed IDs, not unique studies. Check relevance, duplicate cohorts, corrections and retractions. Basic science, observational studies and non-indexed reports are underrepresented. This is a starting sample, not a systematic review.','Recherche dans les titres et résumés avec plusieurs noms du sarcome. Essais randomisés, revues systématiques, recommandations, méta-analyses et rEECur ciblés. Identifiants PubMed uniques. Vérifier la pertinence, les cohortes communes, les corrections et les rétractations. Recherche fondamentale, observations et travaux non indexés sont sous-représentés. Sélection initiale, sans exhaustivité.')}</p>
<a href="collect6.py" download>${t('Reproduce the search','Reproduire la recherche')} ↓</a> · <button class=sub onclick="propose()">${t('Suggest a missing source','Signaler une source manquante')}</button></details></section>`
}
const question6=()=>t('What does rEECur report about quality of life and days in hospital for people with relapsed or refractory Ewing sarcoma?','Que rapporte rEECur sur la qualité de vie et le temps passé à l’hôpital en cas de rechute ou de résistance ?')
const template6=()=>t('Record one comparison. Give the trial version, phase, groups, ages, instrument, time point, denominator, missing responses, effect and uncertainty. Cite the exact table or paragraph. If absent, say “not reported in this document”.','Documenter une comparaison. Préciser version, phase, groupes, âges, questionnaire, date de mesure, dénominateur, réponses manquantes, effet et incertitude. Citer le tableau ou paragraphe. Si absent, noter « non rapporté dans ce document ».')
function dossier6(){
 const blob=new Blob([['# Until Cured · rEECur',question6(),record6,asco6,template6(),t('Proposal only. No clinical advice or partner endorsement. The registry describes intended outcomes. The conference abstract is a partial report. Do not infer no effect from missing results.','Proposition sans avis médical ni partenariat engagé. Le registre décrit les critères prévus. Le résumé de congrès est partiel. Une absence de données ne montre pas une absence d’effet.'),t('Request to a sarcoma centre and patient representatives — assess relevance, nominate two independent readers, reconcile extractions and record a proceed, revise or stop decision with reasons.','Demande à un centre expert et aux associations de patients — juger la pertinence, désigner deux lecteurs indépendants, comparer les extractions et motiver la décision de poursuivre, réviser ou arrêter.'),'https://untilcured.org/review.html?paper=UC-09','## '+t('Background only · AI-assisted, unreviewed','Contexte uniquement · avec IA, à relire'),...notes6().map(([id,k,v])=>k+' — '+v+' '+pubmed6(id))].join('\n\n')],{type:'text/markdown'})
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='Until-Cured-rEECur-'+t('EN','FR')+'.md';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
function roadmap6(){
 return `<section class=story id=pilot><small>01 / ${t('Proposed research question','Question de recherche proposée')}</small><h2>${question6()}</h2><p>${t('The registry lists planned outcomes. The ASCO summary reports one comparison. Check what was actually measured and which results are still missing.','Le registre décrit les critères prévus. Le résumé de l’ASCO porte sur une comparaison. Vérifiez ce qui a été mesuré et quels résultats manquent encore.')}</p>
 <a href="${record6}" target=_blank rel=noopener>ISRCTN36453794 ↗</a>　<a href="${asco6}" target=_blank rel=noopener>ASCO · LBA2 ↗</a><p>${template6()}</p>
 <div class=flex><button class=btn onclick="pilot6()">${t('Start this check','Commencer cette vérification')}</button><button class=line onclick="dossier6()">${t('Research brief','Dossier de recherche')} ↓</button></div></section>
`
}
function pilot6(){popup('rEECur',`<p>${question6()}</p><p>${template6()}</p><a href="${record6}" target=_blank rel=noopener>ISRCTN ↗</a> · <a href="${asco6}" target=_blank rel=noopener>ASCO ↗</a>${editor(11)}`)}

let papers6=[],queue6=[],filtered6=[],page6=0,loaded6=false,failed6=false,last6='',pick6=''
try{pick6=localStorage.getItem('uc6-pick')||''}catch{}
const all6=()=>[...bench11(),...journalMissions11,...jobs.map((j,i)=>({key:j.key,i,title:j.task[3+Number(fr)],time:j.task[2],role:j.task[0],topic:steps()[j.task[1]],search:j.task.slice(3).join(' ')})),...prep6(),...papers6.map(p=>({key:'PMID-'+p.pmid,p,title:p.title,time:20,role:5,topic:[p.author,p.pubYear,p.journalTitle].join(' · '),search:[p.doi,p.pubType,p.author,p.pubYear,p.journalTitle].join(' ')}))]
const state6=x=>queue6.filter(q=>q.mission===x.key).sort((a,b)=>(b.version||0)-(a.version||0))[0]
const ready6=x=>!state6(x)||['changes','declined'].includes(state6(x).decision)
function remember6(key){pick6=key;try{localStorage.setItem('uc6-pick',key)}catch{}filter6(page6)}

function open6(key){
 const item=all6().find(x=>x.key===key)
 if(!item)return details11(key)
 remember6(key)
 mission11(item)
}
function details11(key){
 const x=all6().find(x=>x.key===key)
 if(!x){if(/^PMID-[1-9][0-9]{0,7}$/.test(key))window.open(pubmed6(key.slice(5)),'_blank','noopener,noreferrer');return}
 if(!ready6(x)){location.href=reviewLink(state6(x).paper);return}
 remember6(x.key)
 if(x.role===6)return prepOpen6(x)
 if(!x.p)return task(x.i)
 const p=x.p
 popup(t('Screen this paper','Examiner cet article'),`<small>PMID ${p.pmid} · ${p.pubYear}</small><h3>${esc(p.title)}</h3><p>${esc(p.author)} · ${esc(p.journalTitle)}</p><a target=_blank rel=noopener href="${pubmed6(p.pmid)}">PubMed ↗</a><p>${t('Read the source. Include, exclude or flag as uncertain and explain why. Is Ewing reported separately? Identify the trial or cohort and related papers.','Lisez la source. Inclure, exclure ou classer comme incertain en justifiant. Les résultats Ewing sont-ils isolés ? Identifiez l’essai ou la cohorte et les articles liés.')}</p><p>${template6()}</p><p class=muted>${t('Public sources only. Choose public review on the form if you want your work published after moderation.','Sources publiques uniquement. Pour publier après modération, choisissez la relecture publique sur le formulaire.')}</p><a class=btn target=_blank rel=noopener href="${intake}?lang=${loc6}&pmid=${p.pmid}#${encodeURIComponent(JSON.stringify({fr}))}">${t('Submit an appraisal','Déposer une analyse')} ↗</a>`)
}
async function library6(){
 try{
 const r=await fetch('evidence.json'),j=await r.json()
 if(!r.ok||!j.papers.every(p=>/^[1-9][0-9]{0,7}$/.test(p.pmid)))throw Error()
 papers6=j.papers
 }catch{failed6=true}
 filter6(page6)
}
async function sync6(){
 try{
 const res=await fetch(intake+'v6/list',{cache:'no-store'});if(!res.ok)throw Error()
 const a=(await res.json()).papers
 if(!Array.isArray(a))throw Error()
 queue6=a;loaded6=true
 for(const x of jobs)x.proof=queue6.some(q=>q.mission===x.key&&q.decision==='accepted')?reviewLink(queue6.find(q=>q.mission===x.key&&q.decision==='accepted').paper):''
 }catch{loaded6=false}
 await statusSync11();paint6();nav8()
 if(location.hash==='#journal')loadLog8()
}
function paint6(){
 $('g6').innerHTML=progress11()
 let item=queue6.find(q=>q.paper==='UC-09')
 $('badge6').textContent=loaded6&&item?(item.decision||item.counted+' '+t('formal reviews','avis formels')):t('View status','Voir le statut')
 if(!document.activeElement?.closest('#rows6,#pages6,#chosen6'))filter6(page6)
}


const original6=JSON.parse(JSON.stringify(jobs))
function translateJobs6(){
 for(const [i,x] of jobs.entries()){
 const raw=original6[i].task
 x.task[3]=t(raw[3],raw[4]);x.task[5]=t(raw[5],raw[6])
 }
}
function switch6(v){
 const old=[$('kind6').value,selected11,$('q6').value],p=page6
 loc6=v;fr=loc6==='fr'
 const u=new URL(location.href);u.searchParams.set('lang',loc6);history.replaceState(null,'',u.href)
 for(const x of jobs)if(x.proof)x.proof=x.proof.replace(/lang=\w+/, 'lang='+loc6)
 translateJobs6();render()
 $('kind6').value=old[0];selected11=old[1];$('q6').value=old[2];filter6(p)
}
function gateView6(){
 const a=fields6(),items=prep6()
 return `<p class=muted>${tr6('A task can be accepted without clearing a milestone. Each decision needs dated evidence from the responsible team.','Accepter une mission ne valide pas une étape. Chaque décision exige une preuve datée de l’équipe responsable.','Aceptar una tarea no supera la etapa. Se requiere evidencia fechada del equipo responsable.','Eine angenommene Aufgabe gibt keine Phase frei. Das zuständige Team muss datierte Nachweise liefern.','任务通过不代表阶段完成。每项决定均需负责团队提供注明日期的证据。','कार्य स्वीकृति से चरण पूरा नहीं होता। हर निर्णय के लिए जिम्मेदार टीम का दिनांकित साक्ष्य चाहिए।')}</p>`+
 tasks6[loc6].map((r,k)=>`<details id=stage${k+1} class=gate6 ${k?'':'open'}><summary><small>0${k+1}</small>${titles6()[k]} <span>${k?a[5]:t('Now','En cours')}</span></summary>
 <div class=gatebody><h3>${a[0]}</h3><div>${r[0]}</div>
 <h3>${a[1]}</h3><div>${r[1]}</div>
 <h3>${a[2]}</h3><div>${items.filter(x=>x.step===k).map(x=>`<button class=gateTask onclick="open6('${x.key}')"><small>${t('View task','Voir la mission')}</small><br>${x.title}</button>`).join('')}</div>
 <h3>${a[3]}</h3><div>${r[4]}</div><h3>${a[4]}</h3><div>${r[5]}</div></div>
 ${k===0?`<a href="#evidence">${t('Read the evidence','Lire la synthèse')}</a> · <a href="${reviewLink()}">${j8('read')}</a>`:k===1?' <a href="#pilot">rEECur ↑</a>':k===3?`<button class=sub onclick="dossier6()">${t('Download brief','Télécharger le dossier')} ↓</button>`:''}</details>`).join('')
}
function prepOpen6(x){
 const r=tasks6[loc6][x.step],a=fields6()
 popup(x.topic,`<p>${x.title}</p><small>${a[1]}</small><p>${r[1]}</p><small>${a[3]}</small><p>${r[4]}</p><p class=muted>${t('No names, patient information or private data.','Aucun nom, renseignement privé ou donnée de santé.')}</p><a class=btn target=_blank rel=noopener href="${intake}?lang=${loc6}&mission=${x.key}">${t('Continue to submission','Continuer vers l’envoi')} ↗</a>`)
}


function boot5(){
 translateJobs6();render();library6();sync6();initAccount11();countEvent('home')
 window.addEventListener('hashchange',()=>route7(true));route7(true)
 refreshLive()
 setInterval(()=>{if(!document.hidden){refreshLive();sync6();watch5()}},45000)
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){refreshLive();sync6();watch5()}})
}
boot5()

