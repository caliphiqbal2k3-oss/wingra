/* ---------- WINGRA step 7: My languages (Cabin English topic) + Assessment day practice (Video page) ---------- */
const LANG_PH=[
 ['Welcome on board.','أهلاً وسهلاً بكم على متن الطائرة.','جہاز میں خوش آمدید۔','الوتکې ته ښه راغلاست.','At the door during boarding: greet passengers in their language for a warm first impression.'],
 ['Please fasten your seat belt.','من فضلك اربط حزام الأمان.','براہِ کرم اپنی سیٹ بیلٹ باندھ لیں۔','مهرباني وکړئ خپل کمربند وتړئ.','Before take-off, landing and during turbulence, when a passenger did not understand the English request.'],
 ['Please put your bag in the overhead locker.','من فضلك ضع حقيبتك في الخزانة العلوية.','براہِ کرم اپنا بیگ اوپر والے خانے میں رکھ دیں۔','مهرباني وکړئ خپله کڅوړه پورته المارۍ کې کېږدئ.','During boarding when bags block the aisle.'],
 ['Please switch your phone to flight mode.','من فضلك ضع هاتفك على وضع الطيران.','براہِ کرم اپنا فون فلائٹ موڈ پر کر دیں۔','مهرباني وکړئ خپل ټیلیفون فلایټ موډ ته واړوئ.','After the doors close.'],
 ['Would you like chicken or fish?','هل تفضّل الدجاج أم السمك؟','آپ چکن لیں گے یا مچھلی؟','چرګ غواړئ که کب؟','During the meal service.'],
 ['Would you like something to drink?','هل تودّ أن تشرب شيئاً؟','کیا آپ کچھ پینا چاہیں گے؟','څه څښل غواړئ؟','During the drinks round.'],
 ['Are you feeling all right?','هل أنت بخير؟','کیا آپ ٹھیک ہیں؟','تاسو روغ یاست؟','When a passenger looks unwell, pale or worried.'],
 ['Don’t worry, this is normal turbulence.','لا تقلق، هذه مطبات هوائية عادية.','فکر نہ کریں، یہ معمول کے جھٹکے ہیں۔','مه وېرېږئ، دا عادي ټکانونه دي.','When a nervous passenger is scared during bumps.'],
 ['Please stay in your seat.','من فضلك ابقَ في مقعدك.','براہِ کرم اپنی سیٹ پر بیٹھے رہیں۔','مهرباني وکړئ په خپله څوکۍ کې کېناستئ.','When the seat belt sign is on and someone stands up.'],
 ['Do you need any help?','هل تحتاج إلى مساعدة؟','کیا آپ کو کسی مدد کی ضرورت ہے؟','مرستې ته اړتیا لرئ؟','For elderly passengers, families with children and first-time flyers.'],
 ['Please follow me.','اتبعني من فضلك.','براہِ کرم میرے ساتھ آئیں۔','مهرباني وکړئ زما پسې راشئ.','When you show a passenger to a seat, the lavatory or an exit.'],
 ['I’ll be right back.','سأعود حالاً.','میں ابھی واپس آتا ہوں۔','زه سمدستي بېرته راځم.','When you go to fetch something for a passenger.'],
 ['Is there a doctor on board?','هل يوجد طبيب على متن الطائرة؟','کیا جہاز میں کوئی ڈاکٹر ہے؟','په الوتکه کې کوم ډاکټر شته؟','In a medical emergency, after the English announcement, to reach more passengers.'],
 ['Thank you very much.','شكراً جزيلاً.','بہت شکریہ۔','ډېره مننه.','Every time a passenger helps or cooperates.'],
 ['Goodbye, have a nice day.','مع السلامة، نتمنى لك يوماً سعيداً.','خدا حافظ، آپ کا دن اچھا گزرے۔','په مخه مو ښه، ښه ورځ ولرئ.','At the door when passengers leave the aircraft.']];
