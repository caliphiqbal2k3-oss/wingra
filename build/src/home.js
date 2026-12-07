/* ---------- Today, F. Results, settings, start-up ---------- */
function tasks(){
  const d=dkey(),a=s=>attOn(d,s),rd=a('reading'),gr=a('grammar'),li=a('listening'),nu=a('numbers'),vi=S.vid.filter(v=>v.d===d),wr=(S.wri||[]).filter(v=>v.d===d),e=engDay(dayNo());
  return [
   dayNo()%2===0?(()=>{const cb=a('cabin'),T=CABIN[Math.floor(dayNo()/2)%CABIN.length];return {t:'Cabin English: '+T.t,s:cb.length?`Cabin English test ${pctOf(cb)}%`:T.s+', then a test',ic:'read',short:'Cabin English',done:cb.length>0,act:'t-cabin',ci:CABIN.indexOf(T)}})():
   {t:'Read today’s paragraph',s:rd.length?`Reading test ${pctOf(rd)}%`:`“${e.passage.title}”, five new words, then a test`,ic:'read',short:'Reading',done:rd.length>0,act:'t-read'},
   {t:'Grammar: '+GRAMMAR[S.gram.cur].t,s:gr.length?`Grammar test ${pctOf(gr)}%`:`Lesson ${S.gram.cur+1} of ${GRAMMAR.length}, then a test`,ic:'grammar',short:'Grammar',done:gr.length>0,act:'t-gram'},
   {t:'Listen to 3 voice notes',s:li.length?`${Math.min(li.length,3)} of 3 done · ${pctOf(li)}%`:'15 to 30 seconds each, with questions',ic:'listening',short:'Listening',done:li.length>=3,act:'t-lis'},
   {t:'Numerical: '+NUM[S.num.cur].t,s:nu.length?`Today ${pctOf(nu)}%`:'Short lesson, then 8 questions',ic:'numerical',short:'Numerical',done:nu.length>0,act:'t-num'},
   {t:'Record today’s video answer',s:vi.length?'Recorded'+(vidPct(vi[vi.length-1])!=null?' · '+vidPct(vi[vi.length-1])+'%':''):VQ[todayQi()].q,ic:'video',short:'Video',done:vi.length>0,act:'t-vid'},
   {t:'Write today’s task by hand',s:wr.length?'Marked'+(wPct(wr[wr.length-1])!=null?' · '+wPct(wr[wr.length-1])+'%':''):WQ[todayWi()].q,ic:'write',short:'Writing',done:wr.length>0,act:'t-wri'}];
}
function pastReminder(){const p=(S.set.remind||'19:00').split(':').map(Number),n=new Date();return n.getHours()*60+n.getMinutes()>=p[0]*60+p[1]}
function secStats(s){
  const a=S.att.filter(x=>x.s===s);if(!a.length)return {n:0,cur:null};
  const p=a.map(x=>x.sc/x.to*100),last=p.slice(-5),prev=p.slice(-10,-5);
  return {n:a.length,cur:Math.round(avg(last)),best:Math.round(Math.max.apply(null,p)),all:Math.round(avg(p)),trend:prev.length>=3?Math.round(avg(last)-avg(prev)):null};
}
function overall(){
  const st={};Object.keys(SEC).forEach(k=>st[k]=secStats(k));
  const eng=['reading','grammar','vocab','cabin'].map(k=>st[k].cur).filter(x=>x!=null);
  const parts=[[eng.length?avg(eng):null,.25,'English'],[st.writing.cur,.15,'Writing'],[st.listening.cur,.2,'Listening'],[st.numbers.cur,.15,'Numerical'],[st.video.cur,.25,'Video interview']];
  const have=parts.filter(p=>p[0]!=null),w=have.reduce((s,p)=>s+p[1],0);
  return {st,parts,have:have.length,pct:have.length?Math.round(have.reduce((s,p)=>s+p[0]*p[1],0)/w):null};
}
function dayRows(){
  const days=Array.from(new Set(S.att.map(a=>a.d))).sort();
  return days.map(d=>{const r={d,day:dayNo(d)},vals=[];Object.keys(SEC).forEach(k=>{const p=pctOf(attOn(d,k));r[k]=p;if(p!=null)vals.push(p)});r.avg=Math.round(avg(vals));return r});
}
function lineChart(rows){
  const W=640,H=260,L=48,Rr=30,T=18,B=40,n=rows.length,x=i=>L+(n===1?(W-L-Rr)/2:i*(W-L-Rr)/(n-1)),y=v=>T+(100-v)*(H-T-B)/100;
  const pts=rows.map((r,i)=>[x(i),y(r.avg)]),path=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ');
  const step=Math.max(1,Math.ceil(n/7));
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Daily average score for each day of practice">
    ${[0,25,50,75,100].map(v=>`<line x1="${L}" x2="${W-Rr}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)" stroke-width="1"/><text x="${L-6}" y="${y(v)+4}" text-anchor="end">${v}</text>`).join('')}
    <line x1="${L}" x2="${W-Rr}" y1="${y(PASS)}" y2="${y(PASS)}" stroke="var(--ink-2)" stroke-width="1.5" stroke-dasharray="5 5"/><text x="${W-Rr}" y="${y(PASS)-8}" text-anchor="end">Pass mark ${PASS}%</text>
    ${n>1?`<path d="${path} L${pts[n-1][0].toFixed(1)} ${y(0)} L${pts[0][0].toFixed(1)} ${y(0)} Z" fill="var(--lime)" opacity=".28"/><path d="${path}" fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`:''}
    ${pts.map((p,i)=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${i===n-1?6:4}" fill="${i===n-1?'var(--lime)':'var(--surface)'}" stroke="var(--ink)" stroke-width="2"/>`).join('')}
    ${rows.map((r,i)=>i%step===0||i===n-1?`<text x="${x(i)}" y="${H-10}" text-anchor="${i===n-1&&n>1?'end':'middle'}">Day ${r.day}</text>`:'').join('')}
  </svg>`;
}
function focusList(){
  const out=[],o=overall();
  GRAMMAR.forEach((L,i)=>{const b=S.gram.best[L.id];if(b!=null&&b<PASS)out.push({t:'Grammar: '+L.t,s:`Best so far ${b}%. Read the lesson again and take a new test.`,act:'eng-lesson',i,ic:'text-aa'})});
  weakTags().slice(0,2).forEach(t=>{const s=S.lis.tags[t];out.push({t:'Listening: '+TAGS[t][0].toLowerCase(),s:`${s.w} wrong out of ${s.c+s.w}. New voice notes now focus on this.`,act:'go',r:'listening',ic:'headphones'})});
  const ns=S.num.stat||{};NUM.forEach((T,i)=>{const s=ns[T.id];if(s&&s.c+s.w>=4&&s.c/(s.c+s.w)<.7)out.push({t:'Numerical: '+T.t,s:`${s.c} right out of ${s.c+s.w}. Open the worked examples.`,act:'num-open',i,ic:'calculator'})});
  const lastV=S.vid.slice(-5);if(lastV.length){const low=RUB.map(r=>[r,avg(lastV.map(v=>v.ai&&v.ai[r[0]]!=null?v.ai[r[0]]:v.self[r[0]]).filter(x=>x!=null))]).filter(x=>x[1]!=null&&x[1]<3.5).sort((a,b)=>a[1]-b[1])[0];
    if(low)out.push({t:'Video: '+low[0][1].toLowerCase(),s:`Average ${low[1].toFixed(1)} out of 5 in your last ${lastV.length} video${lastV.length>1?'s':''}. ${low[0][2]}`,act:'go',r:'video',ic:'video-camera'})}
  [['writing','Writing','writing','write'],['listening','Listening','listening','headphones'],['numbers','Numerical','numbers','calculator'],['video','Video interview','video','video-camera']].forEach(x=>{if(!o.st[x[0]].n)out.push({t:x[1]+' not started',s:'Take the first test so it counts in your overall result.',act:'go',r:x[2],ic:x[3]})});
  if(!o.st.reading.n&&!o.st.grammar.n)out.push({t:'English not started',s:'Read today’s paragraph and take the test.',act:'go',r:'english',ic:'book-open-text'});
  return out.slice(0,6);
}
VIEWS.today=()=>{
  const day=dayNo(),T=tasks(),n=T.length,done=T.filter(t=>t.done).length,due=videoDue()&&!(Cloud.on&&!Cloud.pulled),o=overall(),st=streak();
  const next=T.find(t=>!t.done),pct=Math.round(done/n*100);
  const cats=[['english','English','readeng'],['listening','Listening','listening'],['numbers','Numerical','numerical'],['video','Video','video'],['writing','Writing','write'],['airlines','Airlines','airline']];
  return `<div class="wrap">
    <h1 class="display">${done===n?'All done<br>for today':'Ready to<br>fly today?'}</h1>
    <section class="ph ph--hero im-today">
      <div class="ph__top"><span class="glass num">${pi('day')}Day ${day}</span><span class="glass num">${done}/${n} done</span></div>
      <div class="ph__in center">
        <h2 class="ph__t">${next?esc(next.t):'Great work today'}</h2>
        <p class="ph__s">${next?esc(next.s):'Every task is finished. Come back tomorrow for new ones.'}</p>
        <div class="ph__stats"><span>${pi('streak',st?'':'is-off')}${st} day streak</span><span>${pi('result')}${o.pct==null?'–':o.pct+'%'} ready</span><span>${pi('exam')}${pct}% today</span></div>
        ${next?`<button class="glassbtn" data-act="${next.act}">Start ${esc(next.short||'')}</button>`:`<button class="glassbtn" data-act="go" data-r="results">See my results</button>`}
      </div>
    </section>
    ${NATIVE&&Notif.on&&!S.set.notify&&!S.set.askedN?`<div class="card stack--s stack"><div class="between"><h3>Get a daily reminder</h3>${pi('bell','big')}</div><p class="small muted">WINGRA will remind you at ${esc(S.set.remind)} on days you have not recorded your video yet.</p><div class="cluster"><button class="btn btn--s" data-act="notif-on">Turn on reminders</button><button class="btn btn--soft btn--s" data-act="notif-no">Not now</button></div></div>`:''}
    ${due?`<div class="banner">${pi('rec','big')}<div class="grow"><strong>${pastReminder()?'Your video is still waiting':'Today’s video question'}</strong>
      <p class="small" style="opacity:.82;margin-top:2px">${esc(VQ[todayQi()].q)}</p></div><button class="roundbtn" data-act="t-vid" aria-label="Record now">${ic('arrow-right')}</button></div>`:''}
    <div class="card card--lime between install-only"><div><h3>Install WINGRA as an app</h3><p class="small">Own icon, full screen, works offline.</p></div><button class="btn btn--s" data-act="pwa-install">${ic('device-mobile')}Install</button></div>
    <div class="card card--lime stack--s stack ios-only"><h3>Add WINGRA to your Home Screen</h3><p class="small">In Safari, tap the Share button, then “Add to Home Screen”. WINGRA then opens full screen like an app.</p></div>
    ${soonCard()}
    <div class="sect-h"><h2>Today’s plan</h2><span class="small muted">${dfmt(dkey(),{weekday:'long',day:'numeric',month:'long'})}</span></div>
    <div class="plan">${T.map(t=>`<button class="plan__row${t.done?' done':''}" data-act="${t.act}"><span class="plan__ic">${t.done?ic('check'):pi(t.ic)}</span>
      <span class="grow"><span class="row__t">${esc(t.t)}</span><span class="row__s" style="display:block">${esc(t.s)}</span></span><span class="roundbtn roundbtn--s">${ic('arrow-right')}</span></button>`).join('')}</div>
    <button class="ph ph--slim im-results" data-act="go" data-r="results">
      <span class="ph__in"><span class="ph__t" style="font-size:22px">Your progress</span>
      <span class="ph__stats"><span>${o.pct==null?'No score yet':o.pct+'% ready'}</span><span>${new Set(S.att.map(a=>a.d)).size} days practised</span></span></span>
      <span class="roundbtn roundbtn--glass">${ic('arrow-right')}</span></button>
  </div>`;
};
/* ---------- welcome screen: once a day, swipe up (or tap Go) to start ---------- */
const Welcome={el:null,url:null,
  show(){
    if(!document.body||this.el)return;
    const first=!S.set.welcome,day=dayNo(),reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const w=this.el=document.createElement('div');w.className='welcome';w.setAttribute('role','dialog');w.setAttribute('aria-label','Welcome');
    w.innerHTML=`<video class="welcome__v" muted playsinline loop ${reduce?'':'autoplay'} poster="${WELCOME_POSTER}"></video><div class="welcome__shade"></div>
      <div class="welcome__top"><span class="welcome__brand"><img class="welcome__logo" src="${LOGO}" alt="">WINGRA</span><span class="glass num">Day ${day}</span></div>
      <div class="welcome__in"><p class="welcome__k">${first?'Welcome aboard':'Welcome back'+(S.name?', '+esc(S.name):'')}</p>
        <h1 class="welcome__t">${first?'Your cabin crew journey starts here':'Ready for<br>Day '+day+'?'}</h1>
        <p class="welcome__s">English, listening, maths and interview practice for Emirates, Etihad, flydubai and Air Arabia.</p>
        <div class="go" id="go"><span class="go__chev">${ic('caret-down')}${ic('caret-down')}</span><button class="go__b" id="go-b" aria-label="Go: start today">Go</button></div>
        <p class="welcome__hint">Swipe up or tap Go</p></div>`;
    document.body.appendChild(w);
    try{const b64=WELCOME_VIDEO.split(',')[1],bin=atob(b64),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
      this.url=URL.createObjectURL(new Blob([u],{type:'video/mp4'}));const v=$('.welcome__v',w);v.src=this.url;if(!reduce)v.play().catch(()=>{})}catch(e){}
    const go=$('#go',w),btn=$('#go-b',w);let y0=null,dy=0;
    const move=e=>{if(y0==null)return;dy=Math.min(0,e.clientY-y0);btn.style.transform=`translateY(${Math.max(dy,-120)}px)`;w.style.setProperty('--lift',Math.min(1,-dy/160))};
    const up=()=>{if(y0==null)return;y0=null;if(dy<-70||Math.abs(dy)<6)this.close();else{btn.style.transform='';w.style.setProperty('--lift',0)}dy=0};
    btn.addEventListener('pointerdown',e=>{y0=e.clientY;dy=0;try{btn.setPointerCapture(e.pointerId)}catch(_){}});
    btn.addEventListener('pointermove',move);btn.addEventListener('pointerup',up);btn.addEventListener('pointercancel',up);
    btn.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();this.close()}});
    w.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});
  },
  close(){const w=this.el;if(!w)return;S.set.welcome=dkey();save();w.classList.add('welcome--out');enterAnim();
    setTimeout(()=>{const v=$('.welcome__v',w);if(v){try{v.pause()}catch(e){}}w.remove();if(this.url)URL.revokeObjectURL(this.url);this.el=null},520)}
};
ACT['t-read']=()=>{U.eng.tab='lesson';U.eng.passage=null;go('english')};
ACT['t-gram']=()=>{U.eng.tab='lesson';U.eng.lesson=null;go('english');const c=$('#lesson-card');if(c)c.scrollIntoView({block:'start'})};
ACT['t-lis']=()=>go('listening');
ACT['t-num']=()=>{go('numbers');U.num.open=S.num.cur;render();$('#main').scrollTop=0};
ACT['t-vid']=()=>{U.vid.mode='today';go('video')};
ACT['t-wri']=()=>{U.wri.mode='today';go('writing')};
/* ---- report: speedometer, glossy pills, frosted week curve, tinted skill tiles ---- */
function speedo(p){const cx=150,cy=140,r=100,v=p==null?0:clamp(p,0,100),A=x=>(150+2.4*x)*Math.PI/180,P=(x,R)=>[cx+R*Math.cos(A(x)),cy+R*Math.sin(A(x))];
  const s=P(0,r),e=P(100,r),arc=`M${s[0].toFixed(1)} ${s[1].toFixed(1)} A${r} ${r} 0 1 1 ${e[0].toFixed(1)} ${e[1].toFixed(1)}`,L=r*240*Math.PI/180;
  let t='';for(let x=0;x<=100;x+=5){const big=x%10===0,a=P(x,big?116:119),b=P(x,126);t+=`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="rgba(255,255,255,${x<=v?.85:.28})" stroke-width="${big?2.4:1.4}" stroke-linecap="round"/>`}
  for(let x=0;x<=100;x+=20){const q=P(x,72);t+=`<text x="${q[0].toFixed(1)}" y="${(q[1]+4).toFixed(1)}" text-anchor="middle" class="speedo__l">${x}</text>`}
  return `<svg class="speedo" viewBox="0 0 300 236" role="img" aria-label="Overall readiness ${p==null?'not started':v+' percent'}">
    <defs><linearGradient id="spg" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#7FD9A4"/><stop offset="1" stop-color="#C6F432"/></linearGradient>
    <filter id="spglow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6"/></filter></defs>
    ${t}<path d="${arc}" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="18" stroke-linecap="round"/>
    <path d="${arc}" fill="none" stroke="url(#spg)" stroke-width="18" stroke-linecap="round" filter="url(#spglow)" opacity=".55" stroke-dasharray="${L.toFixed(1)}" stroke-dashoffset="${(L*(1-v/100)).toFixed(1)}" class="speedo__v"/>
    <path d="${arc}" fill="none" stroke="url(#spg)" stroke-width="18" stroke-linecap="round" stroke-dasharray="${L.toFixed(1)}" stroke-dashoffset="${(L*(1-v/100)).toFixed(1)}" class="speedo__v"/>
    ${p==null?'':`<g class="speedo__n" style="--a:${(150+2.4*v).toFixed(1)}deg"><path d="M${cx} ${cy-5} L${cx+r-24} ${cy-1.2} L${cx+r-24} ${cy+1.2} L${cx} ${cy+5} Z" fill="#fff"/></g>`}
    <circle cx="${cx}" cy="${cy}" r="11" fill="#fff"/><circle cx="${cx}" cy="${cy}" r="4.5" fill="#0F2A1D"/>
    <text x="${cx}" y="${cy+68}" text-anchor="middle" class="speedo__num">${p==null?'–':`<tspan data-count="${v}">${v}</tspan><tspan class="speedo__pc">%</tspan>`}</text></svg>`}
function ring(p,id,c1,c2){const r=19,C=2*Math.PI*r,v=p==null?0:clamp(p,0,100);
  return `<svg class="gring" viewBox="0 0 50 50" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
    <circle cx="25" cy="25" r="${r}" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="6"/>
    <circle cx="25" cy="25" r="${r}" fill="none" stroke="url(#${id})" stroke-width="6" stroke-linecap="round" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C*(1-v/100)).toFixed(1)}" transform="rotate(-90 25 25)" class="gring__v"/></svg>`}
function smoothPath(p){if(p.length<2)return '';let d=`M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for(let i=0;i<p.length-1;i++){const p0=p[i-1]||p[i],p1=p[i],p2=p[i+1],p3=p[i+2]||p2;
    d+=` C${(p1[0]+(p2[0]-p0[0])/6).toFixed(1)} ${(p1[1]+(p2[1]-p0[1])/6).toFixed(1)} ${(p2[0]-(p3[0]-p1[0])/6).toFixed(1)} ${(p2[1]-(p3[1]-p1[1])/6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`}return d}
function spark(vals){if(vals.length<2)return '<span class="spark spark--empty"></span>';const W=120,H=34,n=vals.length,pts=vals.map((v,i)=>[i*(W-6)/(n-1)+3,H-4-(v/100)*(H-8)]),d=smoothPath(pts);
  return `<svg class="spark" viewBox="0 0 ${W} ${H}" aria-hidden="true"><path d="${d}" fill="none" stroke="#0F2A1D" stroke-width="2" stroke-linecap="round" pathLength="1" class="draw"/><circle cx="${pts[n-1][0].toFixed(1)}" cy="${pts[n-1][1].toFixed(1)}" r="3.5" fill="#fff" stroke="#0F2A1D" stroke-width="1.6"/></svg>`}
function repWeek(){const off=U.rep.wk,days=[];for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i-7*off);days.push(d)}
  const vals=days.map(d=>{const a=S.att.filter(x=>x.d===dkey(d));return a.length?Math.round(avg(Object.keys(SEC).map(k=>pctOf(a.filter(x=>x.s===k))).filter(v=>v!=null))):null});return {days,vals,off}}
function repChart(){
  const w=repWeek(),W=320,H=160,x=i=>22+i*(W-44)/6,y=v=>H-20-(v/100)*(H-44);
  let sel=U.rep.sel;if(sel==null){sel=6;if(w.vals[6]==null){for(let i=6;i>=0;i--)if(w.vals[i]!=null){sel=i;break}}}
  const pts=w.vals.map((v,i)=>v==null?null:[x(i),y(v)]).filter(Boolean),d=smoothPath(pts),sv=w.vals[sel],act=w.vals.filter(v=>v!=null);
  const f=d0=>d0.toLocaleDateString('en-GB',{day:'numeric',month:'short'});
  return `<div class="frost" id="repchart"><div class="frost__card">
    <div class="between"><div><h2 class="frost__t">Score per day</h2><p class="frost__s">${act.length?`Week average ${Math.round(avg(act))}% · ${act.length} of 7 days practised`:'No practice this week'}</p></div>
      <button class="frost__btn" data-act="rep-full" aria-label="Show every day">${ic('arrow-right','tilt')}</button></div>
    <svg class="wchart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Score for each day this week">
      <defs><linearGradient id="wcf" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--lime)" stop-opacity=".45"/><stop offset="1" stop-color="var(--lime)" stop-opacity="0"/></linearGradient>
      <radialGradient id="wcg"><stop offset="0" stop-color="#C6F432"/><stop offset=".45" stop-color="#C6F432" stop-opacity=".55"/><stop offset="1" stop-color="#C6F432" stop-opacity="0"/></radialGradient></defs>
      ${[25,50,75,100].map(v=>`<text x="${W-4}" y="${y(v)+3}" text-anchor="end" class="wchart__ax">${v}</text>`).join('')}
      <line x1="16" x2="${W-26}" y1="${y(PASS)}" y2="${y(PASS)}" class="wchart__pass"/>
      <line x1="${x(sel)}" x2="${x(sel)}" y1="14" y2="${H-14}" class="wchart__sel"/>
      ${pts.length>1?`<path d="${d} L${pts[pts.length-1][0].toFixed(1)} ${H-14} L${pts[0][0].toFixed(1)} ${H-14} Z" fill="url(#wcf)" class="wchart__area"/><path d="${d}" class="wchart__line draw" pathLength="1"/>`:''}
      ${pts.length===1?`<circle cx="${pts[0][0]}" cy="${pts[0][1]}" r="4" fill="var(--ink)"/>`:''}
      ${sv!=null?`<circle cx="${x(sel)}" cy="${y(sv)}" r="18" fill="url(#wcg)" class="wchart__glow"/><circle cx="${x(sel)}" cy="${y(sv)}" r="6" fill="#fff" stroke="#0F2A1D" stroke-width="2.5"/>
        <g class="wchart__tip" transform="translate(${clamp(x(sel),30,W-56)} ${Math.max(16,y(sv)-24)})"><rect x="-24" y="-13" width="48" height="22" rx="11"/><text y="2.5" text-anchor="middle">${sv}%</text></g>`
        :`<text x="${clamp(x(sel),40,W-60)}" y="${H/2}" text-anchor="middle" class="wchart__none">No practice</text>`}
    </svg>
    <div class="wdays">${w.days.map((d0,i)=>`<button class="wday${i===sel?' on':''}${w.vals[i]==null?' off':''}" data-act="rep-day" data-i="${i}" aria-label="${d0.toLocaleDateString('en-GB',{weekday:'long'})}${w.vals[i]==null?', no practice':', '+w.vals[i]+'%'}"${i===sel?' aria-pressed="true"':''}>${d0.toLocaleDateString('en-GB',{weekday:'short'}).slice(0,1)}</button>`).join('')}</div>
    <div class="wrange"><button data-act="rep-wk" data-d="1" aria-label="Previous week">${ic('caret-left')}</button><span class="num">${w.off===0?'This week · ':''}${f(w.days[0])} – ${f(w.days[6])}</span><button data-act="rep-wk" data-d="-1" aria-label="Next week"${w.off===0?' disabled':''}>${ic('caret-right')}</button></div>
  </div></div>`;
}
ACT['rep-day']=el=>{U.rep.sel=+el.dataset.i;const c=$('#repchart');if(c){c.outerHTML=repChart();const n=$('#repchart');n&&n.classList.add('pick')}};
ACT['rep-wk']=el=>{const n=U.rep.wk+ +el.dataset.d;if(n<0)return;U.rep.wk=n;U.rep.sel=null;const c=$('#repchart');if(c){c.outerHTML=repChart();const m=$('#repchart');m&&m.classList.add(+el.dataset.d>0?'slide-r':'slide-l')}};
ACT['rep-full']=()=>{const d=$('#rep-days');if(d){d.open=true;d.scrollIntoView({behavior:'smooth',block:'start'})}};
const TINT={english:['#E4F9A8','#C6F432'],writing:['#FFE3CC','#FFB98F'],listening:['#DDEEFF','#A8CDF6'],numbers:['#FFF3C4','#F6D66E'],video:['#ECE4FF','#C5B3F6']};
VIEWS.results=()=>{
  U.rep=U.rep||{wk:0,sel:null};
  const o=overall(),rows=dayRows(),days=rows.length,foc=focusList(),hist=S.att.slice(-10).reverse(),st=streak(),T=tasks(),tDone=T.filter(t=>t.done).length;
  const tests=S.att.filter(a=>a.s!=='video'&&a.s!=='writing'),passed=tests.filter(a=>a.sc/a.to*100>=PASS).length,passP=tests.length?Math.round(passed/tests.length*100):null;
  const skills=[['english','English',['reading','grammar','vocab'],'readeng'],['writing','Writing',['writing'],'write'],['listening','Listening',['listening'],'listening'],['numbers','Numerical',['numbers'],'numerical'],['video','Video interview',['video'],'video']];
  const sk=skills.map(x=>{const a=S.att.filter(t=>x[2].indexOf(t.s)>=0),p=a.map(t=>Math.round(t.sc/t.to*100)),cur=p.length?Math.round(avg(p.slice(-5))):null,prev=p.slice(-10,-5);
    return {k:x[0],n:x[1],ic:x[3],cur,best:p.length?Math.max.apply(null,p):null,cnt:p.length,trend:prev.length>=2&&cur!=null?Math.round(cur-avg(prev)):null,spark:p.slice(-8)}});
  const ranked=sk.filter(x=>x.cur!=null).sort((a,b)=>b.cur-a.cur),best=ranked[0],low=ranked[ranked.length-1];
  const next=T.find(t=>!t.done);
  return `<div class="wrap">
    <div class="stack--s stack"><h1 class="display">Your report</h1><p class="muted">${days?`Day ${dayNo()} · ${days} day${days>1?'s':''} of practice`:'Your scores will appear here after your first test.'}</p></div>
    <section class="rep-hero">
      <div class="rep-hero__top"><span class="rep-hero__l">${pi('main')}Interview readiness</span><span class="glass num">Pass ${PASS}%</span></div>
      ${speedo(o.pct)}
      <p class="rep-hero__v">${esc(verdict(o.pct))}</p>
      <div class="rep-hero__s"><span class="glass num">${pi('streak',st?'':'is-off')}${st} day streak</span><span class="glass num">${pi('day')}${days} days</span><span class="glass num">${pi('video')}${S.vid.length} videos</span></div>
      ${best&&low&&best!==low?`<div class="rep-hero__x"><span><small>Strongest</small><b>${esc(best.n)}</b></span><span><small>Needs work</small><b>${esc(low.n)}</b></span></div>`:''}
    </section>
    <div class="gpills">
      <div class="gpill">${ring(Math.round(tDone/T.length*100),'gr1','#7FD9A4','#C6F432')}<span><b class="num"><span data-count="${tDone}">${tDone}</span>/${T.length}</b><small>Today’s plan</small></span></div>
      <div class="gpill">${ring(passP,'gr2','#8EC5FF','#C5B3F6')}<span><b class="num">${passP==null?'–':`<span data-count="${passP}">${passP}</span>%`}</b><small>Tests passed</small></span></div>
    </div>
    ${repChart()}
    <div class="sect-h"><h2>Skills</h2><span class="small muted">Average of your last 5</span></div>
    <div class="skills">${sk.map(x=>`<button class="skill" style="--t1:${TINT[x.k][0]};--t2:${TINT[x.k][1]}" data-act="go" data-r="${x.k}">
      <span class="between"><span class="skill__ic">${pi(x.ic)}</span>${x.trend!=null?`<span class="trend num">${x.trend>=0?'↑':'↓'} ${Math.abs(x.trend)}%</span>`:''}</span>
      <span class="skill__n">${esc(x.n)}</span><span class="skill__p num">${x.cur==null?'–':`<span data-count="${x.cur}">${x.cur}</span><small>%</small>`}</span>${spark(x.spark)}
      <span class="skill__m num">${x.cnt?`Best ${x.best}% · ${x.cnt} done`:'Not started'}</span></button>`).join('')}
      <button class="skill skill--next" ${next?`data-act="${next.act}"`:'data-act="go" data-r="today"'}><span class="skill__n">${next?'Up next':'All done today'}</span><span class="skill__big">${esc(next?next.short:'See you tomorrow')}</span><span class="roundbtn">${ic(next?'arrow-right':'check')}</span></button></div>
    <div class="prog">
      <div class="between"><span class="prog__t">${pi('main')}Score balance</span><span class="small num" style="opacity:.7">${o.have} of 5 skills</span></div>
      <div class="prog__big num">${o.pct==null?'–':`<span data-count="${o.pct}">${o.pct}</span>%`}</div>
      <div class="prog__bar"><i style="width:${o.pct||0}%"></i><span class="prog__goal num">Goal ${PASS}%</span></div>
      <div class="prog__rows">${o.parts.map(p=>`<div class="prog__r"><span>${esc(p[2])} <small class="num">${Math.round(p[1]*100)}%</small></span><span class="prog__mini"><i style="width:${p[0]==null?0:Math.round(p[0])}%"></i></span><b class="num">${p[0]==null?'–':Math.round(p[0])+'%'}</b></div>`).join('')}</div>
    </div>
    ${foc.length?`<div class="sect-h"><h2>Work on these next</h2></div><div class="plan">${foc.map(f=>`<button class="plan__row" data-act="${f.act}"${f.r?` data-r="${f.r}"`:''}${f.i!=null?` data-i="${f.i}"`:''} data-from="results"><span class="plan__ic">${ic(f.ic)}</span>
      <span class="grow"><span class="row__t">${esc(f.t)}</span><span class="row__s" style="display:block">${esc(f.s)}</span></span><span class="roundbtn roundbtn--s">${ic('arrow-right')}</span></button>`).join('')}</div>`:''}
    ${days?`<details class="card acc-card" id="rep-days"><summary><span class="h3">Day by day</span>${ic('caret-right','caret')}</summary><div class="stack" style="margin-top:12px">${lineChart(rows.slice(-30))}
      <div class="tblwrap" style="box-shadow:none"><table class="tbl"><thead><tr><th>Day</th><th>Date</th>${Object.keys(SEC).map(k=>`<th>${SEC[k].n.split(' ')[0]}</th>`).join('')}<th>Average</th></tr></thead>
      <tbody>${rows.slice().reverse().slice(0,60).map(r=>`<tr><th>Day ${r.day}</th><td>${dfmt(r.d)}</td>${Object.keys(SEC).map(k=>`<td>${r[k]==null?'–':r[k]+'%'}</td>`).join('')}<td><strong>${r.avg}%</strong></td></tr>`).join('')}</tbody></table></div></div></details>`:''}
    ${hist.length?`<div class="sect-h"><h2>Latest results</h2></div><div class="card card--pad0 list">${hist.map(a=>{const p=Math.round(a.sc/a.to*100);return `<div class="row" style="min-height:56px"><span class="row__ic" style="width:38px;height:38px">${ic(SEC[a.s].ic)}</span>
      <span class="grow"><span class="row__t">${SEC[a.s].n}</span><span class="row__s num" style="display:block">Day ${dayNo(a.d)} · ${new Date(a.t).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})}${a.s==='video'||a.s==='writing'?'':` · ${a.sc} of ${a.to}`}</span></span>
      <span class="row__end">${bestChip(p)}</span></div>`}).join('')}</div>`:''}
  </div>`;
};
/* focus rows from Results jump into another section */
const _engLesson=ACT['eng-lesson'],_numOpen=ACT['num-open'];
ACT['eng-lesson']=el=>{if(el.dataset.from==='results'){go('english')}_engLesson(el)};
ACT['num-open']=el=>{if(el.dataset.from==='results'){go('numbers')}_numOpen(el)};

/* ---------- settings ---------- */
function settingsHTML(){
  const canN=NATIVE||'Notification' in window,perm=NATIVE?(S.set.notify?'granted':'default'):canN?Notification.permission:'none',voices=NATIVE?Voice.natV:Voice.ranked();
  return `<div class="wrap"><div class="stack--s stack"><h1 class="display">Settings</h1><p class="muted">Your profile, reminders, AI marking and app updates.</p></div>
    <div class="card between"><span class="hello" style="pointer-events:none"><span class="hello__av hello__av--l"><img src="${S.photo||AVATAR}" alt="Your photo"></span><span><span class="hello__hi">${esc(S.name||'Your name')}</span><span class="hello__d">Cabin crew candidate</span></span></span>
      <label class="btn btn--soft btn--s" for="s-photo">${pi('camera')}Change photo</label><input type="file" id="s-photo" accept="image/*" class="hide" data-change="set-photo"></div>
    <div class="field"><label for="s-name">Your first name</label><input id="s-name" class="input" data-input="set-name" value="${esc(S.name)}" autocomplete="given-name" placeholder="Shown on the Today screen"></div>
    <div class="card stack" id="s-ai"><div class="between"><h3>AI marking</h3><span class="chip chip--${AI.on?'good':'soft'}" style="height:28px;font-size:13px">${AI.fn?'On through Claude':AI.key?'On':'Off'}</span></div>
      <p class="small muted">AI reads your handwriting, watches and hears your videos, and gives the natural listening voice. In the app it uses a free key from Google. The key stays only on this phone.</p>
      ${AI.fn?'':`<details class="acc" style="border:0"${AI.key?'':' open'}><summary style="padding:4px 0">${ic('info')}How to get your free key (2 minutes)${ic('caret-right','caret')}</summary><div class="acc__b" style="padding:0"><ol class="steps">
        <li><span>Open <a class="link" href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a> and sign in with your Google account.</span></li>
        <li><span>Tap <strong>Create API key</strong>. If it asks for a project, let it create one.</span></li>
        <li><span>Tap <strong>Copy</strong> next to the new key.</span></li>
        <li><span>Come back here, paste it below and tap <strong>Save key</strong>.</span></li></ol>
        <p class="small muted" style="margin-top:8px">The free key has a daily limit, which is enough for daily practice. On the free plan Google may use what you send to improve its products, so send only your practice work.</p></div></details>
      <div class="field"><label for="s-key">Your Google AI key</label><input id="s-key" class="input" type="password" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="${AI.key?'Saved. Paste a new key to replace it':'Paste your key here'}"></div>
      <div class="cluster"><button class="btn btn--s" data-act="key-save">${ic('check')}Save key</button>${AI.key?`<button class="btn btn--soft btn--s" data-act="key-test">Test it</button><button class="btn btn--danger btn--s" data-act="key-del">Remove</button>`:''}</div><div id="key-out"></div>`}
      ${AI.gem?`<button class="switch" role="switch" aria-checked="${S.set.aivoice!==false}" data-act="set-aivoice"><span><strong>Natural AI voice for Listening</strong><br><span class="small muted">Clearer voices. Uses your free AI limit.</span></span><i></i></button>`:''}
    </div>
    <div class="field"><span class="label">Look</span>${seg([['auto','Auto','device-mobile'],['light','Light','sun'],['dark','Dark','moon']],S.set.theme,'set-theme')}</div>
    <div class="field"><label for="s-rem">Daily video reminder</label><input id="s-rem" type="time" class="input" data-change="set-rem" value="${esc(S.set.remind)}">
      <span class="small muted">After this time, WINGRA shows a reminder on the Today screen until you record.</span></div>
    ${NATIVE?'':`<button class="switch" role="switch" aria-checked="${Push.on}" data-act="push-toggle"><span><strong>Phone notifications</strong><br><span class="small muted">${Push.on?'On. A reminder at this time if today’s tasks are not all done, and one more 2 hours later.':'A reminder at this time if today’s tasks are not all done, and one more 2 hours later. Works when WINGRA is opened from your Home Screen.'}</span></span><i></i></button>
      ${Push.on?'<button class="btn btn--soft btn--s" data-act="push-test">'+ic('bell')+'Send a test notification</button>':''}`}${!NATIVE?'':`<button class="switch" role="switch" aria-checked="${!!(S.set.notify&&perm==='granted')}" data-act="set-notify"><span><strong>Alert on this device</strong><br><span class="small muted">${NATIVE?'A phone notification at your reminder time on days you have not recorded yet.':canN?'Works while WINGRA is open in a browser tab.':'This view cannot show alerts. The Today screen still reminds you.'}</span></span><i></i></button>`}
    ${voices.length?`<div class="field"><label for="s-voice">Voice for listening</label><select id="s-voice" class="input" data-change="set-voice"><option value="">A new voice every time</option>${voices.slice(0,24).map(v=>`<option value="${esc(v.name)}"${S.set.voice===v.name?' selected':''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select></div>`:''}
    <button class="btn btn--soft" data-act="voice-test">${ic('speaker-high')}Test the voice</button>
    <p class="small muted">No sound? Turn off your iPhone’s silent switch, then try again.</p>
    <div class="card stack"><div><h3>Your progress</h3><p class="small muted">Saved on this device<span class="cloud-only"> and in your WINGRA account (${esc(SB.email||'')})</span>. Videos stay on this device only.</p></div>
      <div class="cluster"><button class="btn btn--soft btn--s" data-act="backup">${ic('copy')}Copy a backup</button><button class="btn btn--soft btn--s" data-act="restore-open">${ic('upload-simple')}Restore a backup</button></div><div id="restore"></div>
      <button class="btn btn--soft btn--s" data-act="place-retake">${ic('exam')}${S.place?'Retake the placement test':'Take the placement test'}</button>
      <button class="btn btn--soft btn--s cloud-only" data-act="sign-out">${ic('arrow-square-out')}Sign out</button>
      <div id="reset"><button class="btn btn--danger btn--s" data-act="reset-ask">${ic('arrow-counter-clockwise')}Start again from Day 1</button></div></div>
    <div class="card stack--s stack"><div class="between"><h3>App version</h3><span class="chip chip--soft num">${APPV}</span></div>
      <p class="small muted">Loads the newest version. Your progress, videos and key stay.</p>
      <button class="btn btn--soft btn--s" data-act="app-update">${ic('arrow-counter-clockwise')}Check for update</button></div>
    <p class="small muted">WINGRA is practice material built from what airlines publish and what candidates report. It is not an official airline test. Airline facts were checked on ${CHECKED}.</p></div>`;
}
VIEWS.settings=()=>settingsHTML();
ACT.settings=()=>{if(U.route==='settings'){render()}else go('settings')};
INP['set-photo']=el=>{const f=el.files&&el.files[0];el.value='';if(!f)return;const u=URL.createObjectURL(f),im=new Image();
  im.onload=()=>{const s=Math.min(im.width,im.height),c=document.createElement('canvas');const P=Math.min(480,s);c.width=c.height=P;const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,P,P);URL.revokeObjectURL(u);
    S.photo=c.toDataURL('image/jpeg',.9);save();render();toast('Photo updated')};im.onerror=()=>{URL.revokeObjectURL(u);toast('That photo could not be opened.')};im.src=u};
INP['set-name']=el=>{S.name=el.value.trim().slice(0,30);save()};
ACT['set-theme']=el=>{S.set.theme=el.dataset.v;save();applyTheme();ACT.settings()};
INP['set-rem']=el=>{if(/^\d\d:\d\d$/.test(el.value)){S.set.remind=el.value;S.lastNotif='';save();checkReminder();Notif.sync();if(S.set.push)Push.prefs()}};
INP['set-voice']=el=>{S.set.voice=el.value;save()};
ACT['key-save']=async()=>{const v=($('#s-key').value||'').replace(/[\s\u200B-\u200D\uFEFF"'`]/g,'');if(!v){toast('Paste your key first.');return}
  if(!/^[A-Za-z0-9_\-.]{20,}$/.test(v)){toast('That does not look like a key. Copy it again from Google AI Studio.');return}
  AI.setKey(v);AIVoice.off=false;$('#s-key').value='';ACT.settings();ACT['key-test']()};
ACT['key-test']=async()=>{const o=$('#key-out');if(!o)return;toast('Checking your key…');o.innerHTML=`<p class="small">${ic('spinner-gap','spin')} Checking your key…</p>`;o.scrollIntoView({block:'center',behavior:'smooth'});
  try{await AI.test();o.innerHTML=`<div class="note note--good">${ic('seal-check')}<span>Your key works. AI marking is on.</span></div>`;toast('Your key works. AI marking is on.')}
  catch(e){o.innerHTML=`<div class="note note--bad">${ic('warning')}<span>${esc(AI.msg(e))}</span></div>`;toast(AI.msg(e))}o.scrollIntoView({block:'center',behavior:'smooth'})};
ACT['key-del']=()=>{AI.setKey('');ACT.settings();toast('Key removed')};
ACT['set-aivoice']=el=>{S.set.aivoice=S.set.aivoice===false;save();el.setAttribute('aria-checked',String(S.set.aivoice!==false))};
ACT['voice-test']=()=>{Voice.next();Voice.speak([{t:'Ladies and gentlemen, welcome on board. This is your cabin crew speaking.'}]).then(ok=>{if(!ok)toast(Voice.can?'':'This browser cannot play a voice here. Open WINGRA in Chrome or Safari.')})};
ACT['set-notify']=async el=>{
  if(NATIVE){if(S.set.notify){S.set.notify=false;save();Notif.sync();el.setAttribute('aria-checked','false');return}const ok=await Notif.enable();el.setAttribute('aria-checked',String(ok));toast(ok?'Daily reminder is on':'Notifications are blocked. Allow them for WINGRA in your phone settings.');return}
  if(!('Notification' in window)){toast('This view cannot show alerts. The Today screen still reminds you.');return}
  if(S.set.notify&&Notification.permission==='granted'){S.set.notify=false;save();el.setAttribute('aria-checked','false');return}
  let p='denied';try{p=await Notification.requestPermission()}catch(e){}
  S.set.notify=p==='granted';save();el.setAttribute('aria-checked',String(S.set.notify));
  toast(S.set.notify?'Alerts are on':'Alerts are blocked here. The Today screen still reminds you.');
};
ACT.backup=async()=>{const j=JSON.stringify(S);try{await navigator.clipboard.writeText(j);toast('Backup copied. Paste it into your notes to keep it safe.')}
  catch(e){$('#restore').innerHTML=`<div class="field"><label for="bk">Copy all of this text and keep it safe</label><textarea id="bk" class="input" readonly>${esc(j)}</textarea></div>`;const t=$('#bk');t.focus();t.select()}};
ACT['restore-open']=()=>{$('#restore').innerHTML=`<div class="field"><label for="rs">Paste your backup text</label><textarea id="rs" class="input" placeholder="Paste here"></textarea></div><button class="btn btn--s" style="margin-top:8px" data-act="restore-do">Restore</button>`};
ACT['restore-do']=()=>{try{const r=JSON.parse($('#rs').value);if(!r||r.v!==1||!Array.isArray(r.att))throw 0;const d=defState();
    S=Object.assign(d,r,{set:Object.assign(d.set,r.set||{}),profile:Object.assign(d.profile,r.profile||{}),gram:Object.assign(d.gram,r.gram||{}),num:Object.assign(d.num,r.num||{}),lis:Object.assign(d.lis,r.lis||{})});
    save();applyTheme();closeSheet();render();toast('Backup restored')}catch(e){toast('That text is not an WINGRA backup. Paste the whole backup.')}};
ACT['reset-ask']=()=>{$('#reset').innerHTML=`<div class="note note--bad" style="flex-direction:column"><span><strong>Delete all results and videos and start from Day 1?</strong> This cannot be undone.</span><div class="cluster"><button class="btn btn--danger btn--s" data-act="reset-do">Delete everything</button><button class="btn btn--soft btn--s" data-act="settings">Keep my progress</button></div></div>`};
ACT['reset-do']=()=>{S.vid.forEach(v=>VDB.del(v.id));const keep={set:S.set,name:S.name,profile:S.profile};S=Object.assign(defState(),keep);save();Cloud.flush();closeSheet();go('today');toast('Started again from Day 1')};
/* ---------- real phone notifications in the app: one per day for the next 7 days, skipped on days already recorded ---------- */
const Notif={ln:null,
  get on(){return !!this.ln},
  init(){if(!NATIVE)return;this.ln=plugin('LocalNotifications');if(this.ln)this.sync()},
  async enable(){if(!this.ln)return false;let p=null;try{p=await this.ln.requestPermissions()}catch(e){}
    const ok=!!(p&&p.display==='granted');S.set.notify=ok;S.set.askedN=true;save();if(ok)this.sync();return ok},
  async sync(){if(!this.ln)return;
    try{const pend=await this.ln.getPending();const ids=((pend&&pend.notifications)||[]).map(n=>({id:n.id})).filter(n=>n.id>=100&&n.id<200);if(ids.length)await this.ln.cancel({notifications:ids})}catch(e){}
    if(!S.set.notify)return;
    const hm=(S.set.remind||'19:00').split(':').map(Number),now=Date.now(),list=[];
    for(let i=0;i<7;i++){const d=new Date();d.setDate(d.getDate()+i);d.setHours(hm[0],hm[1],0,0);if(d.getTime()<=now+30000)continue;if(i===0&&!videoDue())continue;
      list.push({id:100+i,title:'WINGRA · Day '+dayNo(dkey(d)),body:i===0?'Record today’s video. Question: '+VQ[todayQi()].q:'Time for today’s video question. Keep your streak going.',schedule:{at:d,allowWhileIdle:true}})}
    try{if(list.length)await this.ln.schedule({notifications:list})}catch(e){}}
};
ACT['notif-on']=async()=>{const ok=await Notif.enable();toast(ok?'Daily reminder is on':'Notifications are blocked. Allow them for WINGRA in your phone settings.');render()};
ACT['notif-no']=()=>{S.set.askedN=true;save();render()};
function checkReminder(){
  if(Cloud.on&&!Cloud.pulled)return;
  if(!videoDue()||!pastReminder())return;
  if(!NATIVE&&S.set.notify&&S.lastNotif!==dkey()&&'Notification' in window&&Notification.permission==='granted'){
    try{new Notification('WINGRA: record today’s video',{body:VQ[todayQi()].q});S.lastNotif=dkey();saveLocal()}catch(e){}}
  if(U.route==='today'&&U.remDay!==dkey()){U.remDay=dkey();softRender()}
}
/* ---------- installable web app: only when served from a real web address, top level, not in the Android app ---------- */
const PWA={evt:null,
  init(){
    if(NATIVE||!/^https?:$/.test(location.protocol)||window.top!==window||/claude\.ai|claudeusercontent/.test(location.hostname))return;
    const m=document.createElement('link');m.rel='manifest';m.href='manifest.webmanifest';document.head.appendChild(m);
    const a=document.createElement('link');a.rel='apple-touch-icon';a.href='apple-touch-icon.png';document.head.appendChild(a);
    if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
    const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),standalone=navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
    if(ios&&!standalone)document.documentElement.classList.add('ios-hint');
    window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();this.evt=e;document.documentElement.classList.add('can-install');softRender()});
    window.addEventListener('appinstalled',()=>{this.evt=null;document.documentElement.classList.remove('can-install');toast('WINGRA is installed. Open it from your home screen.')});
  },
  async install(){if(!this.evt)return;this.evt.prompt();try{await this.evt.userChoice}catch(e){}this.evt=null;document.documentElement.classList.remove('can-install');softRender()}
};
ACT['pwa-install']=()=>PWA.install();
ACT['t-cabin']=()=>{const T=tasks().find(t=>t.act==='t-cabin');go('english');U.eng.tab='cabin';U.eng.cab=T?T.ci:null;setTimeout(render,0)};
ACT['place-retake']=()=>{go('english');setTimeout(()=>ACT['place-start'](),50)};
ACT['push-toggle']=async el=>{if(Push.on){await Push.off();toast('Phone notifications are off');render();return}
  toast('Turning on…');const m=await Push.enable();toast(m||'Phone notifications are on');render()};
