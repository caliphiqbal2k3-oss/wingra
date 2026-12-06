/* ---------- WINGRA step 6: date of birth + age countdown, application tracker, requirements checklist ---------- */
const APP_STAGES=[['none','Not applied'],['applied','Applied'],['openday','Open day'],['assess','Assessment'],['final','Final interview'],['offer','Offer'],['no','Not this time']];
const REQS=[
 {id:'height',t:'Height',need:'Air Arabia: at least 170 cm for men, 160 cm for women. Etihad: at least 160 cm.',how:'Stand straight against a wall without shoes and mark the top of your head. Measure from the floor.'},
 {id:'reach',t:'Arm reach 212 cm',need:'Emirates and flydubai ask you to reach 212 cm on tiptoes, so you can reach the emergency equipment.',how:'Stick a piece of tape on a wall at exactly 212 cm from the floor. Stand on your tiptoes and touch it with one hand. Shoes off.'},
 {id:'swim',t:'Swimming',need:'Etihad and others ask that you can swim with a life vest.',how:'If you cannot swim yet, a few lessons at a local pool are enough. Practise floating and swimming 25 metres.'},
 {id:'tattoo',t:'No visible tattoos in uniform',need:'All four airlines: no tattoos visible in uniform, and no covering with plasters or make-up.',how:'Check arms, hands, neck and lower legs in a short-sleeve shirt.'},
 {id:'groom',t:'Grooming and uniform look',need:'A tidy, professional look on the assessment day and in uniform.',how:'Men: short tidy hair, clean shave or a very neat beard, suit and polished shoes. Practise the full look once before the day.'},
 {id:'english',t:'Fluent English',need:'All airlines test written and spoken English.',how:'Take the placement test in English. Aim for Advanced in grammar, reading and listening.'},
 {id:'exp',t:'Customer service experience',need:'Emirates and flydubai ask for about 1 year. Air Arabia and Etihad do not require it.',how:'A part-time job in a café, hotel, shop or airport counts. Add your months under “Check yourself”.'},
 {id:'langs',t:'Extra languages (a plus)',need:'Not required, but airlines value extra languages: Arabic, Urdu and Pashto are useful on Gulf and Pakistan routes.',how:'Practise the cabin phrases in English → Cabin → My languages, and put your languages near the top of your CV.'},
 {id:'docs',t:'Documents ready',need:'Passport (valid 6+ months), Emirates ID, CV, photos, certificates.',how:'Tick each one in “My documents” below.'}];
function ageOn(dob,when){const b=new Date(dob+'T00:00:00'),n=when||new Date();let a=n.getFullYear()-b.getFullYear();if(n.getMonth()<b.getMonth()||(n.getMonth()===b.getMonth()&&n.getDate()<b.getDate()))a--;return a}
function untilAge(dob,age){const b=new Date(dob+'T00:00:00'),t=new Date(b.getFullYear()+age,b.getMonth(),b.getDate()),n=new Date();
  let m=(t.getFullYear()-n.getFullYear())*12+(t.getMonth()-n.getMonth());if(t.getDate()<n.getDate())m--;return {date:t,months:m}}