const LANG_NAMES=[['ar','Arabic'],['ur','Urdu'],['ps','Pashto']];
const SELL=['I speak four languages: English, Arabic, Urdu and Pashto. On board, that means I can help passengers feel safe and understood in their own language.','When a passenger does not understand English, I can explain safety instructions clearly, which matters most in an emergency.','At my part-time job, an elderly customer only spoke Pashto. I helped him in his language, and he left happy and thanked my manager. (Change this to your real story.)','On a CV: “Languages: English (fluent), Arabic (fluent), Urdu (native), Pashto (native).” Put this near the top, not at the bottom.'];
CABIN.push({id:'langs',t:'My languages',s:'Cabin phrases in Arabic, Urdu and Pashto, and how to sell your languages',ic:'globe-hemisphere-east',
 when:['Use these phrases when a passenger does not understand English, especially on Pakistan and Gulf routes, with elderly passengers and in emergencies.','Always try English first; switch languages when you see confusion. A few words in someone’s own language calm people quickly.','In interviews and on your CV, your languages are a strong selling point. Mention them with a short real example.'],
 langs:true,
 qs:[['A passenger on a Peshawar flight looks confused by the English seat belt request. What should you do?',['Repeat the request in Pashto or Urdu','Shout in English','Ignore it','Ask another passenger to do it'],0,'Switch to their language when you see confusion.'],
  ['Where should your languages appear on your CV?',['Near the top','At the very bottom','Nowhere','Only in the interview'],0,'They are a strong selling point, so make them visible.'],
  ['What is the best way to mention your languages in an interview?',['With a short real example of how they helped someone','Only list them','Say you are perfect in all','Do not mention them'],0,'A real example is more convincing than a list.'],
  ['When are your languages most important on board?',['In an emergency, so everyone understands safety instructions','During duty-free sales only','Never','Only with crew'],0,'Safety instructions must be understood by everyone.'],
  ['What should you try first with a passenger?',['English, then switch if they are confused','Always Urdu','Always Arabic','Sign language'],0,'English is the working language; switch when needed.']]});
function langsBody(){const ed=S.langEdit||{};
  return `<div class="note">${ic('info')}<span>The Urdu and Pashto lines are marked <strong>Check me</strong>. You speak them: tap ✎ to correct any line, and your version is saved.</span></div>
  ${LANG_PH.map((p,k)=>`<div class="card stack--s stack"><div class="between" style="align-items:flex-start;gap:8px"><strong>${esc(p[0])}</strong><button class="iconbtn" data-act="lang-edit" data-k="${k}" aria-label="Edit">${ic('pencil-simple-line')}</button></div>
    ${LANG_NAMES.map((L,j)=>{const v=(ed[k]&&ed[k][L[0]])||p[j+1],chk=j>0&&!(ed[k]&&ed[k][L[0]]);return `<div class="between" style="gap:10px"><span class="small muted" style="flex:none">${L[1]}${chk?' · <span style="color:var(--warn,#b7791f)">Check me</span>':''}</span><span dir="rtl" lang="${L[0]}" style="font-size:1.15rem;text-align:right">${esc(v)}</span></div>`}).join('')}
    <p class="small muted"><strong>When:</strong> ${esc(p[4])}</p></div>`).join('')}
  <div class="card stack--s stack"><h3>Selling your languages</h3>${SELL.map(x=>`<p class="small">${esc(x)}</p>`).join('')}
    <p class="small muted"><strong>STAR outline:</strong> Situation (a customer who spoke little English) · Task (help them) · Action (you switched to their language and explained) · Result (problem solved, customer thanked you).</p></div>`}
ACT['lang-edit']=el=>{const k=+el.dataset.k,p=LANG_PH[k],ed=(S.langEdit||{})[k]||{};
  sheet(`${sheetHead('Edit: '+p[0])}<div class="stack" id="lang-form" data-k="${k}">${LANG_NAMES.map((L,j)=>`<div class="field"><label for="le-${L[0]}">${L[1]}</label><input id="le-${L[0]}" class="input" dir="rtl" lang="${L[0]}" value="${esc(ed[L[0]]||p[j+1])}"></div>`).join('')}
    <button class="btn btn--full" data-act="lang-save">${ic('check')}Save</button></div>`)};
