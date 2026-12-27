let accountUser11=null,client11=null
const signLabel11=()=>accountUser11?t('My account','Mon compte'):tr6('Sign in','Connexion','Entrar','Anmelden','登录','लॉग इन')
const icons11={
 github:'<svg width="23" height="23" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.65 7.65 0 0 1 8 3.86c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>',
 google:'<svg width="23" height="23" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.56c2.08-1.92 3.28-4.74 3.28-8.09Z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.76c-.99.66-2.25 1.05-3.72 1.05-2.86 0-5.29-1.93-6.16-4.53H2.15v2.84A11 11 0 0 0 12 23Z"/><path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.15a11 11 0 0 0 0 9.88Z"/><path fill="#EA4335" d="M12 5.37c1.62 0 3.06.56 4.2 1.64l3.15-3.15A10.58 10.58 0 0 0 12 1a11 11 0 0 0-9.85 6.06L5.84 9.9C6.71 7.3 9.14 5.37 12 5.37Z"/></svg>'}
async function accountClient11(){
 if(!client11){
  const {createClient}=await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm')
  client11=createClient(accountConfig.url,accountConfig.key,{auth:{flowType:'pkce',detectSessionInUrl:false,storage:sessionStorage,storageKey:'until-account',persistSession:true}})
 }
 return client11
}
async function accountToken11(){
 const {data,error}=await (await accountClient11()).auth.getSession()
 if(error||data.session?.user.id!==accountUser11?.id)return null
 return data.session?.access_token
}
async function initAccount11(){
 const params=new URLSearchParams(location.search),code=params.get('code')
 try{
  if(!code&&!params.get('error')&&!sessionStorage.getItem('until-account'))return
  const mission=sessionStorage.getItem('return-mission')
  if(code||params.get('error'))history.replaceState(null,'','/?lang='+loc6+'#start')
  if(params.get('error'))throw Error()
  const auth=(await accountClient11()).auth
  if(code&&(await auth.exchangeCodeForSession(code)).error)throw Error()
  const {data,error}=await auth.getUser()
  if(error||!data.user)throw Error()
  accountUser11=data.user
  $('login11').textContent=signLabel11()
  if(code){
   sessionStorage.removeItem('return-mission')
   if(mission&&all6().some(x=>x.key===mission))open6(mission)
   else profile()
  }
 }catch{if(code||params.get('error'))popup(signLabel11(),t('Could not complete sign-in. Please try again.','Connexion interrompue. Veuillez réessayer.'))}
}
async function login11(key=''){
 if(accountUser11){profile();return}
 popup(signLabel11(),`<div class=login11>${['github','google'].map(id=>`<button disabled id=auth-${id}>${icons11[id]}${t('Continue with','Continuer avec')} ${id==='github'?'GitHub':'Google'}</button>`).join('')}</div>
 <p role=status id=authNote11>${t('Checking providers…','Vérification des connexions…')}</p>
 <button class=sub onclick="modal.close()">${t('Continue as guest','Continuer sans compte')}</button>`)
 const note=$('authNote11')
 try{
  const res=await fetch(accountConfig.url+'/auth/v1/settings',{headers:{apikey:accountConfig.key},credentials:'omit',redirect:'error',signal:AbortSignal.timeout(8000)})
  if(!res.ok)throw Error()
  const {external}=await res.json()
  if(!note.isConnected)return
  let available=0
  for(const id of ['github','google']){
   const b=$('auth-'+id)
   if(external?.[id]!==true)continue
   b.disabled=false;available++
   b.onclick=async()=>{
    b.disabled=true
    try{
     sessionStorage.setItem('return-mission',key)
     const {error}=await (await accountClient11()).auth.signInWithOAuth({provider:id,options:{redirectTo:'https://untilcured.org/'}})
     if(error)throw error
    }catch{note.textContent=t('Sign-in interrupted. Try again.','Échec de connexion. Réessayez.');b.disabled=false}
   }
  }
  note.textContent=available?t('Sign in before starting to track your missions and points.','Connectez-vous avant de commencer pour suivre vos missions et vos points.'):t('GitHub and Google sign-in are not active yet. Guest work earns no account points.','GitHub et Google ne sont pas encore activés. Les missions sans compte ne rapportent pas de point.')
 }catch{note.textContent=t('Sign-in unavailable. Guest access is still open.','Connexion indisponible. Vous pouvez continuer sans compte.')}
}
async function logout11(){
 if(client11)await client11.auth.signOut({scope:'local'}).catch(()=>{})
 sessionStorage.removeItem('until-account');sessionStorage.removeItem('uc-runs-v5');accountUser11=null;runs=[];location.replace('/?lang='+loc6)
}
async function loadMine11(){
 const box=$('my11')
 if(!box)return
 if(!accountUser11){box.innerHTML=`<button class=line onclick="login11()">${signLabel11()}</button><p>${t('Guest runs stay in this tab.','Les missions lancées sans compte restent dans cet onglet.')}</p>`;return}
 box.innerHTML=`<button class=sub onclick="logout11()">${t('Sign out','Se déconnecter')}</button><div id=earned11></div>`
 const out=$('earned11')
 try{
  const data=await api5('mine',{})
  out.innerHTML=`<h3>${data.points} point${data.points===1?'':'s'}</h3>`+data.rows.map((r,i)=>{
   const item=all6().find(x=>x.key===r.mission)
   return `<details><summary>${esc(item?.title||plain8(r.mission))} · ${status5(r.status)}</summary><p>${esc(r.contribution)}</p><p>${esc(r.source)}</p><p>${esc(r.limitations)}</p>${r.paper?`<a href="${reviewLink(r.paper)}">${t('See review','Voir la relecture')}</a>`:r.offered?t('Awaiting moderation','En attente de modération'):`<label><input id=agree11-${i} type=checkbox> ${t('I reviewed the draft. I authorize public review under CC BY-SA 4.0. No personal data.','J’ai vérifié le brouillon. J’autorise sa relecture publique sous CC BY-SA 4.0. Aucune donnée personnelle.')}</label><button class=line id=offer11-${i}>${t('Request expert review','Demander une relecture')}</button>`}</details>`
  }).join('')
  data.rows.forEach((r,i)=>{const b=$('offer11-'+i);if(b)b.onclick=async()=>{
   if(!$('agree11-'+i).checked){$('agree11-'+i).focus();return}
   b.disabled=true
   try{await api5('offer',{ticket:r.ticket,consent:true});await loadMine11()}
   catch{b.disabled=false;b.textContent=t('Try again','Réessayer')}
  }})
 }catch{out.textContent=t('Account unavailable','Compte indisponible')}
}