const ym=m=>{const y=Math.floor(m/12),r=m%12;return (y?y+' year'+(y>1?'s':''):'')+(y&&r?' ':'')+(r?r+' month'+(r>1?'s':''):'')||'less than a month'};
function ageCard(){
  const dob=S.profile.dob;
  if(!dob)return `<div class="card stack--s stack"><h3>Your age countdown</h3><p class="small muted">Add your date of birth to see how long you have to apply to each airline.</p>
    <div class="field"><label for="p-dob">Date of birth</label><input id="p-dob" class="input" type="date" data-change="prof-dob"></div></div>`;
  const age=ageOn(dob),u26=untilAge(dob,27),u29=untilAge(dob,30),f21=untilAge(dob,21);
  const line=(t,s,tone)=>`<div class="between" style="align-items:flex-start;gap:10px"><span><strong>${t}</strong><br><span class="small muted">${s}</span></span>${tone?`<span class="chip chip--${tone}" style="height:26px;font-size:12.5px;flex:none">${tone==='lime'?'Open':tone==='warn'?'Closing':'Later'}</span>`:''}</div>`;
  const aa=u26.months>0?line('Air Arabia (no experience): '+ym(u26.months)+' left',`Most adverts accept ages 20 to 26 without experience, so until ${dfmt(dkey(new Date(u26.date.getTime()-864e5)),{day:'numeric',month:'long',year:'numeric'})}. Some adverts allow up to 29 (${ym(Math.max(0,u29.months))} left). Always follow the advert.`,u26.months<=12?'warn':'lime')
    :line('Air Arabia (no experience): past the usual limit of 26','Some adverts allow up to 29 or 33 with experience. Check each advert.','warn');
  const em=f21.months>0?line('Emirates and Etihad: from age 21',`You can apply from ${dfmt(dkey(f21.date),{day:'numeric',month:'long',year:'numeric'})} (in ${ym(f21.months)}).`,'soft'):line('Emirates and Etihad: you are old enough','Minimum age 21, and no upper limit is published.','lime');
  return `<div class="card stack"><div class="between"><h3>Your age countdown</h3><span class="chip chip--soft num">Age ${age}</span></div>${aa}${em}
    <div class="field"><label for="p-dob">Date of birth</label><input id="p-dob" class="input" type="date" data-change="prof-dob" value="${esc(dob)}"></div></div>`;
}
function appOf(id){S.apps=S.apps||{};return S.apps[id]||{st:'none'}}
function appsCard(){
  const list=AIRLINES.map(a=>({id:a.id,name:a.name})).concat((S.appsX||[]).map(x=>({id:x.id,name:x.name})));
  return `<div class="sect-h"><h2>My applications</h2></div><div class="card card--pad0 list">${list.map(a=>{const p=appOf(a.id),st=APP_STAGES.find(s=>s[0]===p.st)||APP_STAGES[0],nx=p.next?` · ${esc(p.nextT||'Next step')} ${dfmt(p.next,{day:'numeric',month:'short'})}`:'';
    return `<button class="row" data-act="app-open" data-id="${a.id}"><span class="row__ic">${ic(p.st==='offer'?'trophy':p.st==='none'?'briefcase':'calendar-check')}</span>
      <span class="grow"><span class="row__t">${esc(a.name)}</span><span class="row__s" style="display:block">${esc(st[1])}${nx}</span></span>
      <span class="row__end">${p.st!=='none'?`<span class="chip chip--${p.st==='offer'?'lime':p.st==='no'?'soft':'lime'}" style="height:26px;font-size:12.5px">${esc(st[1])}</span>`:''}${ic('caret-right')}</span></button>`}).join('')}
    <button class="row" data-act="app-add"><span class="row__ic">${ic('plus')}</span><span class="grow"><span class="row__t">Add another airline</span></span></button></div>`;
}
function reqCard(){
  S.req=S.req||{};const n=REQS.filter(r=>S.req[r.id]).length;
  return `<div class="card card--pad0"><details class="acc" ${n<REQS.length?'open':''}><summary>${ic('list-checks')}Requirements checklist · ${n} of ${REQS.length}${ic('caret-right','caret')}</summary><div class="acc__b stack">
    ${REQS.map(r=>`<div class="stack--s stack" style="padding-bottom:10px;border-bottom:1px solid var(--line)"><button class="switch" role="switch" aria-checked="${!!S.req[r.id]}" data-act="req" data-id="${r.id}"><span><strong>${esc(r.t)}</strong></span><i></i></button>
      <p class="small"><strong>Needed:</strong> ${esc(r.need)}</p><p class="small muted"><strong>How to check:</strong> ${esc(r.how)}</p></div>`).join('')}
    <p class="small muted">Rules differ between adverts and change over time. Always check the actual job advert.</p></div></details></div>`;
}
(function(){const base=VIEWS.airlines;VIEWS.airlines=()=>{let h=base();if(U.air.open)return h;
  h=h.replace(/<div class="field"><label for="p-age">Age<\/label>.*?<\/div>/,`<div class="field"><label for="p-age">Age</label><input id="p-age" class="input" value="${S.profile.dob?ageOn(S.profile.dob):esc(S.profile.age)}" ${S.profile.dob?'readonly':'inputmode="numeric" data-input="prof" data-k="age"'} placeholder="22"></div>`);
  const i=h.indexOf('<div class="card card--lime stack--s stack"><h3>Where to apply first');
  if(i>0)h=h.slice(0,i)+ageCard()+appsCard()+h.slice(i);
  const j=h.indexOf('<div class="card card--pad0 list" id="air-list">');
  if(j>0)h=h.slice(0,j)+reqCard()+h.slice(j);
  return h}})();