ACT['lang-save']=()=>{const f=$('#lang-form');if(!f)return;const k=f.dataset.k,p=LANG_PH[+k];S.langEdit=S.langEdit||{};const o={};
  LANG_NAMES.forEach((L,j)=>{const v=$('#le-'+L[0]).value.trim();if(v&&v!==p[j+1])o[L[0]]=v});S.langEdit[k]=Object.keys(o).length?o:undefined;
  if(!S.langEdit[k]){delete S.langEdit[k]}save();closeSheet();render();toast('Saved')};

/* ---------- Assessment day practice ---------- */
const GD_TASKS=[
 {t:'Desert island',d:'Your plane has landed safely on a desert island. You can take only 5 of these 12 items: water, knife, mirror, rope, first aid kit, blanket, matches, radio, chocolate, map, torch, plastic sheet. Agree as a group which 5 and why.'},
 {t:'Plan a crew event',d:'Your airline wants a one-day team event for 40 cabin crew from 25 countries, with a budget of AED 10,000. Agree on the activity, the food and how to include everyone.'},
 {t:'Improve the passenger experience',d:'Passengers on short flights complain that the service feels rushed. Agree on three practical changes the crew could make without extra cost.'},
 {t:'Choose the next destination',d:'The airline can open one new route: Baku, Nairobi or Almaty. Agree which one and give three reasons.'},
 {t:'Rank the qualities',d:'Rank these qualities for cabin crew from most to least important: patience, teamwork, appearance, languages, calm under pressure, sales skills, punctuality.'}];
const GD_PHRASES=[['Starting','Shall we start by sharing our first ideas?','Can I suggest we use five minutes for ideas and five for a decision?'],
 ['Joining in','Can I add something here?','I’d like to build on what Ahmed said.'],['Including others','What do you think, Sara?','We haven’t heard from everyone yet. Maria?'],
 ['Disagreeing politely','I see your point, but I wonder if…','That’s a good idea. Another option could be…'],['Summing up','So, to sum up, we agree on…','We have two minutes left. Shall we decide?']];
