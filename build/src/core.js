'use strict';
/* WINGRA · cabin crew prep. One self-contained file: no network, no build step.
   Progress lives in localStorage, videos in IndexedDB. When the page is opened inside Claude,
   optional extras switch on by themselves (AI content and coaching, Claude voice, account sync). */

const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* the owner's own icons (uicons.css); phosphor glyphs stay for small controls */
const UIC={compare:1,camera:1,home:1,airline:1,learn:1,video:1,videos:1,result:1,setting:1,bell:1,readeng:1,book:1,read:1,grammar:1,numerical:1,rec:1,sound:1,listening:1,write:1,mock:1,exam:2,day:2,streak:2,main:2,airarabia:2,etihad:2,emirates:2,flydubai:2};
const ICMAP={'house':'home','airplane-tilt':'airline','graduation-cap':'learn','video-camera':'video','chart-line-up':'result','gear-six':'setting','bell-ringing':'bell',
  'book-open-text':'read','headphones':'listening','calculator':'numerical','text-aa':'grammar','notebook':'book','speaker-high':'sound','exam':'exam','film-strip':'videos','fire':'streak','arrows-left-right':'compare','camera':'camera'};
const pi=(n,c)=>`<i class="${UIC[n]===2?'pc pc-':'pi pi-'}${n}${c?' '+c:''}" aria-hidden="true"></i>`;
const ic=(n,c)=>{const b=String(n).replace(/-f$/,''),u=UIC[b]?b:ICMAP[b];if(u)return pi(u,c);return `<svg class="ic${c?' '+c:''}" aria-hidden="true"><use href="#i-${n}"/></svg>`};
const pad=n=>String(n).padStart(2,'0');
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null;
const mmss=s=>Math.floor(s/60)+':'+pad(Math.floor(s%60));
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const money=n=>Number(n).toLocaleString('en-US',{minimumFractionDigits:Number.isInteger(n)?0:2,maximumFractionDigits:2});

/* ---------- dates ---------- */
function dkey(d){d=d||new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
function dparse(k){const p=k.split('-').map(Number);return new Date(p[0],p[1]-1,p[2])}
function ddiff(a,b){return Math.round((dparse(b)-dparse(a))/864e5)}
function dfmt(k,o){return dparse(k).toLocaleDateString('en-GB',o||{day:'numeric',month:'short'})}

/* ---------- seeded random, so "today's" content stays the same all day ---------- */
function rng(seed){let a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function R(seed){
  const f=rng(typeof seed==='number'?seed:hash(String(seed)));
  const o={f,
    int:(a,b)=>a+Math.floor(f()*(b-a+1)),
    pick:a=>a[Math.floor(f()*a.length)],
    chance:p=>f()<p,
    shuffle:a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(f()*(i+1));const t=a[i];a[i]=a[j];a[j]=t}return a},
    sample:(a,n)=>o.shuffle(a).slice(0,n)};
  return o;
}
const fresh=()=>R(((Date.now()%2147483647)^Math.floor(Math.random()*2147483647))>>>0);
/* multiple choice builder: one correct answer + up to 3 different wrong ones, shuffled */
function mc(r,q,correct,wrongs,why,tag){
  const seen=new Set([String(correct).toLowerCase()]),w=[];
  r.shuffle(wrongs).forEach(x=>{const k=String(x).toLowerCase();if(!seen.has(k)&&w.length<3){seen.add(k);w.push(x)}});
  const opts=r.shuffle([correct].concat(w)).map(String);
  return {q,o:opts,a:opts.indexOf(String(correct)),why:why||'',tag:tag||''};
}

/* ---------- state ---------- */
const KEY='acc.v1';
function defState(){return {v:1,start:dkey(),name:'',updated:0,
  set:{remind:'19:00',theme:'auto',rate:.9,voice:'',hide:true,notify:false,aivoice:true,readalong:false},
  profile:{age:'',height:'',sex:'m',exp:'',reach:''},docs:{},
  att:[],gram:{cur:0,best:{}},num:{cur:0,best:{}},lis:{tags:{}},vid:[],wri:[],del:[],lastNotif:''}}
function loadState(){
  try{const raw=localStorage.getItem(KEY);if(raw){const s=JSON.parse(raw),d=defState();
    return Object.assign(d,s,{set:Object.assign(d.set,s.set||{}),profile:Object.assign(d.profile,s.profile||{}),
      gram:Object.assign(d.gram,s.gram||{}),num:Object.assign(d.num,s.num||{}),lis:Object.assign(d.lis,s.lis||{})})}}catch(e){}
  return defState();
}
let S=loadState();
function saveLocal(){try{localStorage.setItem(KEY,JSON.stringify(S));return true}catch(e){return false}}
function save(){S.updated=Date.now();saveLocal();Cloud.queue()}
function record(s,sc,to,m){const a={t:Date.now(),d:dkey(),s,sc,to};if(m)a.m=m;S.att.push(a);if(S.att.length>900)S.att.splice(0,S.att.length-900);save();return a}
function mergeState(r){
  if(!r||r.v!==1)return;
  const key=a=>a.t+'|'+a.s,seen=new Set(S.att.map(key));
  (r.att||[]).forEach(a=>{if(!seen.has(key(a)))S.att.push(a)});S.att.sort((a,b)=>a.t-b.t);
  const del=new Set([].concat(S.del||[],r.del||[]));S.del=Array.from(del);
  const ids=new Set(S.vid.map(v=>v.id));(r.vid||[]).forEach(v=>{if(!ids.has(v.id))S.vid.push(v)});
  S.vid=S.vid.filter(v=>!del.has(v.id)).sort((a,b)=>a.t-b.t);
  S.wri=S.wri||[];const wids=new Set(S.wri.map(v=>v.id));(r.wri||[]).forEach(v=>{if(!wids.has(v.id))S.wri.push(v)});S.wri=S.wri.filter(v=>!del.has(v.id)).sort((a,b)=>a.t-b.t);
  if(r.start&&r.start<S.start)S.start=r.start;
  if(r.gram&&r.gram.placed){S.gram.placed=Object.assign({},S.gram.placed||{},r.gram.placed)}
  if(r.place&&(!S.place||(r.place.t||0)>(S.place.t||0)))S.place=r.place;
  ['gram','num'].forEach(k=>{const a=S[k],b=r[k]||{};a.cur=Math.max(a.cur||0,b.cur||0);Object.keys(b.best||{}).forEach(i=>{a.best[i]=Math.max(a.best[i]||0,b.best[i]||0)})});
  if((r.updated||0)>(S.updated||0)){
    if(r.set)S.set=Object.assign(S.set,r.set);if(r.profile)S.profile=Object.assign(S.profile,r.profile);
    if(r.docs)S.docs=r.docs;if(r.apps)S.apps=r.apps;if(r.langEdit)S.langEdit=r.langEdit;if(r.cv)S.cv=r.cv;if(r.appsX)S.appsX=r.appsX;if(r.req)S.req=r.req;if(r.name)S.name=r.name;if(r.photo)S.photo=r.photo;if(r.lis)S.lis=r.lis;
  }
}

