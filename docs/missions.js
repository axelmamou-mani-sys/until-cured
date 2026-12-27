// One public board, driven by review decisions, never by local clicks.
const labelBoard11=()=>tr6('Missions','Missions','Misiones','Aufgaben','任务','मिशन')
const progressLabel11=()=>tr6('Progress','Avancement','Progreso','Fortschritt','进展','प्रगति')
const randomLabel11=()=>tr6('Pick for me','Une mission au hasard','Al azar','Zufällig auswählen','随机分配','कोई मिशन चुनें')
const stateLabels11=()=>[
 tr6('All','Toutes','Todas','Alle','全部','सभी'),tr6('To do','À faire','Pendientes','Offen','待完成','बाकी'),
 tr6('For review','À relire','En revisión','In Prüfung','待审核','समीक्षा'),
 tr6('Validated','Validées','Validadas','Bestätigt','已通过','स्वीकृत')]
const phase11=()=>[tr6('All areas','Tous les domaines','Todas las áreas','Alle Gebiete','全部领域','सभी क्षेत्र'),
 tr6('Research','Recherche','Investigación','Forschung','研究','शोध'),
 tr6('Expert review','Relecture','Revisión','Begutachtung','评审','समीक्षा'),
 tr6('Transfer to research teams','Transmission aux équipes','Transferencia','Übergabe','研究转交','हस्तांतरण'),
 tr6('Clinical development','Développement clinique','Desarrollo clínico','Klinische Entwicklung','临床开发','नैदानिक विकास'),
 tr6('Approval & patient access','Autorisation et accès aux soins','Acceso','Zulassung und Zugang','批准与使用','अनुमति और पहुँच'),
 tr6('Project support','Vie du projet','Proyecto','Projekt','项目','परियोजना'),
 tr6('Articles','Articles','Artículos','Artikel','文献','लेख')]
const phaseOf11=x=>x.p?7:x.step!=null?[1,1,2,3,4,4,4,5,5][x.step]:x.i!=null?[6,1,6,1,6,6,2,1,2,4,3,5,6,3][x.i]:1
const bench11=()=>['imaging','survival','relapse'].map((key,i)=>({key,role:7,benchmark:true,topic:phase11()[1],
 title:[t('What can MRI miss?','Que peut manquer une IRM ?'),t('Do survival measures agree?','Les indicateurs de survie concordent-ils ?'),t('When should a trial stop?','Quand interrompre un essai ?')][i]}))