const GD_CHECK=['I spoke in the first two minutes','I invited a quieter person to speak','I disagreed politely at least once','I kept an eye on the time','I helped sum up at the end','I did not interrupt anyone'];
const ROLE=[
 {t:'The cold meal',s:'A passenger says angrily: “This meal is cold. This is unacceptable!”',m:'I’m so sorry, sir. You’re right, it should be hot. Let me take it back and bring you a fresh, hot one right away. Is there anything I can get you to drink while you wait?',c:['Apologised first','Agreed with the feeling','Offered a quick solution','Offered something extra','Calm, warm tone']},
 {t:'The seat swap',s:'A family is separated and asks you to move another passenger so they can sit together.',m:'I understand you’d like to sit together. Let me see what I can do. I’ll ask nearby passengers if anyone is happy to swap, but I can’t ask anyone to move against their wishes. Please take your seats for now and I’ll come back to you after take-off.',c:['Showed understanding','Did not promise what you can’t do','Explained the limit politely','Gave a plan and time','Followed up']},
 {t:'The nervous flyer',s:'A young woman is crying during turbulence and gripping the armrest.',m:'Hello, my name is Khalifa. I can see you’re nervous, and that’s completely normal. These bumps are like a car on a rough road; the aircraft is built for this. Let’s breathe slowly together. I’ll stay with you for a moment and check on you again soon.',c:['Introduced yourself','Showed empathy','Explained simply','Gave something to do (breathing)','Promised to check back']},
 {t:'The lost passport',s:'Just before landing, a passenger says he cannot find his passport.',m:'Please don’t worry, let’s look together. When did you last see it? Let’s check your seat pocket, under the seat and your bags. If we can’t find it before landing, I’ll inform the senior crew so ground staff can help you at arrival.',c:['Reassured','Asked useful questions','Searched step by step','Planned the next step','Involved the senior crew if needed']},
 {t:'Too much alcohol',s:'A passenger asks for his fourth whisky and is getting loud.',m:'I’m afraid I’m not able to serve any more alcohol at the moment, sir. May I bring you a coffee or some water and a snack instead? We’ll be landing in about an hour.',c:['Refused politely with “I’m afraid”','Did not lecture or accuse','Offered an alternative','Stayed calm and friendly','Would inform senior crew if it continues']},
 {t:'The sick child',s:'A mother calls you because her 4-year-old has a high temperature and is very sleepy.',m:'Thank you for calling me. Is your child allergic to anything, and has she taken any medicine today? I’ll inform the senior crew straight away and bring water and a cool cloth. We may ask if there is a doctor on board. I’ll stay close by.',c:['Acted quickly','Asked medical questions','Informed senior crew','Gave practical help','Stayed close and calm']},
 {t:'The blocked aisle',s:'During boarding, a passenger leaves a large bag in the aisle and says there is no space.',m:'Let me help you with that. The lockers here are full, but I’ll find a space a few rows back. For everyone’s safety, the aisle needs to stay clear. Please take your seat, and I’ll tell you where your bag is.',c:['Offered help','Gave the safety reason','Found a solution','Kept the boarding moving','Told the passenger where the bag is']},
 {t:'Missed connection',s:'The flight is 90 minutes late. A passenger shouts that he will miss his connection.',m:'I completely understand how stressful this is. I’ll let the senior crew know your connecting flight number, and they’ll inform ground staff so someone can help you as soon as we land. May I have your connecting flight details?',c:['Showed empathy','Did not blame anyone','Took action','Asked for details','Explained what will happen next']},
 {t:'Refusing to sit',s:'The seat belt sign is on for landing, and a passenger stands to get his bag.',m:'Excuse me, sir. For your safety, I need you to take your seat and fasten your seat belt now, please. We’ll be on the ground in a few minutes and you can collect your bag then.',c:['Firm and polite','Gave the safety reason','Clear instruction','Said when it will be possible','Did not argue']},
 {t:'The complaint about a crew member',s:'A passenger says another crew member was rude to her.',m:'I’m really sorry to hear that, and thank you for telling me. Could you tell me what happened? I’ll pass this to the senior crew, and they’ll make sure it is looked into. Is there anything I can do for you right now?',c:['Apologised and thanked','Listened without defending','Asked for details','Reported to senior crew','Offered help now']}];