INP['prof-dob']=el=>{if(!/^\d{4}-\d\d-\d\d$/.test(el.value))return;S.profile.dob=el.value;S.profile.age=String(ageOn(el.value));save();render()};
ACT.req=el=>{S.req=S.req||{};const k=el.dataset.id;S.req[k]=!S.req[k];save();el.setAttribute('aria-checked',!!S.req[k])};
ACT['app-open']=el=>{const id=el.dataset.id,a=AIRLINES.find(x=>x.id===id)||(S.appsX||[]).find(x=>x.id===id),p=appOf(id);if(!a)return;
  sheet(`${sheetHead(a.name)}<div class="stack" id="app-form" data-id="${id}">
    <div class="field"><label for="ap-st">Where are you now?</label><select id="ap-st" class="input">${APP_STAGES.map(s=>`<option value="${s[0]}"${p.st===s[0]?' selected':''}>${s[1]}</option>`).join('')}</select></div>
    <div class="field"><label for="ap-applied">Date applied</label><input id="ap-applied" class="input" type="date" value="${esc(p.applied||'')}"></div>
    <div class="grid2"><div class="field"><label for="ap-nt">Next step</label><select id="ap-nt" class="input">${['Open day','Assessment day','Online test','Interview','Final interview','Medical','Other'].map(t=>`<option${p.nextT===t?' selected':''}>${t}</option>`).join('')}</select></div>
    <div class="field"><label for="ap-next">Date</label><input id="ap-next" class="input" type="date" value="${esc(p.next||'')}"></div></div>
    <div class="field"><label for="ap-notes">Notes</label><textarea id="ap-notes" class="input" rows="4" placeholder="What they asked, what went well, what to improve">${esc(p.notes||'')}</textarea></div>
    <button class="btn btn--full" data-act="app-save">${ic('check')}Save</button>
    ${(S.appsX||[]).some(x=>x.id===id)?`<button class="btn btn--danger btn--s" data-act="app-del" data-id="${id}">${ic('trash')}Remove this airline</button>`:''}</div>`)};
ACT['app-save']=()=>{const f=$('#app-form');if(!f)return;const id=f.dataset.id;S.apps=S.apps||{};
  S.apps[id]={st:$('#ap-st').value,applied:$('#ap-applied').value,nextT:$('#ap-nt').value,next:$('#ap-next').value,notes:$('#ap-notes').value.slice(0,2000),t:Date.now()};
  save();closeSheet();render();toast('Saved')};
ACT['app-add']=()=>{sheet(`${sheetHead('Add an airline')}<div class="stack"><div class="field"><label for="ap-name">Airline name</label><input id="ap-name" class="input" placeholder="Qatar Airways"></div>
  <button class="btn btn--full" data-act="app-add-do">${ic('plus')}Add</button></div>`);setTimeout(()=>{const i=$('#ap-name');if(i)i.focus()},50)};
ACT['app-add-do']=()=>{const n=($('#ap-name')||{}).value;if(!n||!n.trim())return;S.appsX=(S.appsX||[]).concat({id:'x'+Date.now(),name:n.trim().slice(0,40)});save();closeSheet();render()};
ACT['app-del']=el=>{const id=el.dataset.id;S.appsX=(S.appsX||[]).filter(x=>x.id!==id);if(S.apps)delete S.apps[id];save();closeSheet();render()};
/* Today: a reminder card when an open day or interview is within 3 days */
function soonApps(){const out=[],now=new Date(dkey()+'T00:00:00');Object.keys(S.apps||{}).forEach(id=>{const p=S.apps[id];if(!p.next||p.st==='no'||p.st==='offer')return;
  const d=Math.round((new Date(p.next+'T00:00:00')-now)/864e5);if(d>=0&&d<=3){const a=AIRLINES.find(x=>x.id===id)||(S.appsX||[]).find(x=>x.id===id);if(a)out.push({a,p,d})}});return out.sort((x,y)=>x.d-y.d)}
function soonCard(){const s=soonApps();return s.map(x=>`<button class="banner" data-act="go" data-r="airlines">${ic('calendar-check')}<div class="grow"><strong>${esc(x.a.name)}: ${esc(x.p.nextT||'Next step')} ${x.d===0?'today':x.d===1?'tomorrow':'in '+x.d+' days'}</strong><p class="small" style="opacity:.82;margin-top:2px">${dfmt(x.p.next,{weekday:'long',day:'numeric',month:'long'})}. Check your documents, grooming and STAR stories.</p></div></button>`).join('')}