const SEC={reading:{n:'Reading',ic:'read'},grammar:{n:'Grammar',ic:'grammar'},vocab:{n:'Words and spelling',ic:'book'},writing:{n:'Writing',ic:'write'},
  listening:{n:'Listening',ic:'listening'},numbers:{n:'Numerical',ic:'numerical'},video:{n:'Video interview',ic:'video'},cabin:{n:'Cabin English',ic:'book'}};
const PASS=70,SKIP=90;
const dayNo=k=>Math.max(1,ddiff(S.start,k||dkey())+1);
const attOn=(d,s)=>S.att.filter(a=>a.d===d&&(!s||a.s===s));
const pctOf=list=>list.length?Math.round(avg(list.map(a=>a.sc/a.to*100))):null;
/* a streak day = every task of that day finished: reading, grammar, 3 voice notes, numerical, video and writing */
function dayComplete(k){const at=S.att.filter(a=>a.d===k),has=x=>at.some(a=>a.s===x);
  return has('reading')&&has('grammar')&&at.filter(a=>a.s==='listening').length>=3&&has('numbers')&&S.vid.some(v=>v.d===k)&&(S.wri||[]).some(v=>v.d===k)}
function streak(){let n=0;const d=new Date();
  if(!dayComplete(dkey(d)))d.setDate(d.getDate()-1);
  while(dayComplete(dkey(d))){n++;d.setDate(d.getDate()-1)}
  return n;
}
function verdict(p){return p==null?'No result yet':p>=85?'Strong':p>=PASS?'Good, keep going':p>=50?'Needs more practice':'Start with the lesson again'}
function tone(p){return p==null?'soft':p>=PASS?'good':p>=50?'warn':'bad'}

/* ---------- Claude extras (all optional; every one is null outside Claude) ---------- */
const hasClaude=()=>typeof window.claude==='object'&&window.claude&&typeof window.claude.use==='function';
/* ---------- AI: Claude inside claude.ai; in the app, Google Gemini with the owner's own free key (kept only on this device) ---------- */
const GKEY='acc.gkey',GMOD='acc.gmodel';
const GMODELS=['gemini-flash-latest','gemini-3.7-flash','gemini-3.6-flash','gemini-3.5-flash','gemini-2.5-flash'];
const lsGet=k=>{try{return localStorage.getItem(k)||''}catch(e){return ''}};
const lsSet=(k,v)=>{try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch(e){}};
function blobB64(b){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result).split(',')[1]||'');r.onerror=()=>rej(r.error);r.readAsDataURL(b)})}
function parseJSONLoose(t){t=String(t||'').trim();try{return JSON.parse(t)}catch(e){}
  const f=t.match(/```(?:json)?\s*([\s\S]*?)```/);if(f){try{return JSON.parse(f[1])}catch(e){}}
  const i=Math.min(...['{','['].map(c=>{const k=t.indexOf(c);return k<0?1e9:k})),j=Math.max(t.lastIndexOf('}'),t.lastIndexOf(']'));
  if(i<1e9&&j>i){try{return JSON.parse(t.slice(i,j+1))}catch(e){}}throw {code:'invalid_json'}}