function assessView(){const a=U.vid.as||'pitch';
  const tabs=seg([['pitch','About me'],['gd','Group task'],['rp','Role-play']],a,'as-tab');let b='';
  if(a==='pitch')b=`<div class="card stack--s stack"><h3>“Tell us about yourself”</h3><p class="small muted"><strong>When:</strong> the first question at almost every open day and interview. You have about 60 seconds.</p>
    <ol class="steps"><li><span><strong>Who you are:</strong> name, where you are from, what you study or do.</span></li><li><span><strong>Your strengths:</strong> 2 qualities with a quick proof, for example your languages or customer service.</span></li>
    <li><span><strong>Why cabin crew:</strong> one honest, positive reason.</span></li><li><span><strong>Why this airline:</strong> one specific fact about them.</span></li></ol>
    <p class="small"><strong>Example:</strong> “My name is Khalifa. I’m finishing a bachelor’s degree in economics in the UAE. I speak four languages, English, Arabic, Urdu and Pashto, and I love helping people feel comfortable. I want to be cabin crew because I enjoy meeting people from different cultures, and I’d like to join Air Arabia because it connects the UAE with so many cities across the region.”</p>
    <div class="cluster"><button class="btn btn--soft btn--s" data-act="cab-rec" data-i="pitch" id="cabrec-pitch">${ic('microphone')}Record my pitch</button></div><div id="cabplay-pitch"></div>
    <p class="small muted">Aim for 45 to 60 seconds, smile, and look at the camera on the real day. For a full video answer, use the Today tab.</p></div>`;
  if(a==='gd'){const T=GD_TASKS[U.vid.gd||0];b=`<div class="card stack--s stack"><div class="between"><h3>${esc(T.t)}</h3><span class="chip chip--soft num">${(U.vid.gd||0)+1} of ${GD_TASKS.length}</span></div><p>${esc(T.d)}</p>
    <p class="small muted"><strong>When:</strong> group tasks happen at most open days. Recruiters watch how you work with others more than the answer you choose.</p>
    <div class="cluster"><button class="btn btn--soft btn--s" data-act="gd-next">${ic('arrows-clockwise')}Another task</button><button class="btn btn--s" data-act="gd-timer" id="gd-timer">${ic('timer')}Start 10-minute timer</button></div></div>
    <div class="card stack--s stack"><h3>Phrases to use</h3>${GD_PHRASES.map(p=>`<p class="small"><strong>${esc(p[0])}:</strong> “${esc(p[1])}” · “${esc(p[2])}”</p>`).join('')}</div>
    <div class="card stack--s stack"><h3>After the task: self-check</h3>${GD_CHECK.map((c,i)=>`<button class="switch" role="switch" aria-checked="false" data-act="as-tick"><span>${esc(c)}</span><i></i></button>`).join('')}
    <p class="small muted">Practise with friends or family as the group. Even explaining your choice out loud to yourself helps.</p></div>`}
  if(a==='rp')b=`<div class="card card--pad0 list">${ROLE.map((r,i)=>`<button class="row" data-act="rp-open" data-i="${i}"><span class="row__ic num" style="font-weight:700">${i+1}</span><span class="grow"><span class="row__t">${esc(r.t)}</span><span class="row__s" style="display:block">${esc(r.s)}</span></span>${ic('caret-right')}</button>`).join('')}</div>
    <p class="small muted"><strong>When:</strong> role-plays are common at assessment days. Recruiters play the passenger and watch your words, tone and calm.</p>`;
  return `<div class="stack">${tabs}${b}</div>`;
}
ACT['as-tab']=el=>{U.vid.as=el.dataset.v;render()};
ACT['as-tick']=el=>el.setAttribute('aria-checked',el.getAttribute('aria-checked')!=='true');
ACT['gd-next']=()=>{U.vid.gd=((U.vid.gd||0)+1)%GD_TASKS.length;clearInterval(U.vid.gdIv);render()};
ACT['gd-timer']=el=>{clearInterval(U.vid.gdIv);let left=600;const tick=()=>{const b=$('#gd-timer');if(!b){clearInterval(U.vid.gdIv);return}
  b.innerHTML=ic('timer')+(left>0?Math.floor(left/60)+':'+String(left%60).padStart(2,'0')+' left':'Time is up: sum up!');if(left--<=0)clearInterval(U.vid.gdIv)};tick();U.vid.gdIv=setInterval(tick,1000)};
ACT['rp-open']=el=>{const i=+el.dataset.i,r=ROLE[i];
  sheet(`${sheetHead(r.t)}<div class="stack"><div class="card card--soft"><p><strong>The situation:</strong> ${esc(r.s)}</p></div>
    <p class="small muted">Say your answer out loud as if the passenger is in front of you. Then compare with the model answer.</p>
    <div class="cluster"><button class="btn btn--s" data-act="cab-rec" data-i="rp${i}" id="cabrec-rp${i}">${ic('microphone')}Record my answer</button></div><div id="cabplay-rp${i}"></div>
    <details class="acc"><summary>${ic('eye')}Show the model answer${ic('caret-right','caret')}</summary><div class="acc__b"><p>${esc(r.m)}</p></div></details>
    <div class="stack--s stack"><h3>Did you…</h3>${r.c.map(c=>`<button class="switch" role="switch" aria-checked="false" data-act="as-tick"><span>${esc(c)}</span><i></i></button>`).join('')}</div></div>`)};

(function(){const base=closeSheet;closeSheet=function(){if(typeof CabRec!=='undefined'&&CabRec.mr){try{CabRec.mr.stop()}catch(e){}}clearInterval(U.vid&&U.vid.gdIv);return base.apply(this,arguments)}})();
