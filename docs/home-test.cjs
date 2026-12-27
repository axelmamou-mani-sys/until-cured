const assert=require('node:assert/strict'),fs=require('fs')
const nodes={}, sent=[], calls=[],stored={}
const document={getElementById:id=>nodes[id]??={checked:false,value:'',setAttribute(){},showModal(){this.open=true},options:[1],scrollIntoView(){},close(){}},querySelectorAll:()=>[],documentElement:{},addEventListener(){}}
const localStorage={getItem:k=>stored[k],setItem:(k,v)=>stored[k]=v},sessionStorage=localStorage
const location=new URL('https://untilcured.org/'),window={scrollTo(){},open:u=>calls.push(u)},fetch=async u=>({ok:true,json:async()=>u==='evidence.json'?JSON.parse(read(u)):u.includes('v9/status')?{events:[]}:u.includes('v8/journal')?{history:[]}:{papers:[{paper:'UC-09',mission:'UC-09',decision:null}]}})
const read=p=>fs.readFileSync(p,'utf8')
eval(['locales','catalog','navigation','community','agents','account-config','account','missions','research'].map(x=>read(x+'.js')).join('\n').split('\nboot5()')[0]+ `
;(async()=>{
 render();reset6();assert(app.innerHTML.includes("how-it-works"));assert(!app.innerHTML.includes("undefined"));preview7()
 await library6();await sync6()
 for(loc6 of Object.keys(locales6)){fr=loc6==="fr";translateJobs6();
 render();reset6();assert(app.innerHTML.includes("how-it-works"));assert(!app.innerHTML.includes("undefined"));preview7()
 assert.equal(filtered6.length,230)
 assert.equal(ready6(jobs[8]),false)
 for(let i=0;i<1000;i++){
 const x=candidate6(filtered6,true,'UC-01')
 assert(status11(x)===1&&x.key!=='UC-01'&&x.key!=='UC-09')
 }
 reset6(7);assert.equal(filtered6.length,195);move6(15);assert($('rows6').innerHTML)
 $('q6').value="23091096";filter6();assert.equal(filtered6.length,1);draw6();open6(last6);assert(modal.innerHTML.includes('pubmed.ncbi.nlm.nih.gov/23091096'))
 reset6(3);assert(filtered6.length);draw6();details11(last6)
 reset6();setState11(2);assert.equal(filtered6.length,1);assert.equal(filtered6[0].key,'UC-09')
 setState11(3);assert.equal(filtered6.length,0)
 reset6();draw6(true);workspace();agent();pilot6();proofs()
 assert(!app.innerHTML.includes('Inviter 3 proches'))
 assert(!app.innerHTML.includes('5 min'))
 assert(app.innerHTML.includes('id=road'))
 }
 location.search='?lang=fr&secret=privatevalue'
 loc6='fr';fr=true
 queue6=[{mission:'UC-02',paper:'UC-02-v1',decision:'accepted',counted:2}]
 share8('UC-02-v1')
 assert(decodeURIComponent($('x8').href).includes('review.html?paper=UC-02-v1&lang=fr'))
 assert(!decodeURIComponent($('x8').href).includes('privatevalue'))
 assert(renderLog8({history:[],queue:[],entries:[]}).includes('Aucune contribution acceptée'))
 console.log('PASS challenge, privacy, accepted-only result links, empty journal')
 console.log('PASS home, 230 missions, 6 languages, filters, draw, review, agent, pilot')
})()`)