const AI={fn:null,imgs:0,key:'',
  init(){
    this.key=lsGet(GKEY);this.mark();
    if(!hasClaude())return;
    window.claude.use('sample').then(async s=>{if(!s)return;this.fn=s;
      try{const l=await s.limits();this.imgs=(l&&l.images&&l.images.maxCount)||0}catch(e){}
      this.mark();}).catch(()=>{})},
  mark(){document.documentElement.classList.toggle('has-ai',this.on)},
  get on(){return !!this.fn||!!this.key},
  get gem(){return !this.fn&&!!this.key},
  get video(){return this.gem},
  setKey(k){this.key=(k||'').trim();lsSet(GKEY,this.key);this.mark()},
  /* one call for everything: prompt + optional images (Blob[]) + optional video (Blob) → parsed JSON */
  async json(prompt,opt){opt=opt||{};
    if(this.fn){const o={cache:false,modelTier:opt.modelTier||'default'};if(opt.images&&opt.images.length&&this.imgs)o.images=opt.images.slice(0,this.imgs);return this.fn.json(prompt,o)}
    if(!this.key)throw {code:'no_key'};
    const parts=[{text:prompt}];
    for(const b of (opt.images||[]))parts.push({inline_data:{mime_type:b.type||'image/jpeg',data:await blobB64(b)}});
    if(opt.video)parts.push({inline_data:{mime_type:(opt.video.type||'video/webm').split(';')[0],data:await blobB64(opt.video)}});
    const body={contents:[{role:'user',parts}],generationConfig:{responseMimeType:'application/json',temperature:opt.temp!=null?opt.temp:0.2}};
    const t=await this.gemini(body);return parseJSONLoose(t);
  },
  async gemini(body,models){
    const saved=lsGet(GMOD),list=models||[saved].concat(GMODELS).filter((m,i,a)=>m&&a.indexOf(m)===i);let last={code:'upstream_error'};
    for(const m of list){
      let r;const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),this.wait||90000);try{r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+m+':generateContent',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':this.key},body:JSON.stringify(body),signal:ac.signal})}
      catch(e){clearTimeout(tm);if(ac.signal.aborted){last={code:'timeout'};continue}throw {code:'offline'}}
      clearTimeout(tm);
      let j=null;try{j=await r.json()}catch(e){}
      const msg=(j&&j.error&&j.error.message)||'';
      if(r.ok){const c=j&&j.candidates&&j.candidates[0];
        if(!c||!c.content||!c.content.parts){if(j&&j.promptFeedback&&j.promptFeedback.blockReason)throw {code:'refused'};last={code:'empty_completion'};continue}
        if(!models)lsSet(GMOD,m);
        const p=c.content.parts;return body.generationConfig&&body.generationConfig.responseModalities?p:p.map(x=>x.text||'').join('')}
      if(r.status===400&&/api key|API_KEY/i.test(msg))throw {code:'bad_key'};
      if(r.status===403)throw {code:'bad_key',message:msg};
      if(r.status===413||/too large|exceeds/i.test(msg))throw {code:'too_big'};
      if(r.status===429)last={code:'rate_limited'};
      else if(r.status===404||r.status===400&&/model/i.test(msg))last={code:'no_model'};
      else last={code:'upstream_error'};
    }
    throw last;
  },
  async test(){this.wait=20000;try{const d=await this.json('Reply with only this JSON: {"ok":true}',{temp:0});return !!(d&&d.ok)}finally{this.wait=0}},
  off(){this.fn=null;this.mark()},
  msg(e){const c=e&&e.code;
    if(['not_granted','sampling_disabled','not_declared','capability_disabled','capability_removed'].indexOf(c)>=0){this.off();return 'AI is switched off for this page. The built-in practice still works.'}
    if(c==='timeout')return 'Google took too long to answer. Check your internet and try again.';
    if(c==='no_key')return 'Add your free AI key in Settings to use AI marking.';
    if(c==='bad_key')return 'Google did not accept your AI key. Check it in Settings, or make a new one.';
    if(c==='offline')return 'No internet connection. Connect and try again.';
    if(c==='too_big')return 'The file is too big for AI marking. Use a shorter video or a smaller photo.';
    if(c==='rate_limited')return 'You reached the free AI limit for now. Wait a few minutes and try again.';
    if(c==='no_model')return 'The AI model is not available for this key right now. Try again later.';
    if(c==='session_expired')return 'Sign in to Claude again to use AI.';
    if(c==='invalid_json')return 'The AI answer could not be read. Try again.';
    if(c==='refused')return 'AI could not help with that. Try again.';
    if(c==='cancelled')return '';
    return 'AI could not answer. Try again.'}
};
/* ---------- WINGRA account: Supabase sign-in + progress saved online (plain fetch, no library) ---------- */
const SB={url:'__SB_URL__',key:'__SB_KEY__',AK:'wingra.auth',
  get s(){try{return JSON.parse(localStorage.getItem(this.AK)||'null')}catch(e){return null}},
  set s(v){try{v?localStorage.setItem(this.AK,JSON.stringify(v)):localStorage.removeItem(this.AK)}catch(e){}},
  get uid(){const x=this.s;return x&&x.user&&x.user.id},
  get email(){const x=this.s;return x&&x.user&&x.user.email},
  keep(r){if(!r||!r.access_token)return false;this.s={access_token:r.access_token,refresh_token:r.refresh_token,expires_at:Date.now()+((r.expires_in||3600)-60)*1000,user:{id:r.user.id,email:r.user.email}};return true},
  async auth(path,body){const r=await fetch(this.url+'/auth/v1/'+path,{method:'POST',headers:{apikey:this.key,'Content-Type':'application/json'},body:JSON.stringify(body)});
    let j={};try{j=await r.json()}catch(e){}if(!r.ok)throw {status:r.status,msg:j.msg||j.error_description||j.message||'Sign-in failed'};return j},
  async signIn(email,password){return this.keep(await this.auth('token?grant_type=password',{email,password}))},
  async signUp(email,password){const j=await this.auth('signup',{email,password});if(j.access_token)return this.keep(j);return this.signIn(email,password)},
  async token(){const x=this.s;if(!x)return null;if(Date.now()<x.expires_at)return x.access_token;
    try{this.keep(await this.auth('token?grant_type=refresh_token',{refresh_token:x.refresh_token}));return this.s.access_token}
    catch(e){if(e&&(e.status===400||e.status===401))this.s=null;return null}},
  async req(path,opt){opt=opt||{};const t=await this.token();if(!t)throw {status:401};
    const h=Object.assign({apikey:this.key,Authorization:'Bearer '+t},opt.headers||{});
    const r=await fetch(this.url+path,Object.assign({},opt,{headers:h}));if(!r.ok)throw {status:r.status};return r},
  signOut(){const x=this.s;this.s=null;if(x)fetch(this.url+'/auth/v1/logout',{method:'POST',headers:{apikey:this.key,Authorization:'Bearer '+x.access_token}}).catch(()=>{})}
};
const Cloud={timer:null,writing:false,dirty:false,on:false,pulled:false,
  init(){if(!SB.uid)return;this.on=true;document.documentElement.classList.add('has-cloud');this.pull();
    window.addEventListener('online',()=>{this.pull()});
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)this.pull()})},
  async pull(){if(!this.on||!navigator.onLine)return;
    try{const r=await SB.req('/rest/v1/progress?select=data&user_id=eq.'+SB.uid);const rows=await r.json();
      if(rows&&rows[0]&&rows[0].data){mergeState(rows[0].data);saveLocal();softRender()}
      this.pulled=true;this.dirty=true;this.flush()}catch(e){if(e&&e.status===401)Account.lost()}},
  queue(){if(!this.on)return;this.dirty=true;clearTimeout(this.timer);this.timer=setTimeout(()=>this.flush(),2500)},
  async flush(){
    if(!this.on||!this.pulled||this.writing||!this.dirty||!navigator.onLine)return;this.writing=true;this.dirty=false;
    try{const c=JSON.parse(JSON.stringify(S));delete c.lastNotif;
      try{const T=tasks();c.today={d:dkey(),done:T.filter(t=>t.done).length,total:T.length}}catch(e){}
      await SB.req('/rest/v1/progress',{method:'POST',headers:{'Content-Type':'application/json',Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify({user_id:SB.uid,data:c,updated_at:new Date().toISOString()})});
      this.photos();
    }catch(e){this.dirty=true;if(e&&e.status===401)Account.lost()}
    this.writing=false;if(this.dirty)this.queue();
  },
  /* writing photos: uploaded once to the private "writing" folder; downloaded on another device when opened */
  async photos(){for(const v of (S.wri||[])){if(v.up||!v.pages)continue;let ok=true;
      for(let i=0;i<v.pages;i++){const b=await VDB.get(v.id+'_'+i);if(!b||typeof b!=='object'){ok=false;break}
        try{await SB.req('/storage/v1/object/writing/'+SB.uid+'/'+v.id+'_'+i+'.jpg',{method:'POST',headers:{'Content-Type':b.type||'image/jpeg','x-upsert':'true'},body:b})}catch(e){ok=false;break}}
      if(ok){v.up=true;saveLocal();this.dirty=true}}},
  async photo(id){if(!this.on)return null;try{const r=await SB.req('/storage/v1/object/authenticated/writing/'+SB.uid+'/'+id+'.jpg');const b=await r.blob();VDB.put(id,b);return b}catch(e){return null}},
  async drop(id,n){if(!this.on)return;const names=[];for(let i=0;i<n;i++)names.push(SB.uid+'/'+id+'_'+i+'.jpg');
    try{await SB.req('/storage/v1/object/writing',{method:'DELETE',headers:{'Content-Type':'application/json'},body:JSON.stringify({prefixes:names})})}catch(e){}}
};
/* ---------- phone notifications (Web Push via Supabase) ---------- */
const Push={pub:'BPPYkYcLTmh65eez6_iTotCRSuHwr5Zht_GlP0XCHT3qxjSw9j-hK5CrrZVI4XHYxqI8IGUkSAc3-ZnDxRoiepk',
  get ok(){return 'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window},
  get standalone(){return navigator.standalone===true||matchMedia('(display-mode: standalone)').matches},
  get on(){return !!S.set.push&&this.ok&&Notification.permission==='granted'},
  key(){const s=this.pub.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-this.pub.length%4)%4),r=atob(s),o=new Uint8Array(r.length);for(let i=0;i<r.length;i++)o[i]=r.charCodeAt(i);return o},
  async enable(){
    if(!this.ok)return 'This browser cannot show notifications.';
    if(/iP(hone|ad|od)/.test(navigator.userAgent)&&!this.standalone)return 'Open WINGRA from your Home Screen first, then turn this on.';
    if(!SB.uid)return 'Sign in first.';
    let p='denied';try{p=await Notification.requestPermission()}catch(e){}
    if(p!=='granted')return 'Notifications are blocked. Allow them for WINGRA in your phone settings.';
    try{const reg=await navigator.serviceWorker.ready;let sub=await reg.pushManager.getSubscription();
      if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:this.key()});
      const j=sub.toJSON();
      await SB.req('/rest/v1/push_subs?on_conflict=endpoint',{method:'POST',headers:{'Content-Type':'application/json',Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify({user_id:SB.uid,endpoint:j.endpoint,p256dh:j.keys.p256dh,auth:j.keys.auth,device:navigator.userAgent.slice(0,120)})});
      S.set.push=true;save();await this.prefs();return ''}
    catch(e){return 'Could not turn on notifications. Check your internet and try again.'}},
  async prefs(){if(!SB.uid)return;try{await SB.req('/rest/v1/push_prefs?on_conflict=user_id',{method:'POST',headers:{'Content-Type':'application/json',Prefer:'resolution=merge-duplicates,return=minimal'},
    body:JSON.stringify({user_id:SB.uid,remind:S.set.remind||'19:00',tz:Intl.DateTimeFormat().resolvedOptions().timeZone||'Asia/Dubai',active:!!S.set.push})})}catch(e){}},
  async test(){try{const r=await SB.req('/functions/v1/send-reminders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({test:true})});const j=await r.json();return j&&j.sent?'':'No notification was sent'+(j&&j.notes&&j.notes.length?' ('+j.notes.join(', ')+')':'')+'. Send a screenshot of this.'}catch(e){return 'Could not reach the reminder service.'}},
  async off(){S.set.push=false;save();await this.prefs();try{const reg=await navigator.serviceWorker.ready,sub=await reg.pushManager.getSubscription();
    if(sub){const ep=sub.endpoint;await sub.unsubscribe();SB.req('/rest/v1/push_subs?endpoint=eq.'+encodeURIComponent(ep),{method:'DELETE'}).catch(()=>{})}}catch(e){}}
};
/* ---------- sign-in screen ---------- */
const Account={mode:'in',
  need(){return !SB.uid},
  show(){let w=$('#acct');if(!w){w=document.createElement('div');w.id='acct';w.className='acct';document.body.appendChild(w)}
    const up=this.mode==='up';
    w.innerHTML=`<form class="acct__card stack" id="acct-form" autocomplete="on">
      <img class="acct__logo" src="${LOGO}" alt=""><div class="stack--s stack"><h1 class="display" style="font-size:2rem">WINGRA</h1><p class="muted">Earn your wings</p></div>
      <div class="field"><label for="a-email">Email</label><input class="input" id="a-email" type="email" autocomplete="email" required></div>
      <div class="field"><label for="a-pw">Password</label><input class="input" id="a-pw" type="password" autocomplete="${up?'new-password':'current-password'}" minlength="8" required>${up?'<span class="small muted">At least 8 characters.</span>':''}</div>
      <button class="btn btn--full" type="submit" id="a-go">${up?'Create my account':'Sign in'}</button>
      <p class="small muted" id="a-msg" role="status"></p>
      <button class="btn btn--soft btn--s" type="button" data-act="acct-switch">${up?'I already have an account':'First time? Create an account'}</button>
      <p class="small muted">Your progress is saved to your account so it is safe and also works on your laptop. Videos stay on this device.</p></form>`;
    $('#acct-form').onsubmit=e=>{e.preventDefault();this.go()};},
  async go(){const em=$('#a-email').value.trim(),pw=$('#a-pw').value,btn=$('#a-go'),msg=$('#a-msg');
    if(!navigator.onLine){msg.textContent='You are offline. Connect to the internet to sign in.';return}
    btn.disabled=true;btn.textContent=this.mode==='up'?'Creating…':'Signing in…';
    try{await(this.mode==='up'?SB.signUp(em,pw):SB.signIn(em,pw));const w=$('#acct');if(w)w.remove();Cloud.init();toast('Signed in as '+em)}
    catch(e){msg.textContent=(e&&e.status===400)?(this.mode==='up'?(e.msg||'Could not create the account.'):'Wrong email or password.'):(e&&e.status===422)?(e.msg||'Sign-ups are closed.'):'Could not reach the server. Try again.';
      btn.disabled=false;btn.textContent=this.mode==='up'?'Create my account':'Sign in'}},
  lost(){Cloud.on=false;document.documentElement.classList.remove('has-cloud');if(!SB.uid){this.mode='in';this.show()}}
};

/* ---------- running as the Android app (Capacitor)? ---------- */
const APPV=(v=>v.indexOf('__')===0?'web':v)('__ACC_VERSION__');
const NATIVE=!!(window.Capacitor&&typeof window.Capacitor.isNativePlatform==='function'&&window.Capacitor.isNativePlatform());
const PLUG={};
function plugin(n){if(!NATIVE)return null;if(PLUG[n]!==undefined)return PLUG[n];const C=window.Capacitor;let p=null;
  try{p=(C.Plugins&&C.Plugins[n])||(typeof C.registerPlugin==='function'?C.registerPlugin(n):null)}catch(e){p=null}PLUG[n]=p;return p}
if(NATIVE)document.documentElement.classList.add('is-app');
/* ---------- voice: phone voice in the app, Claude voice when offered, else the browser's own English voices ---------- */
const Voice={web:('speechSynthesis' in window)&&('SpeechSynthesisUtterance' in window),claude:null,list:[],n:0,token:0,keep:[],dead:false,nat:null,natV:[],
  init(){
    if(NATIVE){const t=plugin('TextToSpeech');if(t){this.nat=t;
      /* only voices already installed on the phone: network voices are the ones that stay silent */
      try{t.getSupportedVoices().then(r=>{const v=(r&&r.voices)||[];
        this.natV=v.map((x,i)=>({i,name:x.name||x.voiceURI||'',lang:(x.lang||'').replace('_','-'),local:x.localService!==false&&!/network/i.test((x.name||'')+(x.voiceURI||''))}))
          .filter(x=>/^en(-|$)/i.test(x.lang)&&x.local)
          .sort((a,b)=>(/^en-(US|GB)$/i.test(b.lang)?1:0)-(/^en-(US|GB)$/i.test(a.lang)?1:0));
        this.warm()}).catch(()=>this.warm())}catch(e){}return}}
    if(this.web){const load=()=>{try{this.list=window.speechSynthesis.getVoices().filter(v=>/^en([-_]|$)/i.test(v.lang||''))}catch(e){this.list=[]}};
      load();try{window.speechSynthesis.addEventListener('voiceschanged',load)}catch(e){}}
    if(hasClaude())window.claude.use('tts').then(t=>{if(t){this.claude=t;this.dead=false}}).catch(()=>{});
  },
  get can(){return !!this.nat||!!this.claude||(this.web&&!this.dead)},
  quiet:0,warmed:false,
  /* wakes the phone's speech engine once, so the first real play starts at once */
  warm(){if(this.warmed||!this.nat)return;this.warmed=true;try{this.nat.speak({text:' ',lang:'en-US',rate:1,volume:0}).catch(()=>{})}catch(e){}},
  ranked(){const sc=v=>(/natural|neural|premium|enhanced|siri/i.test(v.name)?4:0)+(/google|samantha|daniel|karen|serena|moira|tessa|microsoft|aria|libby|sonia/i.test(v.name)?2:0);
    return this.list.slice().sort((a,b)=>sc(b)-sc(a))},
  pair(){const l=this.ranked();if(!l.length)return [];
    const pref=S.set.voice&&l.find(v=>v.name===S.set.voice);
    if(pref)return [pref,l.find(v=>v!==pref)||pref];
    const top=l.slice(0,Math.min(l.length,8));const a=top[this.n%top.length];
    return [a,top[(this.n+Math.max(1,Math.floor(top.length/2)))%top.length]]},
  next(){this.n++},
  /* lines: [{t:'text', v:0|1}] → resolves true when everything was spoken */
  async speak(lines,opt){
    opt=opt||{};this.stop();const my=++this.token;const rate=clamp(opt.rate||S.set.rate||1,.7,1.3);
    if(this.nat){
      const vs=this.natV,pref=S.set.voice&&vs.find(v=>v.name===S.set.voice),pool=vs.slice(0,6),
        a=pref||(pool.length?pool[this.n%pool.length]:null),b=pool.find(v=>a&&v!==a&&v.lang!==a.lang)||pool.find(v=>v!==a)||a;
      const say=async o=>{try{await this.nat.speak(o)}catch(e){if(o.voice==null)throw e;delete o.voice;await this.nat.speak(o)}};
      try{for(let k=0;k<lines.length;k++){const l=lines[k];if(my!==this.token)return false;if(opt.onLine)opt.onLine(k);
          const v=l.v?b:a,o={text:l.t,lang:v?v.lang:'en-US',rate,pitch:l.v&&(!b||a===b)?.85:1,volume:1};if(v)o.voice=v.i;
          const t0=Date.now();await say(o);
          /* a long line that "finished" almost at once was not heard */
          if(my===this.token&&Date.now()-t0<Math.max(500,l.t.length*22))this.quiet++;else this.quiet=0}
        return my===this.token}
      catch(e){return false}
    }
    if(this.claude){
      try{const names=['buttery','airy','glassy','rounded'],b=this.n%4;
        if(opt.onLine){try{this.claude.onLine&&this.claude.onLine(({id})=>{if(id!=null)opt.onLine(+id)})}catch(e){}}
        await this.claude.speak(lines.map((l,k)=>({text:l.t,id:String(k),voice:names[(b+(l.v?2:0))%4]})),{rate,language:'en'});return my===this.token}
      catch(e){const c=e&&e.code;if(c==='not_granted'||c==='capability_disabled'||c==='capability_removed'||c==='not_declared'){this.claude=null}else return false}
    }
    if(!this.web||this.dead)return false;
    return new Promise(res=>{
      const ss=window.speechSynthesis,vs=this.pair(),parts=[];
      lines.forEach((l,li)=>{(l.t.match(/[^.!?]+[.!?]*/g)||[l.t]).forEach(s=>{s=s.trim();if(s)parts.push({s,v:l.v||0,li})})});
      let i=0,started=false,done=false;
      const fin=ok=>{if(done)return;done=true;clearTimeout(wd);res(ok)};
      const wd=setTimeout(()=>{if(!started){this.dead=true;try{ss.cancel()}catch(e){}fin(false)}},4000);
      const step=()=>{
        if(my!==this.token)return fin(false);
        if(i>=parts.length)return fin(true);
        const p=parts[i++],u=new SpeechSynthesisUtterance(p.s),v=vs.length?vs[p.v%vs.length]:null;if(opt.onLine&&(i===1||parts[i-2].li!==p.li))opt.onLine(p.li);
        if(v){u.voice=v;u.lang=(v.lang||'en-GB').replace('_','-')}else u.lang='en-GB';
        u.rate=rate;if(p.v&&(vs.length<2||vs[0]===vs[1]))u.pitch=.75;
        u.onstart=()=>{started=true};u.onend=step;
        u.onerror=()=>{if(my!==this.token)return fin(false);if(!started)return fin(false);step()};
        this.keep.push(u);try{ss.speak(u)}catch(e){fin(false)}
      };
      try{ss.cancel()}catch(e){}
      setTimeout(step,70);
    });
  },
  stop(){this.token++;this.keep=[];try{this.nat&&this.nat.stop()}catch(e){}try{this.claude&&this.claude.stop()}catch(e){}try{this.web&&window.speechSynthesis.cancel()}catch(e){}}
};

/* ---------- video store ---------- */
const VDB={db:null,
  open(){return new Promise(res=>{try{const rq=indexedDB.open('acc-video',1);
    rq.onupgradeneeded=()=>{try{rq.result.createObjectStore('v')}catch(e){}};
    rq.onsuccess=()=>{this.db=rq.result;res(true)};rq.onerror=()=>res(false);rq.onblocked=()=>res(false)}catch(e){res(false)}})},
  async tx(mode,fn){if(!this.db&&!(await this.open()))return null;
    return new Promise(res=>{try{const tx=this.db.transaction('v',mode),st=tx.objectStore('v'),rq=fn(st);
      tx.oncomplete=()=>res(rq&&rq.result!==undefined?rq.result:true);tx.onerror=tx.onabort=()=>res(null)}catch(e){res(null)}})},
  put(id,blob){return this.tx('readwrite',s=>s.put(blob,id))},
  get(id){return this.tx('readonly',s=>s.get(id))},
  del(id){return this.tx('readwrite',s=>s.delete(id))}
};

/* ---------- ui plumbing ---------- */
const U={route:'today',quiz:null,sheet:null,eng:{tab:'lesson'},air:{open:null},lis:{},num:{},vid:{mode:'today'},wri:{mode:'today',pages:[],typed:''},res:{}};
const VIEWS={},AFTER={},ACT={},INP={},LEAVE={};
const NAV=[['today','Today','home'],['airlines','Airlines','airline'],['english','English','readeng'],['listening','Listening','listening'],
  ['numbers','Numerical','numerical'],['video','Video','video'],['writing','Writing','write'],['results','Results','result'],['settings','Settings','setting']];
const LEARN=['english','listening','numbers'];
const HOST_THEME=document.documentElement.getAttribute('data-theme');
function applyTheme(){const t=S.set.theme,el=document.documentElement;
  if(t==='light'||t==='dark')el.setAttribute('data-theme',t);else if(HOST_THEME)el.setAttribute('data-theme',HOST_THEME);else el.removeAttribute('data-theme')}
function videoDue(){return !S.vid.some(v=>v.d===dkey())}
function renderChrome(){
  const st=streak();
  if(dayComplete(dkey())&&S.set.fullDay!==dkey()){S.set.fullDay=dkey();save();setTimeout(()=>toast('All of today’s tasks done. Streak: '+st+' day'+(st>1?'s':'')),600)}
  const nm=S.name||'there';
  $('#top').innerHTML=`<a class="hello" href="#today" data-act="go" data-r="today" aria-label="Go to Today"><span class="hello__av"><img src="${S.photo||AVATAR}" alt=""></span><span class="hello__hi">Hi, ${esc(nm)}</span></a>
    <span class="chip chip--glass num" aria-label="${st} day streak${dayComplete(dkey())?'':', finish all of today’s tasks to add today'}">${pi('streak',dayComplete(dkey())?'':'is-off')}${st}</span>`;
  const dot=videoDue()?'<i class="dot" aria-label="Video not recorded today"></i>':'';
  const bottom=[['today','Today','home'],['airlines','Airlines','airline'],['english','Learn','learn'],['video','Video','video'],['writing','Write','write'],['results','Results','result'],['settings','Settings','setting']];
  const LEARNR=['english','listening','numbers'];
  $('#nav-bottom').innerHTML=bottom.map(n=>{const on=U.route===n[0]||(n[0]==='english'&&LEARN.indexOf(U.route)>=0);
    return `<a href="#${n[0]}" data-act="go" data-r="${n[0]}" class="${on?'on':''}" aria-label="${n[1]}"${on?' aria-current="page"':''}><span class="nav__i">${pi(n[2])}</span><span class="nav__l">${n[1]}</span>${n[0]==='video'?dot:''}</a>`}).join('');
  $('#nav-side').innerHTML=`<a class="logo" href="#today" data-act="go" data-r="today"><img class="logo__mark" src="${LOGO}" alt="" style="border-radius:12px"><span><span class="logo__t">WINGRA</span><span class="logo__s">Cabin crew prep</span></span></a>`+
    NAV.map(n=>{const on=U.route===n[0];return `<a class="item${on?' on':''}" href="#${n[0]}" data-act="go" data-r="${n[0]}"${on?' aria-current="page"':''}><span class="nav__i">${pi(n[2])}</span>${n[1]}${n[0]==='video'?dot:''}</a>`}).join('')+
    `<span class="spacer"></span><div class="cluster" style="padding:0 6px"><span class="chip num">${pi('day')}Day ${dayNo()}</span><span class="chip num">${pi('streak',st?'':'is-off')}${st}</span></div>
`;
  LiqNav.place();
}
function render(){
  const v=$('#view');
  v.innerHTML=U.quiz?Quiz.view():VIEWS[U.route]();
  renderChrome();
  if(!U.quiz&&AFTER[U.route])AFTER[U.route]();
}
function softRender(){if(!U.quiz&&!U.sheet&&!(typeof Rec!=="undefined"&&Rec.busy))render();else renderChrome()}
/* ---------- page changes: remembered for the back button, animated like a native app ---------- */
const ORDER=['today','airlines','english','listening','numbers','video','writing','results','settings'];
const NavStack=[];
const reduceMotion=()=>window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function swap(update,dir){
  const v=$('#view');
  if(reduceMotion()){update();return}
  document.documentElement.dataset.dir=dir||'fwd';
  if(document.startViewTransition){try{
    /* the card you tapped grows into the next page's photo header */
    const from=U.vtFrom;if(from&&from.isConnected){document.querySelectorAll('.ph--page,.ph--hero,.ph--detail').forEach(x=>x.classList.add('vt-off'));from.classList.remove('vt-off');from.style.viewTransitionName='hero'}
    document.startViewTransition(()=>{update();enterAnim()});return}catch(e){}}
  update();enterAnim();
}
function enterAnim(){const v=$('#view');if(!v||reduceMotion())return;v.classList.remove('enter');void v.offsetWidth;v.classList.add('enter');countUp(v);clearTimeout(enterAnim.t);enterAnim.t=setTimeout(()=>v.classList.remove('enter'),1400)}
function countUp(root){if(reduceMotion())return;root.querySelectorAll('[data-count]').forEach(el=>{const to=+el.dataset.count;if(!(to>0))return;const t0=performance.now(),d=1100;
  const f=now=>{const k=Math.min(1,(now-t0)/d),e=1-Math.pow(1-k,3);el.textContent=Math.round(to*e);if(k<1)requestAnimationFrame(f)};el.textContent='0';requestAnimationFrame(f)})}
/* liquid menu: the chosen tab rises into a lime bubble and the bar curves under it, flowing to the next tab */
const LiqNav={x:null,place(anim){const n=$('#nav-bottom');if(!n||!n.offsetWidth)return;const a=n.querySelector('a.on');
  n.querySelectorAll('.nav__bg,.nav__blob').forEach(x=>x.remove());if(!a){n.classList.add('no-on');return}n.classList.remove('no-on');
  const x=a.offsetLeft+a.offsetWidth/2,icn=a.querySelector('.nav__i').innerHTML;
  n.insertAdjacentHTML('afterbegin',`<span class="nav__bg" aria-hidden="true"></span><span class="nav__blob" aria-hidden="true">${icn}</span>`);
  const prev=this.x;this.x=x;
  if(anim!==false&&prev!=null&&Math.abs(prev-x)>1&&!reduceMotion()){n.style.setProperty('--x',prev+'px');n.classList.remove('pop');void n.offsetWidth;n.classList.add('pop');
    requestAnimationFrame(()=>requestAnimationFrame(()=>n.style.setProperty('--x',x+'px')))}else n.style.setProperty('--x',x+'px')}};
window.addEventListener('resize',()=>LiqNav.place(false));
function go(r,keep,back){
  if(!VIEWS[r])r='today';
  const from=U.route,same=from===r&&!U.quiz;
  if(LEAVE[from]&&from!==r)LEAVE[from]();
  if(!back&&from!==r){NavStack.push(from);if(NavStack.length>30)NavStack.shift()}
  const dir=back||ORDER.indexOf(r)<ORDER.indexOf(from)?'back':'fwd';
  Voice.stop();Quiz.stop();
  const upd=()=>{U.quiz=null;U.route=r;if(!keep){try{if(location.hash!=='#'+r)history.replaceState(null,'','#'+r)}catch(e){}}render();$('#main').scrollTop=0};
  if(same)upd();else swap(upd,dir);
}
window.addEventListener('hashchange',()=>{const r=(location.hash||'').replace('#','');if(r&&r!==U.route&&VIEWS[r])go(r,true)});
/* Android back button: close what is open, then go to the previous page; on Today, put the app in the background instead of closing it */
const Back={
  handle(){
    if(typeof Welcome!=='undefined'&&Welcome.el){Welcome.close();return true}
    if(U.sheet){closeSheet();return true}
    if(U.quiz){if(U.quiz.done){ACT['q-done']();return true}if(U.quiz.exit){ACT['q-leave']();return true}ACT['q-exit']();return true}
    if(typeof Rec!=='undefined'&&Rec.busy){Rec.close();const o=$('#recopen');if(o)o.classList.remove('hide');return true}
    if(U.route==='airlines'&&U.air.open){swap(()=>{U.air.open=null;render();$('#main').scrollTop=0},'back');return true}
    if(U.route==='english'&&U.eng.tab==='cabin'&&U.eng.cab!=null){U.eng.cab=null;Voice.stop();render();return true}
    if(U.route==='airlines'&&U.air.cv&&!U.air.open){U.air.cv=false;render();return true}
    if(U.route==='numbers'&&U.num.open!=null){swap(()=>{U.num.open=null;render();$('#main').scrollTop=0},'back');return true}
    let prev=NavStack.pop();while(prev===U.route)prev=NavStack.pop();
    if(prev){go(prev,false,true);return true}
    if(U.route!=='today'){go('today',false,true);return true}
    return false;
  },
  init(){
    const app=plugin('App');
    if(app&&app.addListener){try{app.addListener('backButton',()=>{if(!this.handle()){try{app.minimizeApp()}catch(e){}}})}catch(e){}}
  }
};
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act]');if(!el)return;
  const fn=ACT[el.dataset.act];if(fn){e.preventDefault();U.vtFrom=el.closest('.nav,#top,#nav-side')?null:el.closest('.ph,.plan__row,.skill,.ac,.gpill');try{fn(el,e)}finally{U.vtFrom=null}}
});
['input','change'].forEach(ev=>document.addEventListener(ev,e=>{
  const el=e.target.closest&&e.target.closest('[data-'+ev+']');if(el&&INP[el.dataset[ev]])INP[el.dataset[ev]](el,e)}));
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches&&e.target.matches('[data-enter]')){e.preventDefault();const fn=ACT[e.target.dataset.enter];if(fn)fn(e.target,e)}
  /* laptop: Esc steps back like the phone's back gesture */
  if(e.key==='Escape'){if(document.getElementById('acct'))return;e.preventDefault();Back.handle();return}
  /* laptop: Enter presses the main button (answer check/next in tests, the main button in a pop-up or form) */
  if(e.key==='Enter'&&!e.defaultPrevented&&!e.isComposing){
    const t=e.target,tag=(t.tagName||'').toLowerCase();
    if(tag==='textarea'||tag==='button'||tag==='a'||tag==='select'||(t.matches&&t.matches('[role=switch],[data-enter],[contenteditable=true]')))return;
    if(document.getElementById('acct'))return;
    const vis=b=>b&&!b.disabled&&b.offsetParent!==null&&b.getClientRects().length>0;
    const sheetEl=U.sheet?$('#sheet'):null;
    const q=[...(sheetEl||document).querySelectorAll('[data-act="q-check"],[data-act="q-next"],[data-act="q-done"],[data-act="q-leave"]')].find(vis);
    let b=q;
    if(!b&&(tag==='input'||sheetEl)){const scope=(tag==='input'&&t.closest('.card,.field,form,.stack'))||sheetEl||$('#view');
      const pick=s=>[...s.querySelectorAll('button.btn')].find(x=>vis(x)&&!x.matches('.btn--soft,.btn--danger,.btn--ghost'));
      b=pick(scope)||(tag==='input'&&scope.parentElement?pick(scope.parentElement):null)||(sheetEl?pick(sheetEl):null)}
    if(b){e.preventDefault();b.click()}
  }});
