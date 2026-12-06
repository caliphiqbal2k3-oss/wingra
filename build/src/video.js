/* ---------- D. Video interview: one new question a day, record, review, keep, compare ---------- */
const VLVL=[null,
 {n:'Warm-up',secs:40,tips:['Smile before you start to speak.','Look into the camera lens, not at the screen.','Speak slowly. Short, correct sentences beat long ones.']},
 {n:'Motivation',secs:60,tips:['Give a reason, then a real example.','Do not talk about free travel. Talk about people, safety and service.','Finish with one strong sentence.']},
 {n:'About you',secs:60,tips:['Be honest. These questions check the job requirements.','Keep your shoulders back and your hands relaxed.','Answer the question first, then explain.']},
 {n:'Real stories',secs:90,tips:['Use STAR: Situation, Task, Action, Result.','Say “I”, not “we”.','End with the result and what you learned.']},
 {n:'On board',secs:90,tips:['Safety first, then service.','Keep your voice calm and polite.','Say when you would tell the senior crew.']},
 {n:'Final interview',secs:120,tips:['Dress as you would on the real day.','Keep each answer under two minutes.','End with a smile and a thank-you.']}];
const VQ=[
[1,'What is your name, and where are you from?',['Say your full name clearly','Say your country and the city you live in now','Add one thing you like about your city']],
[1,'Introduce yourself in 30 seconds.',['Your name and what you study','One job, activity or skill','Why you are here today']],
[1,'What is your dream?',['Name the dream in one sentence','Say why it matters to you','Say what you are doing now to reach it']],
[1,'Describe the city you live in.',['Where it is and what it is known for','One place you like there','Why it is a good place to live']],
[1,'What do you study, and why did you choose it?',['Your subject and university','The reason you chose it','One skill it gave you']],
[1,'What do you like to do in your free time?',['Two activities','How often you do them','What they say about you']],
[1,'Describe your daily routine.',['Morning, afternoon and evening','Use the present simple: I wake up, I study','One thing you never miss']],
[1,'Which languages do you speak, and how did you learn them?',['Each language and your level','Where you learned it','How languages help in a cabin']],
[1,'What are you proud of?',['One real achievement','What you did to get there','How it made you feel']],
[1,'How did you get here today?',['Answer simply and with a smile','Add a small detail about the trip','Keep it short. This is an ice-breaker']],
[2,'Why do you want to be cabin crew?',['People, safety and service','A real example from your life','What you will bring to the airline']],
[2,'What do you know about the job of cabin crew?',['Safety is the first duty','Service and care for every passenger','Teamwork and irregular hours']],
[2,'What are your strengths?',['Name two strengths','Give a short example for each','Link them to cabin crew work']],
[2,'What is your weakness?',['Choose a real, small weakness','Say what you do to improve it','End with your progress']],
[2,'Why should we hire you?',['Your best three qualities','Proof from work or university','Your wish to learn and grow']],
[2,'Where do you see yourself in five years?',['Still with the airline','Growing: senior crew, trainer or purser','Learning along the way']],
[2,'Why do you want to work for Air Arabia?',['Based in Sharjah, the first low-cost airline in the region','It welcomes fresh graduates','You enjoy service and selling']],
[2,'Why do you want to work for Etihad?',['The national airline, based in Abu Dhabi','Known for hospitality and a multicultural crew','What you admire and what you bring']],
[2,'Why do you want to work for Emirates?',['Dubai hub, A380 and Boeing 777 fleet','Its standard of service and training','How you fit that standard']],
[2,'Why do you want to work for flydubai?',['Dubai-based, Boeing 737 fleet, many short routes','A fast-growing airline','Your customer service experience']],
[2,'What do you know about our airline? Choose one airline and answer.',['Hub and fleet','A leader or the founding year','One recent fact from the news']],
[2,'What does good customer service mean to you?',['Listening first','Solving the problem politely and fast','A short example']],
[3,'How will you handle living away from your family?',['Be honest about missing them','How you stay in touch','Why you are ready to be independent']],
[3,'Are you comfortable working nights, weekends and holidays?',['A clear yes','Show you understand the roster','How you look after your rest and health']],
[3,'Are you willing to serve alcohol on board?',['Answer directly and honestly','It is part of the service role','You stay professional and respectful']],
[3,'Can you swim? Tell me about it.',['Answer honestly','Where and how you learned or practise','Why it matters for safety']],
[3,'What does teamwork mean to you?',['One clear idea of teamwork','An example from a team you were in','Why it matters on an aircraft']],
[3,'Describe yourself in three words, and explain each one.',['Three positive, true words','One short proof for each','Keep the same order']],
[3,'What would your friends say about you?',['Two or three qualities','A small story that shows one of them','Stay modest and warm']],
[3,'Which destination would you like to fly to, and why?',['Name the place','Two reasons','Link it to meeting people or culture']],
[3,'Which celebrity would you like to meet on board, and why?',['Name the person','Why you respect them','How you would treat them: like every passenger']],
[3,'What do you do when you feel stressed?',['Stay calm: breathe, plan, act','One healthy habit','An example of staying calm']],
[3,'Tell me about a person you admire.',['Who the person is','What they did','What you learned from them']],
[3,'What did your studies teach you that will help you as cabin crew?',['One or two skills, such as communication','How you used them','How they fit the cabin']],
[4,'Tell me about a time you dealt with an angry customer.',['Situation and task in two sentences','What you did: listened, apologised, solved it','The result and what you learned']],
[4,'Tell me about a time you went above and beyond for someone.',['What the person needed','The extra step you took','How it ended']],
[4,'Tell me about a time you worked with a difficult person in a team.',['The situation, without blaming','What you did to work together','The result for the team']],
[4,'Tell me about a time you made a mistake. How did you fix it?',['The mistake, said honestly','How you fixed it','What you do differently now']],
[4,'Tell me about a time you worked with people from another culture.',['Who and where','What was different, and how you adapted','What you learned']],
[4,'Tell me about a time you followed a rule that was not popular.',['The rule and why people disliked it','Why you followed it','The result']],
[4,'Tell me about a time you worked under pressure.',['What the pressure was','How you organised yourself','The result']],
[4,'Tell me about a time you learned something quickly.',['What you had to learn, and how fast','How you learned it','How you used it']],
[4,'Tell me about a time you led a group.',['The group and the goal','What you did as leader','The result']],
[4,'Tell me about a time someone criticised your work.',['What was said','How you reacted and listened','What you changed']],
[4,'Tell me about a time you helped someone you did not know.',['Who needed help','What you did','How they reacted']],
[4,'Tell me about a time you had to say no to someone.',['Why you had to say no','How you said it politely','What you offered instead']],
[5,'A passenger asks for a product from a higher cabin. What do you do?',['Stay polite and explain kindly','Offer the best choice in this cabin','Tell the senior crew']],
[5,'A passenger refuses to fasten the seat belt during turbulence. What do you do?',['Safety first: explain calmly why','Repeat firmly and politely','Tell the senior crew']],
[5,'A passenger tells you they feel sick. What do you do?',['Ask simple questions and stay calm','Reassure them and bring water','Call the senior crew and follow the medical steps']],
[5,'A passenger has drunk too much alcohol and is rude. What do you do?',['Stay calm and polite','Stop serving alcohol, offer water and food','Tell the senior crew and the captain']],
[5,'Two passengers argue about a seat. What do you do?',['Stay calm and listen to both','Check both boarding passes','Find a fair solution']],
[5,'A passenger complains loudly about baggage fees. What do you do?',['Show that you understand','Explain the fare rules clearly','Stay positive and offer what you can']],
[5,'A baby is crying and other passengers complain. What do you do?',['Help the parent first','Offer the other passengers earplugs or another seat','Stay kind to everyone']],
[5,'The meal a passenger wants has run out. What do you do?',['Apologise sincerely','Offer the other choices','Check if anything else is possible']],
[5,'A passenger is very afraid of flying. What do you do?',['Speak calmly and listen','Explain what is normal, such as turbulence','Check on them during the flight']],
[5,'You smell smoke near the lavatory. What do you do?',['Act at once: safety first','Tell the senior crew and the captain','Follow the fire procedure with your team']],
[5,'A colleague is rude to a passenger. What do you do?',['Help the passenger first','Speak to your colleague in private','Tell the senior crew if it continues']],
[5,'The flight is delayed for two hours and passengers are angry. What do you do?',['Give clear, honest information','Offer water and stay visible','Help people with connecting flights']],
[5,'A passenger asks you for a free upgrade. What do you do?',['Stay friendly','Explain that upgrades follow airline rules','Offer comfort in their own cabin']],
[5,'A passenger speaks no English or Arabic and needs help. What do you do?',['Use simple words, gestures and pictures','Ask a colleague or passenger who speaks the language','Stay patient and smile']],
[6,'Read this announcement aloud, slowly and clearly: “Ladies and gentlemen, welcome on board. Please fasten your seat belt, put your seat back upright and stow your tray table. We wish you a pleasant flight.”',['Slow and clear, with pauses','Smile while you read','Look up at the camera at the end of each sentence']],
[6,'Sell me a bottle of water in one minute.',['Ask what the customer needs','Name two benefits','Close the sale politely']],
[6,'Why should we choose you and not the other candidates here today?',['Do not criticise others','Your strongest proof','Your attitude to learning']],
[6,'Tell me about a time you failed. What did you learn?',['A real failure','What you learned','How you changed after it']],
[6,'What will be the hardest part of this job for you?',['An honest answer','How you are preparing for it','Why you still want the job']],
[6,'What will you do in your first week of training to do well?',['Listen, take notes, ask questions','Study the safety manual every evening','Support your classmates']],
[6,'If you do not get this job, what will you do?',['Stay positive','Improve the weak point and get more experience','Apply again']],
[6,'Do you have any questions for us? Ask two good questions.',['Ask about training or growth','Ask about what makes crew successful','Do not ask about salary or days off first']],
[6,'Describe the perfect cabin crew member.',['Safe, calm and caring','A team player with clear communication','Say how you are working to be that person']],
[6,'Mock final interview. Answer all three in one video: Tell me about yourself. Why this airline? Describe a time you gave excellent service.',['About one minute for each answer','Use STAR for the story','Smile, sit straight, look at the camera']]
].map(x=>({lvl:x[0],q:x[1],pts:x[2]}));
const RUB=[['content','Answer','Did I answer the question, with a reason or an example?'],['english','English','Were my grammar and words correct?'],['voice','Voice','Was I clear, not too fast, and loud enough?'],
  ['smile','Smile','Did I smile and look friendly?'],['eye','Eye contact','Did I look at the camera?'],['posture','Posture and hands','Did I sit straight, with calm hands?'],['look','Grooming and background','Neat hair and clothes, plain background, light on my face?']];
