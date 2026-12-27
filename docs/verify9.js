// AGPL-3.0-only. Aggregate reproducibility challenges, version 1.
// Source values and assumptions are specified in the problem brief.
function solve9(id){
 if(id==='imaging'){
  // P(poor histology | adequate shrinkage) and Wilson 95% score limits.
  return [[22,75,31,100],[32,100,17,60]].flatMap(([x,n,y,m])=>{
   const p=x/n,z=1.959963984540054,d=1+z*z/n
   const c=(p+z*z/(2*n))/d,w=z*Math.sqrt((p*(1-p)+z*z/(4*n))/n)/d
   return [p,c-w,c+w,x/(x+y),p-y/m]
  })
 }
 if(id==='survival'){
  const pairs=[[.64,.63],[.79,1],[.92,.84]]
  const errors=pairs.map(([e,o])=>Math.abs(Math.log(e/o))-Math.abs(Math.log(o)))
  const mean=v=>v.reduce((a,b)=>a+b)/v.length
  return [...errors,mean(errors),...errors.map((_,i)=>mean(errors.filter((v,j)=>i!==j)))]
 }
 if(id!=='relapse')return null
 // Exact integer weights over every outcome, denominator 100^36.
 const distribution=p=>{
  const arrays=[[1n]]
  for(let n=1;n<=36;n++){
   const prev=arrays[n-1]
   arrays.push(Array.from({length:n+1},(_,i)=>(prev[i]||0n)*(100n-p)+(prev[i-1]||0n)*p))
  }
  return arrays
 }
 const low=distribution(40n),high=distribution(67n),unit=100n**36n
 const tails=(arr,k)=>Array.from({length:37},(_,i)=>arr.slice(Math.max(0,k-i)).reduce((a,b)=>a+b,0n))
 let best=null
 for(let n=1;n<36;n++){
  const t0=tails(low[36-n],20),t1=tails(high[36-n],22)
  let a0=0n,a1=0n,go=0n
  for(let a=n;a>=1;a--){
   if(a===n)a0=low[n][n]*t0[n]
   a0+=low[n][a-1]*t0[a-1]
   if(a<n)a1+=high[n][a+1]*t1[a+1]
   go+=low[n][a]
   if(20n*a0>unit||5n*a1<4n*unit)continue
   const expected=BigInt(n)*unit+BigInt(36-n)*go*100n**BigInt(36-n)
   if(!best||expected<best.expected||(expected===best.expected&&n===best.n&&a<best.a))best={n,a,expected,a0,a1}
  }
 }
 return [best.n,best.a,...[best.expected,best.a0,best.a1].map(x=>Number(x)/Number(unit))]
}
function verify9(id,v){
 const target=solve9(id)
 if(!target||!Array.isArray(v)||v.length!==target.length)return false
 return v.every((x,i)=>Number.isFinite(x)&&(id==='relapse'&&i<2?x===target[i]:Math.abs(x-target[i])<=0.00000501))
}