ACT.go=el=>go(el.dataset.r);
/* in the Android app, links to other sites can't open a new window: send them to the phone's browser instead */
document.addEventListener('click',e=>{if(!NATIVE)return;const a=e.target.closest&&e.target.closest('a[href^="http"]');if(!a)return;
  let u;try{u=new URL(a.href)}catch(_){return}if(u.host===location.host)return;e.preventDefault();e.stopPropagation();
  const ap=plugin('AppLauncher');if(ap&&typeof ap.openUrl==='function'){ap.openUrl({url:a.href}).catch(()=>{location.href=a.href})}else location.href=a.href;},true);
let toastT=null;
function toast(m){if(!m)return;const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),3200)}
function sheet(html){U.sheet=true;$('#sheet').innerHTML=`<div class="scrim" data-act="sheet-bg"><div class="sheet" role="dialog" aria-modal="true">${html}</div></div>`}
function closeSheet(){U.sheet=null;$('#sheet').innerHTML=''}
ACT['sheet-bg']=(el,e)=>{if(e.target===el)closeSheet()};
ACT['sheet-close']=()=>closeSheet();
const sheetHead=t=>`<div class="between"><h2>${esc(t)}</h2><button class="iconbtn" data-act="sheet-close" aria-label="Close">${ic('x')}</button></div>`;
function ring(p,size,cls,label){size=size||84;const r=(size-10)/2,c=2*Math.PI*r,v=p==null?0:clamp(p,0,100);
  return `<span class="ring ${cls||''}" style="width:${size}px;height:${size}px"><svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><circle class="tr" cx="${size/2}" cy="${size/2}" r="${r}"/><circle class="fg" cx="${size/2}" cy="${size/2}" r="${r}" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${(c*(1-v/100)).toFixed(1)}"/></svg><b>${label!=null?label:p==null?'–':v+'<span style="font-size:.55em">%</span>'}</b></span>`}