const EFIX=[[/\bi am agree\b/i,'I agree'],[/\b(he|she|it) (don't|do not|dont)\b/i,'he / she doesn’t'],[/\bmore better\b/i,'better'],[/\binformations\b/i,'information'],[/\bmany experiences in\b/i,'a lot of experience in'],
  [/\bi have \w+ years old\b/i,'I am … years old'],[/\bexplain(ed)? (me|you|him|her|us|them)\b/i,'explain … to me'],[/\bdiscuss(ed)? about\b/i,'discuss (without “about”)'],[/\bpeoples\b/i,'people'],[/\badvices\b/i,'advice'],
  [/\bdidn'?t (went|saw|came|took|got|gave|made)\b/i,'didn’t go / see / come …'],[/\bcan able to\b/i,'can'],[/\bmyself \w+/i,'My name is …'],[/\b(he|she) have\b/i,'he / she has'],[/\binteresting in\b/i,'interested in'],
  [/\bmarried with\b/i,'married to'],[/\bi am belong\w* (to|from)\b/i,'I am from …'],[/\bsince (\d+|two|three|four|five|six|seven|eight|nine|ten) (years|months|weeks)\b/i,'for … years / months'],[/\bpassed out from\b/i,'graduated from'],
  [/\bgive (an |my |the )?exam\b/i,'take an exam'],[/\bcabin crews\b/i,'cabin crew (no -s)'],[/\bstaffs\b/i,'staff'],[/\bluggages\b/i,'luggage'],[/\bi am (very )?exciting\b/i,'I am excited'],[/\bdid you (went|saw|came|took)\b/i,'did you go / see …'],
  [/\b(i|we|they|you) was\b/i,'I was / we were'],[/\bdoes(n't)? (has|goes|works|likes|wants)\b/i,'does have / go / work …'],[/\bthanks god\b/i,'thank God'],[/\bi want to became\b/i,'I want to become'],[/\bfor to (be|get|make|help)\b/i,'to be / to get …']];
const vidDays=()=>new Set(S.vid.map(v=>v.d));
function todayQi(){const d=vidDays();d.delete(dkey());return d.size%VQ.length}
function curQ(){const i=U.vid.qi!=null?U.vid.qi:todayQi();return Object.assign({i},VQ[i])}
function missedDays(){if(!S.vid.length)return 0;const d=vidDays();let n=0;const c=dparse(S.vid[0].d),t=dparse(dkey());c.setDate(c.getDate()+1);while(c<t){if(!d.has(dkey(c)))n++;c.setDate(c.getDate()+1)}return n}
function vidPct(v){const vals=RUB.map(r=>v.ai&&v.ai[r[0]]!=null?v.ai[r[0]]:v.self[r[0]]).filter(x=>x!=null);return vals.length?Math.round(avg(vals)/5*100):null}
function dataBlob(u){const p=u.split(','),b=atob(p[1]),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return new Blob([a],{type:(p[0].match(/:(.*?);/)||[0,'image/jpeg'])[1]})}
function grab(v,w){w=w||320;const h=Math.round(w*(v.videoHeight||240)/(v.videoWidth||320))||240,c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(v,0,0,w,h);return c.toDataURL('image/jpeg',.62)}
function shrink(u,w){return new Promise(res=>{const im=new Image();im.onload=()=>{try{const c=document.createElement('canvas');c.width=w;c.height=Math.round(w*im.height/im.width);c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.5))}catch(e){res('')}};im.onerror=()=>res('');im.src=u})}
function fileFrames(url){return new Promise(res=>{
  const v=document.createElement('video'),out=[];let d=0,fin=false;const done=()=>{if(fin)return;fin=true;clearTimeout(to);res({frames:out,dur:d})},to=setTimeout(done,14000);
  v.muted=true;v.playsInline=true;v.preload='auto';
  const seek=t=>new Promise((ok,no)=>{const s=setTimeout(no,2500);v.onseeked=()=>{clearTimeout(s);ok()};try{v.currentTime=t}catch(e){no()}});
  v.onloadedmetadata=async()=>{d=isFinite(v.duration)?v.duration:0;if(!d)return done();for(let i=0;i<6;i++){try{await seek(d*(i+.5)/6);out.push(grab(v))}catch(e){break}}done()};
  v.onerror=done;v.src=url})}
const Rec={busy:false,stage:null,stream:null,mr:null,chunks:[],t0:0,iv:null,fiv:null,frames:[],ac:null,an:null,buf:null,lv:[],sr:null,said:'',blob:null,url:null,dur:0,max:0,q:null,self:{},ai:null,live:false,
  can(){return !!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder)},
  area(){return $('#recarea')},
  async open(){
    this.q=curQ();this.self={};this.ai=null;this.said='';
    if(!this.can())return this.fallback('This browser cannot record inside the page.');
    try{this.stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:640},height:{ideal:480},frameRate:{ideal:24}},audio:{echoCancellation:true,noiseSuppression:true}})}
    catch(e){return this.fallback(e&&e.name==='NotFoundError'?'No camera was found.':'The camera is blocked in this view.')}
    this.busy=true;this.stage='preview';const L=VLVL[this.q.lvl];this.max=Math.min(300,Math.round(L.secs*2.5));
    this.area().innerHTML=`<div class="stage" id="stage"><video id="cam" class="mirror" autoplay playsinline muted></video>
      <div class="stage__hud"><span class="recpill hide" id="recpill"><i></i><span id="rectime">0:00</span></span><span></span><span class="meter" aria-hidden="true"><i id="meter"></i></span></div>
      <span class="stage__count hide" id="count"></span><div class="stage__q">${esc(this.q.q)}</div></div>
      <div class="stack center" style="align-items:center"><button class="recbtn" id="recbtn" data-act="rec-toggle" aria-label="Start or stop recording"><i></i></button>
      <p class="small muted" id="rechint">Check your light and your smile, then tap to start. Aim for about ${L.secs} seconds.</p>
      <button class="btn btn--ghost btn--s" data-act="rec-close">Close camera</button></div>`;
    const v=$('#cam');v.srcObject=this.stream;v.play().catch(()=>{});
    try{const AC=window.AudioContext||window.webkitAudioContext;this.ac=new AC();const src=this.ac.createMediaStreamSource(this.stream);this.an=this.ac.createAnalyser();this.an.fftSize=1024;src.connect(this.an);this.buf=new Uint8Array(this.an.fftSize)}catch(e){this.an=null}
    clearInterval(this.iv);this.iv=setInterval(()=>this.tick(),100);
    this.area().scrollIntoView({block:'start',behavior:'smooth'});
  },
  level(){if(!this.an)return 0;this.an.getByteTimeDomainData(this.buf);let s=0;for(let i=0;i<this.buf.length;i++){const x=(this.buf[i]-128)/128;s+=x*x}return Math.sqrt(s/this.buf.length)},
  tick(){const l=this.level(),m=$('#meter');if(m)m.style.height=Math.min(100,l*420)+'%';
    if(this.stage==='rec'){this.lv.push(l);const s=(Date.now()-this.t0)/1000,t=$('#rectime');if(t)t.textContent=mmss(s);if(s>=this.max)this.stop()}},
  fallback(why){
    this.busy=false;this.stage=null;
    this.area().innerHTML=`<div class="card stack"><div class="note note--warn">${ic('warning')}<span>${esc(why)} You can still record with your phone’s own camera. The video comes back here for review.</span></div>
      <label class="btn btn--full" for="vfile-cam">${ic('camera')}Record with my camera</label>
      <label class="btn btn--soft btn--full" for="vfile-any">${ic('upload-simple')}Choose a video I already recorded</label>
      <input type="file" id="vfile-cam" accept="video/*" capture="user" class="hide" data-change="vid-file">
      <input type="file" id="vfile-any" accept="video/*" class="hide" data-change="vid-file">
      <p class="small muted">Keep the clip short: about ${VLVL[this.q.lvl].secs} seconds. Hold the phone upright at eye level.</p></div>`;
  },
  start(){
    if(this.stage!=='preview')return;this.stage='count';const c=$('#count'),hint=$('#rechint');let n=3;c.classList.remove('hide');c.textContent=n;if(hint)hint.textContent='Get ready. Smile.';
    const cd=setInterval(()=>{n--;if(this.stage!=='count'){clearInterval(cd);return}if(n>0){c.textContent=n}else{clearInterval(cd);c.classList.add('hide');this.begin()}},800);
  },
  begin(){
    const types=['video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm','video/mp4'];this.mime=types.find(t=>{try{return MediaRecorder.isTypeSupported(t)}catch(e){return false}})||'';
    try{this.mr=new MediaRecorder(this.stream,Object.assign({videoBitsPerSecond:900000,audioBitsPerSecond:64000},this.mime?{mimeType:this.mime}:{}))}catch(e){try{this.mr=new MediaRecorder(this.stream)}catch(e2){this.close();return this.fallback('Recording could not start in this browser.')}}
    this.chunks=[];this.frames=[];this.lv=[];this.said='';this.live=true;
    this.mr.ondataavailable=e=>{if(e.data&&e.data.size)this.chunks.push(e.data)};this.mr.onstop=()=>this.finish();
    this.mr.start(1000);this.t0=Date.now();this.stage='rec';
    $('#recpill').classList.remove('hide');$('#recbtn').classList.add('on');const h=$('#rechint');if(h)h.textContent='Recording. Tap the square to stop.';
    const every=Math.max(2500,VLVL[this.q.lvl].secs*1000/6);const snap=()=>{const v=$('#cam');if(v&&v.videoWidth&&this.stage==='rec'){try{this.frames.push(grab(v))}catch(e){}if(this.frames.length>14)this.frames=this.frames.filter((_,i)=>i%2===0)}};
    setTimeout(snap,900);clearInterval(this.fiv);this.fiv=setInterval(snap,every);
    const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(SR&&window.matchMedia('(pointer:fine)').matches){try{const sr=this.sr=new SR();sr.lang='en-US';sr.continuous=true;sr.interimResults=false;
      sr.onresult=e=>{for(let i=e.resultIndex;i<e.results.length;i++)if(e.results[i].isFinal)this.said+=e.results[i][0].transcript+' '};
      sr.onerror=()=>{};sr.onend=()=>{if(this.stage==='rec'&&this.sr===sr){try{sr.start()}catch(e){}}};sr.start()}catch(e){this.sr=null}}
  },
  stop(){if(this.stage!=='rec')return;this.stage='stopping';this.dur=(Date.now()-this.t0)/1000;clearInterval(this.fiv);
    try{this.sr&&this.sr.stop()}catch(e){}this.sr=null;try{this.mr.stop()}catch(e){this.finish()}},
  halt(){clearInterval(this.iv);clearInterval(this.fiv);try{this.sr&&this.sr.abort()}catch(e){}this.sr=null;
    if(this.stream){this.stream.getTracks().forEach(t=>{try{t.stop()}catch(e){}});this.stream=null}
    if(this.ac){try{this.ac.close()}catch(e){}this.ac=null;this.an=null}},
  finish(){this.halt();this.blob=new Blob(this.chunks,{type:(this.mime||'video/webm').split(';')[0]});this.chunks=[];this.review()},
  async fromFile(f){
    if(!f)return;this.q=curQ();this.self={};this.ai=null;this.said='';this.live=false;this.lv=[];this.busy=true;this.blob=f;
    if(this.url)URL.revokeObjectURL(this.url);this.url=URL.createObjectURL(f);
    this.area().innerHTML=`<div class="card center">${ic('spinner-gap','spin')} <span>Reading your video…</span></div>`;
    const r=await fileFrames(this.url);this.frames=r.frames;this.dur=r.dur;this.review(true);
  },
  metrics(){
    const m={dur:Math.round(this.dur)};
    if(this.lv.length>20){const sorted=this.lv.slice().sort((a,b)=>a-b),floor=sorted[Math.floor(sorted.length*.1)],thr=Math.max(.012,floor*2.2);let sp=0,run=0,mx=0;
      this.lv.forEach(x=>{if(x>thr){sp++;run=0}else{run++;if(run>mx)mx=run}});m.speak=Math.round(sp/this.lv.length*100);m.pause=+(mx/10).toFixed(1);m.loud=+avg(this.lv).toFixed(3)}
    return m;
  },
  review(fromFile){
    this.stage='review';if(!fromFile){if(this.url)URL.revokeObjectURL(this.url);this.url=URL.createObjectURL(this.blob)}
    const L=VLVL[this.q.lvl],m=this.m=this.metrics(),chips=[];
    if(m.dur)chips.push(`<span class="chip chip--${m.dur<L.secs*.5?'warn':m.dur>L.secs*2?'warn':'good'} num">${ic('clock')}${mmss(m.dur)} · target ${mmss(L.secs)}</span>`);
    if(m.speak!=null){chips.push(`<span class="chip chip--${m.speak>=55?'good':'warn'} num">${ic('waveform')}Speaking ${m.speak}% of the time</span>`);chips.push(`<span class="chip chip--${m.pause<=3?'good':'warn'} num">${ic('hourglass-medium')}Longest pause ${m.pause}s</span>`);
      if(m.loud<.02)chips.push(`<span class="chip chip--warn">${ic('speaker-high')}Voice is quiet</span>`)}
    this.area().innerHTML=`<div class="stage" style="aspect-ratio:auto;max-height:none"><video id="play" controls playsinline src="${this.url}" style="object-fit:contain;max-height:60vh"></video></div>
      ${chips.length?`<div class="cluster">${chips.join('')}</div>`:''}
      <div class="card stack"><div><h3>Watch it, then mark yourself</h3><p class="small muted">Be strict. 1 is weak, 3 is fine, 5 is ready for the real interview.</p></div>
        ${RUB.map(r=>`<div class="stack--s stack"><div><strong>${r[1]}</strong><br><span class="small muted">${r[2]}</span></div><div class="rate" role="group" aria-label="${r[1]}" data-k="${r[0]}">${[1,2,3,4,5].map(n=>`<button data-act="vid-rate" data-k="${r[0]}" data-n="${n}">${n}</button>`).join('')}</div></div>`).join('')}</div>
      <div class="card stack"><div class="field"><label for="said">What I said</label><textarea id="said" class="input" placeholder="Type your answer here, the way you said it.">${esc(this.said.trim())}</textarea>
        <span class="small muted">${this.said.trim()?'WINGRA wrote down what it heard. Fix any words it got wrong.':'Optional. Typing your answer lets WINGRA check your English, and it is good writing practice.'}</span></div>
        <button class="btn btn--soft" data-act="vid-check">${ic('text-aa')}Check my English</button><div id="said-out"></div></div>
      <button class="btn btn--block btn--full ai-only" data-act="vid-ai" id="vid-ai">${ic('sparkle')}Ask the AI coach</button><div id="ai-out"></div>
      <div class="field"><label for="fix">One thing I will fix tomorrow</label><textarea id="fix" class="input" style="min-height:64px" placeholder="For example: smile more at the start"></textarea></div>
      <button class="btn btn--full" data-act="vid-save">${ic('check')}Save to my videos</button>
      <button class="btn btn--ghost btn--full" data-act="rec-again">${ic('arrow-counter-clockwise')}Delete this take and record again</button>`;
    this.area().scrollIntoView({block:'start'});
  },
  close(){if(this.mr){this.mr.onstop=null;try{if(this.mr.state!=='inactive')this.mr.stop()}catch(e){}}this.halt();this.stage=null;this.busy=false;this.mr=null;if(this.url){URL.revokeObjectURL(this.url);this.url=null}this.blob=null;this.frames=[];const a=this.area();if(a)a.innerHTML=''}
};
function saidCheck(text,dur){
  const words=(text.trim().match(/[A-Za-z’']+/g)||[]),out=[];if(!words.length)return {html:'',n:0};
  const fill=(text.match(/\b(um+|uh+|erm+|you know|basically|actually)\b/gi)||[]).length,hits=[];
  EFIX.forEach(f=>{const m=text.match(f[0]);if(m)hits.push([m[0],f[1]])});
  out.push(`<span class="chip chip--soft num">${words.length} words</span>`);
  if(dur>5){const w=Math.round(words.length/(dur/60));out.push(`<span class="chip chip--${w>=95&&w<=165?'good':'warn'} num">${w} words a minute${w<95?' · a little slow':w>165?' · too fast':''}</span>`)}
  out.push(`<span class="chip chip--${fill>2?'warn':'good'} num">${fill} filler word${fill===1?'':'s'}</span>`);
  return {n:words.length,hits,html:`<div class="stack--s stack"><div class="cluster">${out.join('')}</div>${hits.length?`<ul class="review">${hits.map(h=>`<li><span class="ans" style="color:var(--bad)">${ic('x-circle')}<span>${esc(h[0])}</span></span><span class="ans" style="color:var(--good)">${ic('check-circle')}<span>${esc(h[1])}</span></span></li>`).join('')}</ul>`
    :`<p class="small muted">No common mistakes found. This check only knows the most frequent errors, so read your answer once more yourself.</p>`}</div>`};
}
function aiCard(a){
  const rows=[['content','Answer'],['english','English'],['voice','Voice'],['smile','Smile'],['eye','Eye contact'],['posture','Posture and hands'],['look','Grooming and background']].filter(r=>a[r[0]]!=null);
  return `<div class="card stack"><div class="between"><h3>AI coach</h3>${ic('sparkle')}</div>
    ${rows.map(r=>`<div class="crit"><strong>${r[1]}</strong><span class="num">${a[r[0]]} / 5</span><div class="bar"><i style="width:${a[r[0]]*20}%"></i></div>${a.notes&&a.notes[r[0]]?`<span class="small muted" style="grid-column:1/-1">${esc(a.notes[r[0]])}</span>`:''}</div>`).join('')}
    ${a.fixes&&a.fixes.length?`<div><h3>English to correct</h3><ul class="review" style="margin-top:8px">${a.fixes.map(f=>`<li><span class="ans" style="color:var(--bad)">${ic('x-circle')}<span>${esc(f[0])}</span></span><span class="ans" style="color:var(--good)">${ic('check-circle')}<span>${esc(f[1])}</span></span></li>`).join('')}</ul></div>`:''}
    ${a.top&&a.top.length?`<div><h3>Fix these first</h3><ol class="steps" style="margin-top:8px">${a.top.map(t=>`<li><span>${esc(t)}</span></li>`).join('')}</ol></div>`:''}
    ${a.good&&a.good.length?`<div class="note note--good">${ic('seal-check')}<span>${a.good.map(esc).join(' ')}</span></div>`:''}
    ${a.model?`<details class="acc" style="border:0"><summary style="padding:8px 0">${ic('lightbulb')}A model answer to learn from${ic('caret-right','caret')}</summary><div class="acc__b" style="padding:0"><p>${esc(a.model)}</p></div></details>`:''}
    <p class="small muted">${a.heard?'The coach watched and listened to your whole video.':'The coach saw still pictures and read your typed words. It could not hear your voice, so mark Voice yourself.'}</p></div>`;
}
function qCard(q){const L=VLVL[q.lvl],done=S.vid.filter(v=>v.d===dkey());
  return `<div class="card card--block stack"><div class="between"><span class="chip chip--lime">${U.vid.qi!=null?'Extra question':'Question '+(todayQi()+1)+' of '+VQ.length}</span><span class="small num" style="opacity:.75">Level ${q.lvl} of 6 · ${L.n}</span></div>
    <h2 style="font-size:24px">${esc(q.q)}</h2>
    <div><p class="small" style="opacity:.75;margin-bottom:6px">A good answer includes</p><ul class="bullets">${q.pts.map(p=>`<li>${esc(p)}</li>`).join('')}</ul></div>
    <div class="cluster"><button class="btn btn--s" data-act="vid-hear">${ic('speaker-high')}Hear the question</button><button class="btn btn--s btn--ghost" style="color:inherit;box-shadow:inset 0 0 0 1.5px currentColor" data-act="vid-other">${ic('arrows-clockwise')}Another question</button></div>
    ${done.length?`<p class="small" style="opacity:.8">${ic('check-circle')} Recorded today${vidPct(done[done.length-1])!=null?': '+vidPct(done[done.length-1])+'%':''}. You can record another take.</p>`:''}</div>`;
}
function vcard(v){return `<button class="vcard" data-act="vid-view" data-id="${v.id}"><span class="vcard__img" style="${v.thumb?`background-image:url(${v.thumb})`:''}">${v.thumb?'':ic('film-strip')}<span class="chip chip--lime vcard__day num" style="height:26px;font-size:12.5px">Day ${v.day}</span></span>
  <span class="vcard__b"><span class="between"><strong class="num">${dfmt(v.d)}</strong>${bestChip(vidPct(v))}</span><span class="small muted" style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${esc(v.q)}</span></span></button>`}
VIEWS.video=()=>{
  const m=U.vid.mode,q=curQ(),miss=missedDays(),L=VLVL[q.lvl];let body;
  if(m==='today'){
    body=`${miss?`<div class="note note--warn">${ic('calendar-check')}<span>You missed ${miss} day${miss>1?'s':''} since your first video. Record today to keep the habit.</span></div>`:''}
      ${qCard(q)}
      ${KEYCARD()}
      <div id="recarea"></div>
      <div id="recopen" class="stack"><button class="btn btn--full" data-act="rec-open">${pi('rec')}Open the camera</button>
        <div class="card stack--s stack"><h3>Before you record</h3><ul class="bullets">${L.tips.map(t=>`<li>${esc(t)}</li>`).join('')}<li>Plain wall behind you, light in front of your face, phone upright at eye level.</li><li>Quiet room, no music. Speak towards the phone, about an arm’s length away.</li><li>Keep it under 2 minutes, so the AI coach can watch and hear the whole video.</li></ul></div></div>`;
  }else if(m==='assess'){
    body=assessView();
  }else if(m==='list'){
    body=S.vid.length?`<div class="thumbs">${S.vid.slice().reverse().map(vcard).join('')}</div><p class="small muted">Videos are kept on this device, inside this browser. Clearing the browser’s data removes them.</p>`
      :`<div class="card stack center" style="align-items:center;padding:28px 16px">${ic('film-strip')}<h3>No videos yet</h3><p class="muted">Record today’s answer. It will appear here as Day 1.</p><button class="btn" data-act="vid-mode" data-v="today">Go to today’s question</button></div>`;
  }else{
    if(S.vid.length<2)body=`<div class="card stack center" style="align-items:center;padding:28px 16px">${ic('arrows-left-right')}<h3>Two videos needed</h3><p class="muted">Record on two different days. Then you can watch them side by side and see what changed.</p></div>`;
    else{const a=S.vid.find(v=>v.id===U.vid.a)||S.vid[0],b=S.vid.find(v=>v.id===U.vid.b)||S.vid[S.vid.length-1],pa=vidPct(a),pb=vidPct(b),
      opt=sel=>S.vid.map(v=>`<option value="${v.id}"${v.id===sel.id?' selected':''}>Day ${v.day} · ${dfmt(v.d)}</option>`).join(''),val=(v,k)=>v.ai&&v.ai[k]!=null?v.ai[k]:v.self[k];
      body=`<div class="grid2"><div class="field"><label for="cmp-a">Earlier</label><select id="cmp-a" class="input" data-change="cmp" data-k="a">${opt(a)}</select></div><div class="field"><label for="cmp-b">Later</label><select id="cmp-b" class="input" data-change="cmp" data-k="b">${opt(b)}</select></div></div>
      <div class="cmp"><div class="ph" id="cmp-va" style="${a.thumb?`background-image:url(${a.thumb})`:''}"></div><div class="ph" id="cmp-vb" style="${b.thumb?`background-image:url(${b.thumb})`:''}"></div></div>
      <div class="card card--${pb>=pa?'lime':'block'}"><div class="between"><div class="stat"><b>${pa==null?'–':pa+'%'}</b><span>Day ${a.day}</span></div>${ic('arrow-right')}<div class="stat"><b>${pb==null?'–':pb+'%'}</b><span>Day ${b.day}</span></div>
        <div class="stat"><b>${pa!=null&&pb!=null?(pb-pa>=0?'+':'')+(pb-pa):'–'}</b><span>change</span></div></div></div>
      <div class="tblwrap"><table class="tbl"><thead><tr><th></th><th>Day ${a.day}</th><th>Day ${b.day}</th><th>Change</th></tr></thead><tbody>${RUB.map(r=>{const x=val(a,r[0]),y=val(b,r[0]),d=x!=null&&y!=null?y-x:null;
        return `<tr><th>${r[1]}</th><td>${x==null?'–':x+' / 5'}</td><td>${y==null?'–':y+' / 5'}</td><td>${d==null?'–':`<span class="chip chip--${d>0?'good':d<0?'bad':'soft'}" style="height:26px;font-size:12.5px">${d>0?'+':''}${d}</span>`}</td></tr>`}).join('')}</tbody></table></div>
      ${a.fix||b.fix?`<div class="card stack--s stack"><h3>What you planned to fix</h3>${a.fix?`<p><strong class="num">Day ${a.day}:</strong> ${esc(a.fix)}</p>`:''}${b.fix?`<p><strong class="num">Day ${b.day}:</strong> ${esc(b.fix)}</p>`:''}</div>`:''}`}
  }
  return `<div class="wrap">${pageHero('video',`Video interview`,`One new question every day. Record yourself, watch it back, and see yourself improve.`)}
    ${seg([['today','Today','video-camera'],['list','Videos','film-strip'],['cmp','Compare','arrows-left-right'],['assess','Assess','users-three']],m,'vid-mode')}${body}</div>`;
};
AFTER.video=()=>{
  if(U.vid.mode!=='cmp'||S.vid.length<2)return;
  const a=S.vid.find(v=>v.id===U.vid.a)||S.vid[0],b=S.vid.find(v=>v.id===U.vid.b)||S.vid[S.vid.length-1];
  [[a,'cmp-va'],[b,'cmp-vb']].forEach(async p=>{if(!p[0].kept)return;const blob=await VDB.get(p[0].id),el=$('#'+p[1]);if(!blob||!el||typeof blob!=='object')return;
    const u=URL.createObjectURL(blob);U.vid.urls=(U.vid.urls||[]).concat(u);el.outerHTML=`<video id="${p[1]}" controls playsinline src="${u}"></video>`});
};
function freeUrls(){(U.vid.urls||[]).forEach(u=>URL.revokeObjectURL(u));U.vid.urls=[]}
ACT['vid-mode']=el=>{if(Rec.busy&&Rec.stage!=='review')Rec.close();else if(Rec.busy){Rec.close()}freeUrls();U.vid.mode=el.dataset.v;render()};
INP.cmp=el=>{U.vid[el.dataset.k]=el.value;freeUrls();render()};
ACT['vid-hear']=()=>{Voice.next();Voice.speak([{t:curQ().q}],{rate:.95}).then(ok=>{if(!ok&&!Voice.can)toast('This browser has no English voice here.')})};
ACT['vid-other']=()=>{const q=curQ(),r=fresh(),pool=VQ.map((x,i)=>i).filter(i=>VQ[i].lvl===q.lvl&&i!==q.i);if(Rec.busy)Rec.close();U.vid.qi=r.pick(pool);render()};
ACT['rec-open']=()=>{const o=$('#recopen');if(o)o.classList.add('hide');Voice.stop();Rec.open()};
ACT['rec-close']=()=>{Rec.close();const o=$('#recopen');if(o)o.classList.remove('hide')};
ACT['rec-toggle']=()=>{if(Rec.stage==='preview')Rec.start();else if(Rec.stage==='rec')Rec.stop()};
ACT['rec-again']=()=>{Rec.close();const o=$('#recopen');if(o)o.classList.remove('hide');$('#main').scrollTop=0};
INP['vid-file']=el=>{const f=el.files&&el.files[0];if(f)Rec.fromFile(f)};
ACT['vid-rate']=el=>{Rec.self[el.dataset.k]=+el.dataset.n;$$('button',el.parentNode).forEach(b=>b.classList.toggle('on',b===el))};
ACT['vid-check']=()=>{const t=$('#said').value;const o=$('#said-out');if(!t.trim()){toast('Type what you said first');return}o.innerHTML=saidCheck(t,Rec.dur).html};
ACT['vid-ai']=async()=>{
  if(!AI.on)return;const said=($('#said').value||'').trim(),q=Rec.q,L=VLVL[q.lvl],m=Rec.m||{};
  /* in the app the coach gets the whole video with sound; otherwise still frames and the typed answer */
  const vid=AI.video&&Rec.blob&&Rec.blob.size<=14*1048576?Rec.blob:null;
  let imgs=[];if(!vid&&Rec.frames.length&&(AI.gem||AI.imgs)){const n=Math.min(AI.gem?6:AI.imgs,6,Rec.frames.length);for(let i=0;i<n;i++)imgs.push(dataBlob(Rec.frames[Math.floor((i+.5)*Rec.frames.length/n)]))}
  if(!vid&&!imgs.length&&!said){toast('Type what you said first, so the coach has something to read.');return}
  if(AI.video&&Rec.blob&&!vid)toast('This video is too long to send whole, so the coach will look at still pictures. Keep answers under 2 minutes.');
  aiBusy('vid-ai',true);const bt=$('#vid-ai');if(bt&&vid)bt.innerHTML=ic('spinner-gap','spin')+'Watching your video…';
  const typedPart=`What the candidate said (typed by the candidate, may be empty): <<<${said.slice(0,3000)}>>>
${imgs.length?`Attached are ${imgs.length} still frames from the video, in time order. Judge only what you can see: smile and friendliness, eye contact with the camera, posture and hands, and grooming, clothes, background and light.`:'No pictures are attached, so set "smile", "eye", "posture" and "look" to null.'}
You cannot hear this video, so set "voice" to null and "said" to "".
${said?'':'There is no text of the answer, so set "content" and "english" to null.'}`;
  const videoPart=`The full video WITH SOUND is attached. Watch and listen to all of it.
1. Write down exactly what the candidate said, word for word, in "said", keeping their grammar mistakes. Write [?] for words you cannot hear.
2. Judge "voice": clear pronunciation, speed (not too fast), volume and confidence.
3. Judge "english" from what they actually said, and "content" from whether they answered the question.
4. Judge what you see: "smile" (friendly face), "eye" (looks at the camera lens), "posture" (sits or stands straight, calm hands), "look" (neat hair and clothes, plain background, good light).`;
  try{
    const d=await AI.json(`You are an experienced cabin crew recruiter and English coach for UAE airlines (Emirates, Etihad, flydubai, Air Arabia). A candidate with basic English recorded a practice video answer for a cabin crew interview. Give honest, specific and kind feedback, like a real recruiter. Do not flatter.
Interview question: "${q.q}"
A good answer includes: ${q.pts.join('; ')}.
Target length: ${L.secs} seconds. Actual length: ${m.dur||'unknown'} seconds.${m.speak!=null?` The candidate was speaking for ${m.speak}% of the time, and the longest pause was ${m.pause} seconds.`:''}
${vid?videoPart:typedPart}
Do not guess who the person is. Score each area from 1 to 5, where 5 means ready for a real airline interview. Use simple English in every note, with one short sentence per note.
Reply with only JSON: {"said":"","content":3,"english":3,"voice":3,"smile":3,"eye":3,"posture":3,"look":3,"notes":{"content":"","english":"","voice":"","smile":"","eye":"","posture":"","look":""},"fixes":[["what the candidate said","the correct English"]],"top":["the 3 most important things to fix, most important first"],"good":["1 or 2 things done well"],"model":"a model answer of 50 to 80 words in simple English"} (use null for any score you cannot judge).`,
      {modelTier:'default',images:imgs,video:vid,temp:0.2});
    if(!d||typeof d!=='object')throw {code:'invalid_json'};
    const a={notes:{}};['content','english','voice','smile','eye','posture','look'].forEach(k=>{const v=Number(d[k]);if(d[k]!=null&&v>=1&&v<=5)a[k]=Math.round(v);if(d.notes&&typeof d.notes[k]==='string')a.notes[k]=d.notes[k].slice(0,240)});
    a.fixes=Array.isArray(d.fixes)?d.fixes.filter(f=>Array.isArray(f)&&f.length>=2).slice(0,6).map(f=>[String(f[0]).slice(0,160),String(f[1]).slice(0,160)]):[];
    a.top=Array.isArray(d.top)?d.top.slice(0,3).map(x=>String(x).slice(0,200)):[];a.good=Array.isArray(d.good)?d.good.slice(0,2).map(x=>String(x).slice(0,200)):[];a.model=typeof d.model==='string'?d.model.slice(0,700):'';
    a.heard=!!vid;
    if(vid&&typeof d.said==='string'&&d.said.trim()){const t=$('#said');if(t&&!t.value.trim())t.value=d.said.trim().slice(0,2500)}
    Rec.ai=a;RUB.forEach(r=>{if(a[r[0]]!=null){if(Rec.self[r[0]]==null)Rec.self[r[0]]=a[r[0]];const g=$(`.rate[data-k="${r[0]}"]`);if(g)$$('button',g).forEach(x=>x.classList.toggle('on',+x.dataset.n===Rec.self[r[0]]))}});
    $('#ai-out').innerHTML=aiCard(a);aiBusy('vid-ai',false,'Ask the AI coach again');$('#ai-out').scrollIntoView({block:'start',behavior:'smooth'});
  }catch(e){toast(AI.msg(e));aiBusy('vid-ai',false,'Ask the AI coach')}
};
ACT['vid-save']=async el=>{
  const miss=RUB.filter(r=>Rec.self[r[0]]==null&&!(Rec.ai&&Rec.ai[r[0]]!=null));
  if(miss.length){toast('Mark yourself on: '+miss.map(r=>r[1]).join(', '));const g=$(`.rate[data-k="${miss[0][0]}"]`);if(g)g.scrollIntoView({block:'center',behavior:'smooth'});return}
  el.disabled=true;el.innerHTML=ic('spinner-gap','spin')+'Saving…';
  const id='v'+Date.now(),q=Rec.q,mb=Rec.blob?Rec.blob.size/1048576:0;let kept=false;
  if(Rec.blob&&mb<=80)kept=!!(await VDB.put(id,Rec.blob));
  const mid=Rec.frames[Math.floor(Rec.frames.length/2)],thumb=mid?await shrink(mid,150):'';
  const said=($('#said').value||'').trim().slice(0,2500),fix=($('#fix').value||'').trim().slice(0,300);
  const ai=Rec.ai?Object.assign({},Rec.ai):null;if(ai&&ai.model)ai.model=ai.model.slice(0,500);
  const v={id,t:Date.now(),d:dkey(),day:dayNo(),qi:q.i,q:q.q,lvl:q.lvl,dur:Math.round(Rec.dur),self:Object.assign({},Rec.self),ai,said,fix,m:Rec.m||{},thumb,kept,mb:+mb.toFixed(1)};
  S.vid.push(v);const p=vidPct(v);record('video',p==null?0:p,100,{id});
  Rec.close();U.vid.qi=null;U.vid.mode='list';render();if(typeof Notif!=='undefined')Notif.sync();$('#main').scrollTop=0;
  toast(kept?'Saved. Day '+v.day+' is in your videos.':'Scores saved. This video file was too large to keep in the app.');
};
ACT['vid-view']=async el=>{
  const v=S.vid.find(x=>x.id===el.dataset.id);if(!v)return;const p=vidPct(v);
  sheet(`${sheetHead('Day '+v.day+' · '+dfmt(v.d,{day:'numeric',month:'long'}))}
    <div id="vv">${v.thumb?`<img src="${v.thumb}" alt="" style="width:100%;border-radius:18px">`:''}</div>
    <p style="font-weight:600">${esc(v.q)}</p>
    <div class="cluster">${bestChip(p)}<span class="chip chip--soft num">${ic('clock')}${mmss(v.dur||0)}</span><span class="chip chip--soft">Level ${v.lvl}</span></div>
    <div class="card stack--s stack">${RUB.map(r=>{const x=v.ai&&v.ai[r[0]]!=null?v.ai[r[0]]:v.self[r[0]];return x==null?'':`<div class="crit"><span>${r[1]}${v.ai&&v.ai[r[0]]!=null?' <span class="small muted">· AI</span>':''}</span><span class="num">${x} / 5</span><div class="bar"><i style="width:${x*20}%"></i></div></div>`}).join('')}</div>
    ${v.fix?`<div class="note">${ic('target')}<span><strong>To fix:</strong> ${esc(v.fix)}</span></div>`:''}
    ${v.ai?aiCard(v.ai):''}
    ${v.said?`<details class="acc" style="border:0"><summary style="padding:8px 0">${ic('quotes')}What I said${ic('caret-right','caret')}</summary><div class="acc__b" style="padding:0"><p>${esc(v.said)}</p></div></details>`:''}
    <div id="vdel"><button class="btn btn--danger btn--full" data-act="vid-del-ask" data-id="${v.id}">${ic('trash')}Delete this video</button></div>`);
  if(v.kept){const blob=await VDB.get(v.id),box=$('#vv');if(blob&&typeof blob==='object'&&box){const u=URL.createObjectURL(blob);U.vid.urls=(U.vid.urls||[]).concat(u);box.innerHTML=`<video controls playsinline src="${u}" style="width:100%;max-height:56vh;border-radius:18px;background:#000"></video>`}
    else if(box)box.insertAdjacentHTML('beforeend','<p class="small muted" style="margin-top:8px">The video file is not on this device. Your scores and notes are still here.</p>')}
  else{const box=$('#vv');if(box)box.insertAdjacentHTML('beforeend','<p class="small muted" style="margin-top:8px">The video file was too large to keep. Your scores and notes are saved.</p>')}
};
ACT['vid-del-ask']=el=>{$('#vdel').innerHTML=`<div class="card stack"><p><strong>Delete this video and its scores?</strong> This cannot be undone.</p><div class="cluster"><button class="btn btn--danger btn--s" data-act="vid-del" data-id="${el.dataset.id}">Delete</button><button class="btn btn--soft btn--s" data-act="sheet-close">Keep it</button></div></div>`};
ACT['vid-del']=el=>{const id=el.dataset.id;S.vid=S.vid.filter(v=>v.id!==id);S.del=(S.del||[]).concat(id).slice(-200);S.att=S.att.filter(a=>!(a.s==='video'&&a.m&&a.m.id===id));VDB.del(id);save();closeSheet();freeUrls();render();toast('Video deleted')};
LEAVE.video=()=>{if(Rec.busy)Rec.close();freeUrls();U.vid.qi=null};