ACT['push-test']=async()=>{toast('Sending…');const m=await Push.test();toast(m||'Sent. It should arrive in a few seconds.')};
ACT['acct-switch']=()=>{Account.mode=Account.mode==='up'?'in':'up';Account.show()};
ACT['sign-out']=()=>{Cloud.flush();SB.signOut();Cloud.on=false;location.reload()};

ACT['app-update']=async()=>{toast('Checking for the newest version…');
  try{if('serviceWorker' in navigator){const r=await navigator.serviceWorker.getRegistration();if(r)await r.update()}}catch(e){}
  try{if(window.caches){const ks=await caches.keys();await Promise.all(ks.map(k=>caches.delete(k)))}}catch(e){}
  setTimeout(()=>location.reload(),600)};
function init(){
  applyTheme();Voice.init();AI.init();if(Account.need())Account.show();else Cloud.init();Notif.init();PWA.init();Back.init();
  const r=(location.hash||'').replace('#','');U.route=VIEWS[r]?r:'today';
  render();Welcome.show();checkReminder();setInterval(checkReminder,60000);
  let last=dkey();setInterval(()=>{if(dkey()!==last){last=dkey();softRender()}},30000);
  let hidAt=0;
  document.addEventListener('visibilitychange',()=>{if(document.hidden){hidAt=Date.now();if(typeof Rec!=='undefined'&&Rec.stage==='rec')return;Voice.stop()}
    else{if(dkey()!==last){last=dkey();softRender()}
      /* opening the app again after a minute away shows the Go screen again */
      if(hidAt&&Date.now()-hidAt>60000&&!(typeof Rec!=='undefined'&&Rec.busy)&&!U.quiz)Welcome.show()}});
}
init();