function seg(items,cur,act){return `<div class="seg" role="tablist">${items.map(i=>`<button role="tab" aria-selected="${i[0]===cur}" class="${i[0]===cur?'on':''}" data-act="${act}" data-v="${i[0]}">${i[2]?ic(i[2]):''}${esc(i[1])}</button>`).join('')}</div>`}
/* photo header used at the top of every section */
const pageHero=(k,t,s)=>`<section class="ph ph--page im-${k}"><div class="ph__in"><h1 class="ph__t">${t}</h1><p class="ph__s">${s}</p></div></section>`;
const learnSeg=()=>`<div class="chips" role="tablist">${[['english','English','readeng'],['listening','Listening','listening'],['numbers','Numerical','numerical'],['video','Video','video'],['writing','Writing','write']].map(i=>`<button role="tab" aria-selected="${i[0]===U.route}" class="pill${i[0]===U.route?' on':''}" data-act="learn-tab" data-v="${i[0]}">${pi(i[2])}${i[1]}</button>`).join('')}</div>`;
/* the photos become CSS classes once, so pages don't carry big image strings */
(function(){if(typeof IMG!=='object')return;const st=document.createElement('style');st.textContent=Object.keys(IMG).map(k=>`.im-${k}{background-image:url(${IMG[k]})}`).join('\n');document.head.appendChild(st)})();
ACT['learn-tab']=el=>go(el.dataset.v);