let journalMissions11=[],caseStatus11={},boardError11=false
const known11=x=>loaded6&&(!x.benchmark||caseStatus11[x.key])
function status11(x){
 if(!known11(x))return -1
 const item=state6(x)
 if(item?.decision==='accepted')return 3
 if(item&&!item.decision)return 2
 if(x.benchmark&&caseStatus11[x.key].events.length)return 2
 return 1
}
function progress11(){
 const rows=all6(),n=rows.filter(x=>status11(x)===3).length
 const known=loaded6&&papers6.length&&!boardError11&&rows.every(known11)
 const pct=known?Math.floor(n*100/rows.length):0
 return `<div class="row"><b>${known?n+' / '+rows.length+' '+t('missions validated','missions validées'):t('Checking public decisions','Vérification des décisions publiques')}</b><a href="#road">${progressLabel11()} →</a></div>
 <div class=track><div style="width:${pct}%"></div></div>
 <div class="row"><span>${known?pct+'% · ':''}${t('Mission progress only','Avancement des missions uniquement')}</span><a href="#journal">${j8('log')} ↗</a></div>`
}
function board6(){
 return `<section id=start class=board11><div class=row><h2>${labelBoard11()}</h2><button class=line onclick="draw6()">↝ ${randomLabel11()}</button></div>
 <div id=filters11 class=tabs11>${stateLabels11().map((v,i)=>`<button id="s11-${i}" aria-pressed="${i===0}" onclick="setState11(${i})">${v} <span id="n11-${i}"></span></button>`).join('')}</div>
 <div class=find11><input type=search id=q6 aria-label="${t('Search missions','Chercher une mission')}" placeholder="${t('Search by topic or article','Rechercher un sujet ou un article')}" oninput="filter6()">
 <select id=kind6 aria-label="${t('Area','Domaine')}" onchange="filter6()">${phase11().map((v,i)=>`<option value="${i}">${v}</option>`).join('')}</select></div>
 <div class=row><span id=total6 role=status></span><button class=sub onclick="reset6()">${t('Clear filters','Effacer les filtres')}</button></div>
 <div id=chosen6></div><div id=rows6></div><div class=row id=pages6></div>
 <button class=sub onclick="propose()">＋ ${t('Suggest a mission','Proposer une mission')}</button></section>`
}
let selected11=0
function setState11(i){selected11=i;filter6()}
function reset6(k=0){$('q6').value='';$('kind6').value=k;setState11(0)}
function showPapers6(){area11(7)}
function area11(k,state=0){
 if(modal.open)modal.close()
 location.hash='start';route7(true);reset6(k);setState11(state)
 $('start').scrollIntoView()
}
function filter6(page=0){
 const q=$('q6').value.trim().toLowerCase(),k=+$('kind6').value||0
 const rows=all6().filter(x=>(!k||phaseOf11(x)===k||k===1&&x.p||k===2&&status11(x)===2)&&[x.title,x.key,x.search,x.topic].join(' ').toLowerCase().includes(q))
 const labels=stateLabels11()
 for(let i=0;i<4;i++){
  $('s11-'+i).setAttribute('aria-pressed',String(selected11===i))
  $('n11-'+i).textContent=i?loaded6?rows.filter(x=>status11(x)===i).length:'—':rows.length
 }
 filtered6=rows.filter(x=>!selected11||status11(x)===selected11)
 const size=10,total=filtered6.length
 page6=Math.max(0,Math.min(page,Math.ceil(total/size)-1))
 $('total6').textContent=(total?1+size*page6+'–'+Math.min(total,size*(page6+1))+' / '+total:t('No matching missions','Aucune mission dans cette sélection'))+
 (failed6?t(' · Article index unavailable',' · Articles indisponibles'):!papers6.length?t(' · Loading articles…',' · Chargement des articles…'):'')+
 (!loaded6||boardError11?t(' · Some statuses unavailable',' · Certains statuts sont indisponibles'):'')
 $('rows6').innerHTML=filtered6.slice(page6*size,(page6+1)*size).map(x=>{
  const st=status11(x),topic=x.p?x.topic:phase11()[phaseOf11(x)],action=st===3?t('View result','Résultat'):st===2?t('Review','Relire'):t('Choose','Choisir')
  return `<div class=mission11><div><div class=meta11><span class="flag11 f${st}">${st===3?t('Validated','Validée'):labels[st]||t('Unchecked','À vérifier')}</span>${esc(topic)}</div>
  <h3>${esc(x.p?t('Review · ','Analyser · '):'')}${esc(x.title)}</h3></div><button class=line onclick="open6('${x.key}')">${action} →</button></div>`
 }).join('')||`<p>${!loaded6?t('Waiting for current decisions.','En attente des décisions publiques.'):selected11===3?t('No validated result here yet.','Aucun résultat validé ici pour le moment.'):t('Try a different filter.','Essayez un autre filtre.')}</p>`
 $('pages6').innerHTML=total<=size?'':`<button class=sub ${page6?'':'disabled'} onclick="move6(-1)">← ${t('Previous','Précédent')}</button><span>${page6+1} / ${Math.ceil(total/size)}</span><button class=sub ${size*(page6+1)<total?'':'disabled'} onclick="move6(1)">${t('Next','Suivant')} →</button>`
 $('g6').innerHTML=progress11()
 if($('roadCounts11'))$('roadCounts11').innerHTML=progress11()
}
function move6(d){filter6(page6+d);$('start').scrollIntoView()}
function candidate6(items,unused,prev){
 let pool=items.filter(x=>status11(x)===1&&![2,4,5].includes(x.i)&&!stats5?.active?.some(a=>a.mission===x.key))
 if(pool.length>1)pool=pool.filter(x=>x.key!==prev)
 const areas=[...new Set(pool.map(phaseOf11))],area=areas[Math.floor(Math.random()*areas.length)]
 pool=pool.filter(x=>phaseOf11(x)===area)
 return pool[Math.floor(Math.random()*pool.length)]
}
function draw6(home=false){
 const x=candidate6(home?all6():filtered6,false,last6||pick6)
 if(!x)return popup(labelBoard11(),`<p>${!loaded6?t('Check availability again.','Actualisez les disponibilités.'):t('No open mission in this selection.','Aucune mission disponible dans cette sélection.')}</p><button class=line onclick="area11(0,1)">${stateLabels11()[1]}</button>`)
 last6=x.key;open6(x.key)
}
function mission11(x){
 const paper=state6(x)
 if(paper&&[2,3].includes(status11(x))){location.href=reviewLink(paper.paper);return}
 const url='problems.html?lang='+loc6+'&id='+x.key
 const manual=[2,4,5].includes(x.i)
 const ask=x.benchmark?[t('Reconstruct the published MRI and histology counts.','Reconstituez les effectifs publiés en IRM et en histologie.'),t('Compare estimates and test their stability.','Comparez les estimations et vérifiez leur stabilité.'),t('Reproduce a hypothetical statistical calculation.','Reproduisez un calcul statistique hypothétique.')][bench11().findIndex(a=>a.key===x.key)]:x.p?t('Check whether this article reports separate Ewing results. Cite the source, numbers and limitations.','Vérifiez si cet article présente des résultats propres au sarcome d’Ewing. Citez la source, les chiffres et les limites.'):x.extra?x.extra.brief[+fr]:x.step!=null?tasks6[loc6][x.step][4]:data[x.i][5+Number(fr)]
 popup(esc(x.title),`<p>${esc(ask)}</p>${x.p?`<a href="${pubmed6(x.p.pmid)}" target="_blank" rel=noopener>PubMed ↗</a>`:''}
 ${x.benchmark?`<p><a href="${url}">${t('Sources, calculation and results','Sources, calcul et résultats')} →</a></p>`:''}
 ${manual?'':`<p>${t('Once the agent returns a draft, check it in My work and request expert review.','Quand votre agent a terminé, vérifiez son brouillon dans « Mon travail » et demandez une relecture.')}</p>${accountUser11?'':`<button class=sub onclick="login11('${x.key}')">${t('Sign in before starting to earn a point','Connectez-vous avant de commencer pour gagner un point')}</button>`}`}
 <div class=flex>${manual?'':`<button class=btn onclick="start11('${x.key}')">${t('Give to my AI agent','Confier à mon agent IA')} →</button>`}
 ${!x.benchmark&&!x.extra?`<button class=line onclick="details11('${x.key}')">${manual?t('Open','Ouvrir'):t('Details and submission','Détails et dépôt')}</button>`:''}</div>`)
}
function start11(key){
 const x=all6().find(z=>z.key===key)
 if(!x||!ready6(x))return open6(key)
 if(x.i!=null&&eligible.includes(x.i))return agent(x.i)
 agent(-1,{id:key,title:[x.title,x.title]})
}
async function statusSync11(){
 const get=async path=>{const r=await fetch(intake+path,{cache:'no-store',credentials:'omit'});if(!r.ok)throw Error();return r.json()}
 let failed=false
 await Promise.all(bench11().map(async x=>{
  try{const b=await get('v9/status?id='+x.key);if(!Array.isArray(b.events))throw Error();caseStatus11[x.key]=b}
  catch{delete caseStatus11[x.key];failed=true}
 }))
 try{const d=await get('v8/journal')
 journalMissions11=d.history.filter(a=>a.active&&a.verdict==='release'&&/^J-[a-f0-9]{16}$/.test(a.id)&&Array.isArray(a.title)&&Array.isArray(a.brief)).map(a=>({key:a.id,title:a.title[+fr],role:8,extra:a,topic:j8('log')}))
 }catch{failed=true}
 boardError11=failed
}

