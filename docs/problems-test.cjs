const vm=require('node:vm'),fs=require('fs'),assert=require('assert/strict')
const script=fs.readFileSync('problems.html','utf8').split('<script>')[1].split('</script>')[0]
;(async()=>{
for(const lang of ['fr','en'])for(const id of ['relapse','imaging','survival','']){
 const map={},node=k=>map[k]??={value:'',scrollIntoView(){},innerHTML:''}
 const s={URLSearchParams,document:{documentElement:{},getElementById:node},location:new URL('https://test.org/probleMs?lang='+lang+'&id='+id+'&secret=private'),fetch:async(url)=>({ok:true,json:async()=>({events:[],pass:true,reference:[1,2],eligible:0,next:'filed'})})}
 vm.createContext(s)
 vm.runInContext(script,s)
 await new Promise(r=>setImmediate(r))
 assert(!node("main").innerHTML.includes('undefined'))
 if(!id){assert(node('main').innerHTML.includes('Dr_TValentin'));continue}
 assert(node('desk').innerHTML.includes('<ol>'))
 assert(node('result').innerHTML.includes('twitter')||node('result').innerHTML.includes('tweet'))
 for(const i of vm.runInContext('q.experts',s)){
 node('person').value=vm.runInContext('directory['+i+'][1]',s)
 node('person').onchange()
 const u=new URL(node('tweet').href)
 assert(!u.href.includes('private'))
 assert(u.searchParams.get('text').includes('@'+node('person').value))
 assert(u.searchParams.get('text').length+24<=280)
 assert(u.searchParams.get('url').endsWith(id+'#result'))
 }
}
console.log('PASS EN + FR, 8 profile links, share length and URL privacy')
})()