/* ---------- quiz engine: every test in the app runs through this, so marking is the same everywhere ---------- */
function parseNum(s){s=String(s).replace(/,/g,'').replace(/[^\d.\-]+/g,' ').trim().split(/\s+/)[0];if(!s)return null;const v=parseFloat(s);return isNaN(v)?null:v}
function numOk(given,q){const g=parseNum(given);if(g==null)return false;const tol=q.tol!=null?q.tol:(Number.isInteger(q.a)?0:0.011);return Math.abs(g-q.a)<=tol+1e-9}
const norm=s=>String(s).toLowerCase().replace(/[^a-z0-9 ]/g,'').replace(/\s+/g,' ').trim();
function textOk(given,q){const g=norm(given);return [].concat(q.a).some(a=>norm(a)===g)}
const fmtQ=s=>esc(s).replace(/_{2,}/g,'<span class="blank"></span>');
const ansText=q=>q.kind==='num'?(money(q.a)+(q.unit?' '+q.unit:'')):q.kind==='text'?[].concat(q.a)[0]:q.o[q.a];
const Quiz={iv:null,
  start(cfg){U.quiz={cfg,i:0,items:[],t0:Date.now(),sel:null,given:'',checked:false,done:false,exit:false,left:cfg.secs||0};
    this.stop();if(cfg.secs)this.iv=setInterval(()=>this.tick(),500);render();$('#main').scrollTop=0;this.focus()},
  stop(){clearInterval(this.iv);this.iv=null},
  tick(){const z=U.quiz;if(!z||z.done)return this.stop();z.left=Math.max(0,z.cfg.secs-Math.floor((Date.now()-z.t0)/1000));
    const el=$('#qclock');if(el)el.textContent=mmss(z.left);if(z.left<=0)this.finish()},
  focus(){const i=$('#qin');if(i&&window.matchMedia('(pointer:fine)').matches)i.focus()},
  view(){
    const z=U.quiz,c=z.cfg;if(z.done)return this.resultView();
    const q=c.questions[z.i],n=c.questions.length,typed=q.kind==='num'||q.kind==='text';
    let body;
    if(typed){
      body=`<div class="stack"><input id="qin" class="input input--big" ${q.kind==='num'?'inputmode="decimal"':'autocapitalize="none" autocorrect="off" spellcheck="false"'} autocomplete="off" placeholder="${q.kind==='num'?'Your answer':'Type the word'}" value="${esc(z.given)}" ${z.checked?'disabled':''} data-enter="q-check" aria-label="Your answer">
        ${q.unit?`<p class="small muted center">Answer in ${esc(q.unit)}</p>`:''}
        ${z.checked?'':`<button class="btn btn--full" data-act="q-check">Check answer</button>`}</div>`;
    }else{
      body=`<div class="opts">${q.o.map((o,i)=>{let cl='';if(z.checked){cl=i===q.a?' is-right':i===z.sel?' is-wrong':' is-dim'}
        return `<button class="opt${cl}" data-act="q-pick" data-i="${i}" ${z.checked?'disabled':''}><span class="opt__k">${'ABCDEF'[i]}</span><span>${esc(o)}</span></button>`}).join('')}</div>`;
    }
    const last=z.items[z.items.length-1];
    const fb=z.checked&&c.feedback!=='end'?`<div class="fb ${last.ok?'fb--ok':'fb--no'}" role="status"><b>${ic(last.ok?'check-circle-f':'x-circle-f')}${last.ok?'Correct':'Not quite'}</b>
      ${last.ok?'':`<span>Correct answer: <strong>${esc(ansText(q))}</strong></span>`}${q.why?`<span>${esc(q.why)}</span>`:''}</div>`:'';
    return `<div class="wrap">
      <div class="qtop"><button class="iconbtn" data-act="q-exit" aria-label="Leave this test">${ic('x')}</button><div class="bar"><i style="width:${(z.i+(z.checked?1:0))/n*100}%"></i></div>
        <span class="chip chip--soft num">${z.i+1} / ${n}</span>${c.secs?`<span class="chip num">${ic('timer')}<span id="qclock">${mmss(z.left)}</span></span>`:''}</div>
      ${z.exit?`<div class="card stack"><h3>Leave this test?</h3><p class="muted small">Your answers so far will not be saved.</p><div class="cluster"><button class="btn btn--danger btn--s" data-act="q-leave">Leave</button><button class="btn btn--soft btn--s" data-act="q-stay">Keep going</button></div></div>`:''}
      <div class="qcard"><p class="small muted">${esc(c.title)}</p>
        ${q.pre?`<p class="qpre">${esc(q.pre)}</p>`:''}
        ${q.audio?`<button class="btn btn--soft btn--s" data-act="q-audio" style="width:max-content">${ic('speaker-high')}${q.audio.first?'Play the announcement':'Play it again'}</button>`:''}
        <h2 class="qtext">${fmtQ(q.q)}</h2>${body}${fb}
        ${z.checked&&c.feedback!=='end'?`<button class="btn btn--block btn--full" data-act="q-next" id="qnext">${z.i+1<n?'Next question':'See my result'}</button>`:''}
      </div></div>`;
  },
  answer(ok,given){const z=U.quiz,q=z.cfg.questions[z.i];z.items.push({q,ok,given});z.checked=true;
    if(z.cfg.feedback==='end')return this.next();
    render();const b=$('#qnext');if(b){b.scrollIntoView({block:'nearest',behavior:'smooth'})}},
  next(){const z=U.quiz;if(z.i+1>=z.cfg.questions.length)return this.finish();z.i++;z.sel=null;z.given='';z.checked=false;render();$('#main').scrollTop=0;this.focus()},
  finish(){
    const z=U.quiz,c=z.cfg;if(z.done)return;this.stop();
    const total=c.questions.length,score=z.items.filter(i=>i.ok).length;
    z.done=true;z.res={score,total,pct:Math.round(score/total*100),secs:Math.round((Date.now()-z.t0)/1000),items:z.items,
      unanswered:total-z.items.length};
    if(c.sec)record(c.sec,score,total,c.meta);
    z.extra=c.onDone?(c.onDone(z.res)||''):'';
    render();$('#main').scrollTop=0;
  },
  resultView(){
    const z=U.quiz,c=z.cfg,r=z.res,wrong=r.items.filter(i=>!i.ok);
    return `<div class="wrap">
      <div class="card card--${r.pct>=PASS?'lime':'block'} stack"><p class="small" style="opacity:.75">${esc(c.title)}</p>
        <div class="score">${ring(r.pct,96)}<div><div class="score__n">${r.score}<span style="font-size:.5em;opacity:.7"> / ${r.total}</span></div>
          <p style="margin-top:8px;font-weight:600">${esc(verdict(r.pct))}</p></div></div>
        <p class="small" style="opacity:.8">Time ${mmss(r.secs)}${r.unanswered?` · ${r.unanswered} not answered (counted as wrong)`:''} · Pass mark ${PASS}%</p></div>
      ${z.extra||''}
      <div class="cluster">${c.again?`<button class="btn" data-act="${c.again}">${ic('arrows-clockwise')}${esc(c.againLabel||'New test')}</button>`:''}<button class="btn btn--ghost" data-act="q-done">Done</button></div>
      ${wrong.length?`<div class="sect-h"><h2>Learn from ${wrong.length===1?'this one':'these '+wrong.length}</h2></div><ul class="review">${wrong.map(i=>`<li><strong>${fmtQ(i.q.q)}</strong>
        <span class="ans" style="color:var(--bad)">${ic('x-circle')}<span>You: ${esc(i.given===''||i.given==null?'no answer':i.given)}</span></span>
        <span class="ans" style="color:var(--good)">${ic('check-circle')}<span>Correct: ${esc(ansText(i.q))}</span></span>${i.q.why?`<span class="muted">${esc(i.q.why)}</span>`:''}</li>`).join('')}</ul>`
        :`<div class="note note--good">${ic('seal-check')}<span>Every answer correct. Try a harder test or move to the next lesson.</span></div>`}
    </div>`;
  }
};
ACT['q-pick']=el=>{const z=U.quiz;if(!z||z.checked)return;const q=z.cfg.questions[z.i];z.sel=+el.dataset.i;Quiz.answer(z.sel===q.a,q.o[z.sel])};
ACT['q-check']=()=>{const z=U.quiz;if(!z||z.checked)return;const q=z.cfg.questions[z.i],inp=$('#qin'),v=inp?inp.value.trim():'';
  if(!v){toast('Type your answer first');return}z.given=v;Quiz.answer(q.kind==='num'?numOk(v,q):textOk(v,q),v)};
ACT['q-next']=()=>Quiz.next();
ACT['q-exit']=()=>{U.quiz.exit=true;render()};
ACT['q-stay']=()=>{U.quiz.exit=false;render()};
ACT['q-leave']=()=>{Quiz.stop();Voice.stop();U.quiz=null;render()};
ACT['q-done']=()=>{const c=U.quiz.cfg;U.quiz=null;if(c.done)c.done();render();$('#main').scrollTop=0};
