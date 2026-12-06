/* ---------- WINGRA: Cabin English (job English). Every item says what it means, when to use it and in which situation. ---------- */
const PHON=['Alfa','Bravo','Charlie','Delta','Echo','Foxtrot','Golf','Hotel','India','Juliett','Kilo','Lima','Mike','November','Oscar','Papa','Quebec','Romeo','Sierra','Tango','Uniform','Victor','Whiskey','X-ray','Yankee','Zulu'];
const NUMSAY=['zero','one','two','three','four','five','six','seven','eight','nine'];
const CABIN=[
{id:'ann',t:'Announcements',s:'Read the cabin announcements clearly and calmly',ic:'speaker-high',
 when:['Cabin crew read announcements on every flight: boarding, safety, turbulence, delays, descent and arrival.','At assessment days many airlines ask you to read an announcement aloud. They listen for clear speech, a calm voice, a steady speed and correct stress on key words.','How to read: slow down a little, pause at commas and full stops, smile while you speak (it changes your voice), and stress the important words such as seat belt, now and immediately.'],
 items:[
  {t:'Welcome on board',when:'After boarding, before the doors close.',text:'Good morning, ladies and gentlemen, and welcome on board this flight to Muscat. Please place your bags in the overhead lockers or under the seat in front of you, and take your seat as quickly as possible. Thank you.'},
  {t:'Doors closed and mobile phones',when:'When the doors are closed, before push-back.',text:'Ladies and gentlemen, the doors are now closed. Please make sure your seat belt is fastened, your seat back is upright and your tray table is stowed. Mobile phones must now be switched to flight mode.'},
  {t:'Seat belt sign on',when:'When the captain switches the seat belt sign on in flight.',text:'Ladies and gentlemen, the captain has switched on the seat belt sign. Please return to your seats and fasten your seat belts. The lavatories should not be used at this time.'},
  {t:'Turbulence',when:'When the flight becomes bumpy and the captain asks the crew to be seated.',text:'Ladies and gentlemen, we are experiencing some turbulence. Please return to your seats immediately and keep your seat belts fastened. The cabin service is suspended until further notice.'},
  {t:'Delay on the ground',when:'When the aircraft is waiting and passengers need information.',text:'Ladies and gentlemen, this is your cabin crew. We are sorry to inform you that there will be a short delay of about twenty minutes because of air traffic. We apologise for the inconvenience and thank you for your patience.'},
  {t:'Duty-free',when:'In cruise, after the meal service, when the sales trolley is ready.',text:'Ladies and gentlemen, our duty-free service will begin shortly. Please see the magazine in your seat pocket for our full range of products. We accept cash and all major credit cards.'},
  {t:'Descent',when:'About 20 to 30 minutes before landing.',text:'Ladies and gentlemen, we have started our descent. Please return to your seats, fasten your seat belts, bring your seat backs upright and open the window blinds. Thank you.'},
  {t:'After landing',when:'After the aircraft has landed, while it is taxiing to the gate.',text:'Ladies and gentlemen, welcome to Sharjah. The local time is twenty past six. Please remain seated with your seat belt fastened until the aircraft has come to a complete stop and the seat belt sign has been switched off.'}],
 qs:[['The aircraft is bumpy and the captain asks everyone to sit down. Which announcement do you read?',['Turbulence','Duty-free','After landing','Welcome on board'],0,'Turbulence: passengers must return to their seats and fasten seat belts.'],
  ['When do you read the descent announcement?',['About 20 to 30 minutes before landing','During boarding','After the doors open','During the meal service'],0,'Descent comes about 20 to 30 minutes before landing.'],
  ['“Please remain seated until the aircraft has come to a complete ___.”',['stop','end','finish','pause'],0,'The fixed phrase is “a complete stop”.'],
  ['“Mobile phones must now be switched to flight ___.”',['mode','style','way','setting'],0,'Flight mode (also called airplane mode).'],
  ['“The cabin service is ___ until further notice.”',['suspended','delayed','cancelled','closed'],0,'Suspended means stopped for now; it will start again later.'],
  ['Which words should you stress when you read a safety announcement?',['Key words such as seat belt, now and immediately','Every word equally','Only the first word','Only “ladies and gentlemen”'],0,'Stress the important words so passengers notice them.'],
  ['Which is the best reading speed for an announcement?',['A little slower than normal, with pauses','As fast as possible','Very slow, one word at a time','It does not matter'],0,'Slightly slower with pauses is clear for everyone, including non-native speakers.'],
  ['“We apologise for the ___ and thank you for your patience.”',['inconvenience','inconvenient','convenience','problems'],0,'The noun is inconvenience.']]},
{id:'safety',t:'Safety words and commands',s:'The cabin and safety words crew use every day',ic:'shield-check',
 when:['These words are used in safety briefings, the safety demonstration, crew talk and emergencies. Recruiters expect you to know the basic ones.','Emergency commands are short, loud and clear on purpose. In a real evacuation crew shout them again and again; you do not say “please”.','In normal service you use the polite form of the same idea: “Could you please fasten your seat belt?”'],
 items:[
  {w:'Galley',m:'The kitchen area on the aircraft.',u:'Where crew prepare meals and drinks. “I’ll bring it from the galley.”'},
  {w:'Jump seat',m:'A folding seat for crew, usually near a door.',u:'Crew sit here for take-off and landing.'},
  {w:'Arm / disarm the doors',m:'Arm = connect the emergency slide so it opens with the door. Disarm = disconnect it.',u:'Doors are armed before push-back and disarmed after arrival, before the doors are opened.'},
  {w:'Cross-check',m:'A second crew member checks the first one’s work.',u:'“Cabin crew, arm doors and cross-check.” Each crew member checks the opposite door.'},
  {w:'Brace position',m:'The safe body position for an impact: head down, protected.',u:'Commanded before an emergency landing: “Brace! Brace! Heads down, stay down!”'},
  {w:'Life vest',m:'A jacket that keeps you floating in water (also “life jacket”).',u:'Shown in the safety demo; it is under the seat. Inflate it only when you leave the aircraft.'},
  {w:'Oxygen mask',m:'A mask that drops from above if the cabin loses pressure.',u:'“Pull the mask towards you, place it over your nose and mouth, then help others.”'},
  {w:'Emergency exits',m:'The doors and windows used to leave the aircraft quickly.',u:'Passengers in exit rows must be willing and able to help.'},
  {w:'Evacuate',m:'To leave the aircraft quickly because of danger.',u:'“Evacuate! Release seat belts! Get out!”'},
  {w:'Ditching',m:'An emergency landing on water.',u:'Life vests are inflated at the door, not inside the cabin.'},
  {w:'Cabin secure',m:'Everything and everyone is ready for take-off or landing.',u:'Crew check seat belts, seat backs, tray tables, bags and window blinds, then report “cabin secure”.'},
  {w:'Purser / senior cabin crew',m:'The crew member in charge of the cabin.',u:'You report problems and incidents to them.'}],
 cmds:['Release seat belts! Get out!','Leave everything! Come this way!','Jump! Slide!','Stay down! Brace! Heads down!','Bad exit! Go that way!','Inflate your life vest at the door!'],
 qs:[['What is the galley?',['The aircraft kitchen','The crew rest area','The cockpit','The exit row'],0,'The galley is where crew prepare food and drinks.'],
  ['“Cabin crew, arm doors and ___.”',['cross-check','double check','check again','confirm'],0,'The standard command is “arm doors and cross-check”.'],
  ['When do crew disarm the doors?',['After arrival, before opening the doors','Before take-off','During the meal','During turbulence'],0,'Doors are disarmed after arrival so the slide does not open at the gate.'],
  ['Which is a real evacuation command?',['Release seat belts! Get out!','Could you please leave?','Excuse me, would you mind going out?','Take your bags and walk slowly'],0,'Emergency commands are short and loud. Passengers leave everything.'],
  ['When should a passenger inflate the life vest?',['At the aircraft door when leaving','As soon as they put it on','Before take-off','Inside the cabin'],0,'An inflated vest inside the cabin can trap a person if water enters.'],
  ['What does the brace position protect?',['The head and body during an impact','The bags','The window','The seat belt'],0,'It reduces injury during an impact.'],
  ['Who do you report an incident to on board?',['The purser / senior cabin crew','A passenger','The ground staff later','No one'],0,'The senior crew member is in charge of the cabin.'],
  ['What does “cabin secure” mean?',['The cabin is ready for take-off or landing','The doors are locked','Security staff are on board','The cabin is empty'],0,'Everything is checked and ready.']]},
{id:'basics',t:'Aviation basics',s:'Phonetic alphabet, 24-hour time, seats and flight numbers',ic:'airplane',
 when:['Crew spell names, seat numbers and codes with the phonetic alphabet so nothing is misheard: “That’s Lima Echo Echo” for LEE.','Airlines use the 24-hour clock everywhere: rosters, boarding times, reports. 18:45 is “eighteen forty-five”.','Seat letters, row numbers and flight numbers are part of every boarding, every service and every report.'],
 tips:['24-hour clock: after 12:00, add 12 to the afternoon hour. 3:15 pm = 15:15. Midnight = 00:00.','Say 24-hour times as two numbers: 07:30 = “oh seven thirty”, 21:05 = “twenty-one oh five”.','On most narrow-body aircraft like the A320, seats are A to F: A and F are windows, C and D are aisles, B and E are middle seats.','Flight numbers are said digit by digit: G9 512 = “Golf Nine five one two” or “G-nine five one two”. Gate and seat numbers are said normally: seat 23C = “twenty-three C”.','Spell names and codes with the phonetic alphabet: Q = Quebec, X = X-ray. The number 9 is often said “niner” on the radio.'],
 qs:[]}
];
/* aviation basics questions are generated fresh each time */
function basicsQs(r){
  const qs=[],L='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  for(let k=0;k<3;k++){const i=r.int(0,25);qs.push(mc(r,`Which word is the letter “${L[i]}” in the phonetic alphabet?`,PHON[i],r.sample(PHON.filter(x=>x!==PHON[i]),5),`${L[i]} = ${PHON[i]}.`))}
  const code=Array.from({length:3},()=>L[r.int(0,25)]).join(''),say=code.split('').map(c=>PHON[L.indexOf(c)]).join(' ');
  qs.push(mc(r,`How do you spell the code “${code}” on board?`,say,[0,1,2].map(()=>code.split('').map(()=>r.pick(PHON)).join(' ')),`${code} = ${say}.`));
  for(let k=0;k<2;k++){const h=r.int(13,23),m=r.pick([0,5,10,15,20,30,40,45,50]),pm=`${h-12}:${String(m).padStart(2,'0')} pm`,t24=`${h}:${String(m).padStart(2,'0')}`;
    qs.push(mc(r,`What is ${pm} in the 24-hour clock?`,t24,[`${h-12}:${String(m).padStart(2,'0')}`,`${h+1}:${String(m).padStart(2,'0')}`,`${(h-10)}:${String(m).padStart(2,'0')}`],`Add 12 to the afternoon hour: ${h-12} + 12 = ${h}.`))}
  const seat=r.pick(['A','F']);qs.push(mc(r,`On an A320, a passenger wants a window seat. Which letter do you offer?`,seat,['C','D','B','E'],'A and F are the window seats.'));
  qs.push(mc(r,'On an A320, which seats are aisle seats?','C and D',['A and F','B and E','A and B'],'C and D are next to the aisle.'));
  const fn=r.int(100,999);qs.push(mc(r,`How is flight G9 ${fn} usually said?`,'G-nine '+String(fn).split('').map(d=>NUMSAY[d]).join(' '),['G-nine '+fn.toLocaleString('en'),'Golf ninety '+fn,'G nine hundred'],'Flight numbers are said digit by digit.'));
  return r.shuffle(qs);
}
/* ---------- screens ---------- */
function cabinList(){
  return `<div class="stack">${S.place?'':'<div class="note">'+ic('info')+'<span>Cabin English uses general cabin crew wording. Each airline teaches its own exact scripts during training.</span></div>'}
  <div class="card card--pad0 list">${CABIN.map((T,i)=>{const b=secBest('cabin',T.id);return `<button class="row${b>=PASS?' done':''}" data-act="cab-open" data-i="${i}"><span class="row__ic">${b>=PASS?ic('check'):ic(T.ic)}</span>
    <span class="grow"><span class="row__t">${esc(T.t)}</span><span class="row__s" style="display:block">${esc(T.s)}</span></span><span class="row__end">${bestChip(b)}${ic('caret-right')}</span></button>`}).join('')}</div>
  </div>`;
}
function secBest(sec,id){const a=S.att.filter(x=>x.s===sec&&x.m&&x.m.t===id);return a.length?Math.max(...a.map(x=>Math.round(x.sc/x.to*100))):null}
function cabinTopic(i){
  const T=CABIN[i];let body='';
  if(T.id==='ann')body=T.items.map((a,k)=>`<div class="card stack--s stack"><h3>${esc(a.t)}</h3><p class="small muted"><strong>When:</strong> ${esc(a.when)}</p>
    <p class="passage" style="font-size:1.02rem">${esc(a.text)}</p>
    <div class="cluster"><button class="btn btn--soft btn--s" data-act="cab-say" data-i="${k}">${ic('speaker-high')}Hear it</button>
    <button class="btn btn--soft btn--s" data-act="cab-rec" data-i="${k}" id="cabrec-${k}">${ic('microphone')}Record myself</button></div><div id="cabplay-${k}"></div></div>`).join('');
  if(T.id==='safety')body=`<div class="card card--pad0 list">${T.items.map(w=>`<div class="row" style="cursor:default"><span class="grow"><span class="row__t">${esc(w.w)}</span>
      <span class="row__s" style="display:block"><strong>Means:</strong> ${esc(w.m)}<br><strong>When:</strong> ${esc(w.u)}</span></span></div>`).join('')}</div>
    <div class="card stack--s stack"><h3>Emergency commands</h3><p class="small muted">Shouted, short and repeated. No “please” in a real evacuation.</p>${T.cmds.map(c=>`<p><strong>${esc(c)}</strong></p>`).join('')}
    <button class="btn btn--soft btn--s" data-act="cab-cmds">${ic('speaker-high')}Hear the commands</button></div>`;
  if(T.id==='basics')body=`<div class="card stack--s stack"><h3>Phonetic alphabet</h3><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:6px">${PHON.map((p,k)=>`<button class="btn btn--soft btn--s" data-act="cab-phon" data-i="${k}" style="justify-content:flex-start"><strong>${'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[k]}</strong>&nbsp;${esc(p)}</button>`).join('')}</div></div>
    <div class="card stack--s stack"><h3>How it works</h3><ul class="bullets">${T.tips.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`;
  if(T.langs)body=langsBody();
  const models=T.models?T.models.map(m=>`<div class="card stack--s stack"><h3>${esc(m.t)}</h3><p class="small muted"><strong>When:</strong> ${esc(m.when)}</p><div class="passage" style="white-space:pre-wrap;font-size:.98rem">${esc(m.text)}</div></div>`).join(''):'';
  if(T.groups)body=T.groups.map((G,g)=>`<div class="card stack--s stack"><h3>${esc(G.h)}</h3>${G.items.map((x,k)=>`<div class="stack--s stack" style="padding:8px 0;border-top:${k?'1px solid var(--line)':'0'}">
      <div class="between" style="align-items:flex-start;gap:10px"><strong>${esc(x[0])}</strong>${/^Not “/.test(x[0])?'':`<button class="iconbtn" data-act="cab-phr" data-g="${g}" data-k="${k}" aria-label="Hear it">${ic('speaker-high')}</button>`}</div>
      <p class="small"><strong>Means:</strong> ${esc(x[1])}</p><p class="small muted"><strong>When:</strong> ${esc(x[2])}</p></div>`).join('')}</div>`).join('');
  body=models+body;
  return `<div class="stack"><button class="btn btn--ghost btn--s" data-act="cab-back" style="scroll-margin-top:90px" style="width:max-content">${ic('arrow-left')}All Cabin English topics</button>
    <div class="card stack"><h2>${esc(T.t)}</h2><p class="muted">${esc(T.s)}</p>
    <div class="card card--soft stack--s stack"><h3>When to use it</h3>${T.when.map(x=>`<p class="small">${esc(x)}</p>`).join('')}</div></div>
    ${body}
    <div class="cluster"><button class="btn" data-act="cab-test" data-i="${i}">${ic('exam')}Test me on this topic</button>${bestChip(secBest('cabin',T.id))}</div></div>`;
}
const CabRec={mr:null,k:null,chunks:[],url:null,
  async toggle(k){
    if(this.mr&&this.k===k){try{this.mr.stop()}catch(e){}return}
    if(this.mr){try{this.mr.stop()}catch(e){}}
    if(!(navigator.mediaDevices&&window.MediaRecorder)){toast('This browser cannot record sound.');return}
    let st;try{st=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){toast('Allow the microphone for WINGRA to record.');return}
    const type=['audio/mp4','audio/webm'].find(t=>{try{return MediaRecorder.isTypeSupported(t)}catch(e){return false}})||'';
    this.chunks=[];this.k=k;this.mr=new MediaRecorder(st,type?{mimeType:type}:{});
    this.mr.ondataavailable=e=>{if(e.data&&e.data.size)this.chunks.push(e.data)};
    this.mr.onstop=()=>{st.getTracks().forEach(t=>t.stop());if(this.url)URL.revokeObjectURL(this.url);
      this.url=URL.createObjectURL(new Blob(this.chunks,{type:this.mr.mimeType||type||'audio/mp4'}));const box=$('#cabplay-'+k),b=$('#cabrec-'+k);
      if(box)box.innerHTML=`<p class="small muted">Your recording. Compare it with “Hear it”: speed, pauses and the stressed words.</p><audio controls src="${this.url}" style="width:100%"></audio>`;
      if(b)b.innerHTML=ic('microphone')+'Record again';this.mr=null;this.k=null};
    this.mr.start();const b=$('#cabrec-'+k);if(b)b.innerHTML=ic('stop')+'Stop recording';Voice.stop();
  }
};
ACT['eng-cab']=()=>{U.eng.tab='cabin';U.eng.cab=null;render()};
ACT['cab-open']=el=>{U.eng.cab=+el.dataset.i;render();const t=$('[data-act="cab-back"]');if(t)t.scrollIntoView({block:'start'})};
ACT['cab-back']=()=>{U.eng.cab=null;Voice.stop();render()};
ACT['cab-say']=el=>{const a=CABIN[0].items[+el.dataset.i];Voice.stop();Voice.speak([{t:a.text}],{rate:Math.min(S.set.rate||1,1)}).then(ok=>{if(!ok)toast('No sound? Turn off your silent switch.')})};
ACT['cab-rec']=el=>CabRec.toggle(el.dataset.i);
ACT['cab-cmds']=()=>{Voice.stop();Voice.speak(CABIN[1].cmds.map(t=>({t})),{rate:1.05})};
ACT['cab-phon']=el=>{const k=+el.dataset.i;Voice.stop();Voice.speak([{t:'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[k]+'. '+PHON[k]+'.'}])};
ACT['cab-test']=el=>{const i=+el.dataset.i,T=CABIN[i],r=fresh();Voice.stop();
  const qs=T.id==='basics'?basicsQs(r):r.shuffle(T.qs.map(q=>shuffleQ(gq(q),r)));
  Quiz.start({sec:'cabin',title:'Cabin English · '+T.t,questions:qs,meta:{t:T.id},again:'cab-test-again',againLabel:'New test on this topic'})};
ACT['cab-test-again']=()=>{const id=U.quiz&&U.quiz.cfg.meta&&U.quiz.cfg.meta.t,i=Math.max(0,CABIN.findIndex(T=>T.id===id));ACT['cab-test']({dataset:{i:String(i)}})};

ACT['cab-phr']=el=>{const T=CABIN[U.eng.cab],x=T&&T.groups&&T.groups[+el.dataset.g].items[+el.dataset.k];if(!x)return;Voice.stop();Voice.speak([{t:x[0]}]).then(ok=>{if(!ok)toast('No sound? Turn off your silent switch.')})};
