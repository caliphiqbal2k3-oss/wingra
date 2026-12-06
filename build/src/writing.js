/* ---------- Writing: one new task a day. Write on paper, take a photo, AI marks spelling, grammar and the answer ---------- */
const WLVL=[null,
 {n:'Sentences',w:[40,70]},{n:'Short paragraph',w:[60,100]},{n:'Emails',w:[80,120]},
 {n:'Real stories',w:[100,150]},{n:'Cabin reports',w:[100,150]},{n:'Opinion essays',w:[150,220]}];
const WQ=[
[1,'Write about yourself: your name, where you are from, what you study and one thing you enjoy.',['Full sentences with a capital letter and a full stop','Use I am, I live, I study, I like','At least five sentences']],
[1,'Describe your family.',['Who is in your family','What each person does','Use he is / she is / they are']],
[1,'Describe your daily routine on a normal weekday.',['Use the present simple: I wake up, I go','Times of the day: in the morning, at 8 am','Use first, then, after that']],
[1,'Describe the city you live in.',['Where it is','Two places people visit','Why you like it']],
[1,'Write about your favourite food and how it is made.',['Name the dish','The main ingredients','When you eat it']],
[1,'Write about your hobbies and free time.',['Two hobbies','How often you do them','Why you enjoy them']],
[1,'Describe what you did last weekend.',['Use the past simple: I went, I visited, I ate','Say where and with whom','Say how you felt']],
[1,'Write about a place you want to visit and why.',['Name the place','Two reasons','Use I want to / I would like to']],
[2,'Why do you want to become cabin crew?',['Two real reasons','A short example from your life','No free travel as the main reason']],
[2,'What are your three best qualities? Give an example for each.',['Three qualities','One short example each','Link them to cabin crew work']],
[2,'Describe a busy airport and what people do there.',['What you see and hear','What staff and passengers do','Use the present continuous: people are waiting']],
[2,'Describe the best trip you have ever taken.',['Where and when','What you did','Why it was special']],
[2,'Describe your best friend.',['How you met','What he or she is like','Why the friendship matters']],
[2,'What does good customer service mean to you?',['Your idea in one sentence','Two examples','How it makes customers feel']],
[2,'Write about a job or volunteer work you have done.',['Where and when','Your duties','What you learned']],
[2,'Why do you want to live and work in the UAE?',['Two reasons','What you like about life here','How you will adapt']],
[3,'Write an email to an airline recruiter asking about the next assessment day.',['A polite greeting: Dear Sir or Madam','Your question, clearly','A polite ending: Kind regards']],
[3,'Write a thank-you email after your interview.',['Thank them for their time','One thing you enjoyed','You look forward to hearing from them']],
[3,'Write an email to a hotel to book a room for your layover.',['Dates and number of nights','Room type','Ask about airport transport']],
[3,'Write an email to complain politely about lost baggage.',['Flight number and date','Describe the bag','What you want the airline to do']],
[3,'Write an apology note to a passenger whose special meal was missing.',['Say sorry clearly','Explain what happened','What you did to fix it']],
[3,'Write an email to your supervisor asking to swap a flight with a colleague.',['Which flight and date','The reason','Your colleague agrees']],
[3,'Write a message to your crew welcoming a new colleague to the team.',['A warm welcome','Two useful tips','Offer your help']],
[4,'Write about a time you helped an angry customer. Use Situation, Task, Action, Result.',['Situation and task in two sentences','What you did: listened, apologised, solved it','The result and what you learned']],
[4,'Write about a time you worked in a team to finish something difficult.',['The goal','Your part','The result']],
[4,'Write about a mistake you made and how you fixed it.',['The mistake, said honestly','How you fixed it','What you do differently now']],
[4,'Write about a time you worked with people from another culture.',['Who and where','What was different','How you adapted']],
[4,'Write about a time you stayed calm under pressure.',['What the pressure was','How you organised yourself','The result']],
[4,'Write about a time you went above and beyond for someone.',['What they needed','The extra step you took','How they reacted']],
[5,'Write a short report: a passenger in seat 23C felt sick during the flight.',['Time, flight and seat','What you saw and did','Who you informed and the result']],
[5,'Write a short report about a delayed meal service because of turbulence.',['When it happened','What the crew did','How passengers were informed']],
[5,'Write the safety steps you follow before take-off.',['Use the passive: doors are armed, bags are stowed','Put the steps in order','Explain why each step matters']],
[5,'Write a report about two passengers arguing over a seat.',['What happened','How you solved it','What you would do next time']],
[5,'Write a report about an item found on board after landing.',['What and where','What you did with it','Who you informed']],
[5,'Write instructions for a passenger travelling with a baby.',['Seat belt and infant belt','Changing table and bottles','Who to ask for help']],
[6,'What makes a great cabin crew member? Give your opinion with reasons.',['An introduction with your opinion','Two paragraphs with reasons and examples','A short conclusion']],
[6,'Advantages and disadvantages of working far from home.',['Two advantages','Two disadvantages','Your opinion at the end']],
[6,'Should airlines hire people without work experience? Explain your view.',['Your opinion','Two reasons','One example']],
[6,'How is technology changing air travel?',['Two changes','Good and bad sides','Your conclusion']],
[6,'Is it better to work in a big airline or a small airline? Explain.',['Compare both','Give reasons','Your choice']],
[6,'Why is teamwork more important on an aircraft than in many other jobs?',['Explain the cabin environment','Two examples','A clear conclusion']]
].map(x=>({lvl:x[0],q:x[1],pts:x[2]}));
const WRUB=[['task','Answer','Did I answer every part of the task?'],['grammar','Grammar','Correct tenses, verbs and sentences'],['spelling','Spelling','Every word spelled correctly'],
  ['vocab','Words','Good, varied words'],['organisation','Organisation','Clear order, paragraphs and punctuation'],['hand','Handwriting','Neat and easy to read']];
const wriDays=()=>new Set((S.wri||[]).map(v=>v.d));
function todayWi(){const d=wriDays();d.delete(dkey());return d.size%WQ.length}
function curW(){const i=U.wri.qi!=null?U.wri.qi:todayWi();return Object.assign({i},WQ[i])}
function wPct(v){const k=['task','grammar','spelling','vocab','organisation'].map(x=>(v.ai&&v.ai[x]!=null?v.ai[x]:v.self&&v.self[x])).filter(x=>x!=null);return k.length?Math.round(avg(k)/5*100):null}
const wordsIn=t=>(String(t||'').match(/[A-Za-z’']+/g)||[]).length;
/* shrink a phone photo so it uploads fast but stays sharp enough to read handwriting */
function prepPhoto(file){return new Promise((res,rej)=>{const u=URL.createObjectURL(file),im=new Image();
  im.onload=()=>{const m=2000,k=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);
    const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);
    c.toBlob(b=>b?res({blob:b,url:URL.createObjectURL(b),thumb:(()=>{const t=document.createElement('canvas'),s=180/Math.max(c.width,c.height);t.width=Math.round(c.width*s);t.height=Math.round(c.height*s);t.getContext('2d').drawImage(c,0,0,t.width,t.height);return t.toDataURL('image/jpeg',.6)})()}):rej(),'image/jpeg',.88)};
  im.onerror=()=>{URL.revokeObjectURL(u);rej(new Error('photo'))};im.src=u})}
const WTIPS=`<ul class="bullets">
  <li>Write on <strong>lined paper</strong> with a <strong>dark pen</strong>. Leave a space between lines.</li>
  <li>Write <strong>big and clear</strong>. Don’t join letters if your joined writing is hard to read.</li>
  <li>Put the page flat on a table, near a window or under a bright light. No shadow from your phone or hand.</li>
  <li>Hold the phone straight above the page, so the page fills the photo and the edges are straight.</li>
  <li>Tap the screen to focus, then check the photo is sharp before you send it. One photo per page, up to 3 pages.</li>
  <li>Don’t fix mistakes with the AI in mind. Write the way you would in the real test, then learn from the marking.</li></ul>`;
const KEYCARD=()=>AI.on?'':`<div class="card stack--s stack"><div class="between"><h3>Turn on AI marking</h3>${ic('sparkle')}</div>
  <p class="small muted">${NATIVE?'AI reads your handwriting and marks every mistake. It needs a free key from Google, which takes about two minutes to get.':'AI marking works in the WINGRA app with a free Google key, or when WINGRA is opened inside Claude.'}</p>
  ${NATIVE||!hasClaude()?`<button class="btn btn--s" data-act="settings-ai">${ic('setting')}Add my free AI key</button>`:''}</div>`;
VIEWS.writing=()=>{
  const m=U.wri.mode,q=curW(),L=WLVL[q.lvl],list=S.wri||[];let body;
  if(m==='today'){
    const done=list.filter(v=>v.d===dkey()),pg=U.wri.pages;
    body=`<div class="card card--block stack"><div class="between"><span class="chip chip--lime">${U.wri.qi!=null?'Extra task':'Task '+(todayWi()+1)+' of '+WQ.length}</span><span class="small num" style="opacity:.75">Level ${q.lvl} of 6 · ${L.n}</span></div>
      <h2 style="font-size:23px">${esc(q.q)}</h2>
      <div><p class="small" style="opacity:.75;margin-bottom:6px">Write ${L.w[0]} to ${L.w[1]} words. Include:</p><ul class="bullets">${q.pts.map(p=>`<li>${esc(p)}</li>`).join('')}</ul></div>
      <div class="cluster"><button class="btn btn--s btn--ghost" style="color:inherit;box-shadow:inset 0 0 0 1.5px currentColor" data-act="wri-other">${ic('arrows-clockwise')}Another task</button></div>
      ${done.length?`<p class="small" style="opacity:.8">${ic('check-circle')} Done today${wPct(done[done.length-1])!=null?': '+wPct(done[done.length-1])+'%':''}. You can send another page.</p>`:''}</div>
    ${KEYCARD()}
    <details class="acc card" style="padding:0"${list.length?'':' open'}><summary>${ic('camera')}How to take a good photo${ic('caret-right','caret')}</summary><div class="acc__b">${WTIPS}</div></details>
    <div class="card stack"><div class="between"><h3>Your pages</h3><span class="small muted num">${pg.length} of 3</span></div>
      ${pg.length?`<div class="thumbs">${pg.map((p,i)=>`<div class="vcard"><span class="vcard__img" style="background-image:url(${p.url})"></span><span class="vcard__b"><span class="between"><strong>Page ${i+1}</strong><button class="btn btn--soft btn--s" data-act="wri-rm" data-i="${i}" aria-label="Remove page ${i+1}">${ic('trash')}</button></span></span></div>`).join('')}</div>`:''}
      ${pg.length<3?`<label class="btn btn--block btn--full" for="wfile-cam">${ic('camera')}${pg.length?'Add another page':'Take a photo of my page'}</label>
      <label class="btn btn--soft btn--full" for="wfile-any">${ic('upload-simple')}Choose from my gallery</label>
      <input type="file" id="wfile-cam" accept="image/*" capture="environment" class="hide" data-change="wri-file">
      <input type="file" id="wfile-any" accept="image/*" multiple class="hide" data-change="wri-file">`:''}
      <div class="field"><label for="wtyped">Or type what you wrote</label><textarea id="wtyped" class="input" placeholder="Optional. Use this if you have no photo.">${esc(U.wri.typed||'')}</textarea></div>
      <button class="btn btn--full" id="wri-mark" data-act="wri-mark" ${pg.length||U.wri.typed?'':'disabled'}>${ic('sparkle')}${AI.on?'Mark my writing':'Check my writing'}</button>
    </div>
    <div id="wri-out" class="stack"></div>`;
  }else{
    body=list.length?`<div class="thumbs">${list.slice().reverse().map(v=>`<button class="vcard" data-act="wri-view" data-id="${v.id}"><span class="vcard__img" style="${v.thumb?`background-image:url(${v.thumb})`:''}">${v.thumb?'':ic('write')}<span class="chip chip--lime vcard__day num" style="height:26px;font-size:12.5px">Day ${v.day}</span></span>
      <span class="vcard__b"><span class="between"><strong class="num">${dfmt(v.d)}</strong>${bestChip(wPct(v))}</span><span class="small muted" style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${esc(v.q)}</span></span></button>`).join('')}</div>`
      :`<div class="card stack center" style="align-items:center;padding:28px 16px">${ic('write')}<h3>No writing yet</h3><p class="muted">Write today’s task on paper, take a photo, and it will appear here as Day 1.</p><button class="btn" data-act="wri-mode" data-v="today">Go to today’s task</button></div>`;
  }
  return `<div class="wrap">${pageHero('writing',`Writing`,`One new task every day. Write it by hand, take a photo, and get every mistake marked.`)}
    ${seg([['today','Today','write'],['list','My writing','book']],m,'wri-mode')}${body}</div>`;
};
ACT['wri-mode']=el=>{U.wri.mode=el.dataset.v;render()};
ACT['wri-other']=()=>{const q=curW(),r=fresh(),pool=WQ.map((x,i)=>i).filter(i=>WQ[i].lvl===q.lvl&&i!==q.i);U.wri.qi=r.pick(pool);render()};
ACT['wri-rm']=el=>{const p=U.wri.pages.splice(+el.dataset.i,1)[0];if(p)URL.revokeObjectURL(p.url);render()};
ACT['settings-ai']=()=>{ACT.settings();setTimeout(()=>{const k=$('#s-key');if(k)k.scrollIntoView({block:'center'})},450)};
INP['wri-file']=async el=>{
  const fs=Array.from(el.files||[]).slice(0,3-U.wri.pages.length);el.value='';
  for(const f of fs){try{U.wri.pages.push(await prepPhoto(f))}catch(e){toast('That photo could not be opened. Try another one.')}}
  U.wri.typed=($('#wtyped')||{}).value||U.wri.typed;render();const b=$('#wri-mark');if(b)b.scrollIntoView({block:'center',behavior:'smooth'});
};
INP['wri-typed']=el=>{U.wri.typed=el.value};
document.addEventListener('input',e=>{if(e.target&&e.target.id==='wtyped'){U.wri.typed=e.target.value;const b=$('#wri-mark');if(b)b.disabled=!(U.wri.pages.length||e.target.value.trim())}});
function wriPrompt(q,L,typed,n){return `You are a strict but kind English examiner for UAE airline cabin crew recruitment (Emirates, Etihad, flydubai, Air Arabia). The candidate has basic English (about CEFR A2 to B1) and wrote an answer by hand.
Task given to the candidate: "${q.q}"
The answer should include: ${q.pts.join('; ')}. Target length: ${L.w[0]} to ${L.w[1]} words.
${n?`Attached: ${n} photo${n>1?'s':''} of the handwritten page${n>1?'s, in order':''}.`:'No photo. The candidate typed the answer below.'}
${typed?`Typed text from the candidate:\n"""${typed.slice(0,4000)}"""`:''}
Follow these steps carefully:
1. ${n?'Read the handwriting word by word. Copy it EXACTLY as written into "transcript", keeping every spelling, grammar and punctuation mistake. Never correct anything while copying. Write [?] for any word you cannot read. If the photo is too blurred, dark or cut off to read most of it, set "readable" to false and explain why in "photo_problem".':'Copy the typed text into "transcript" exactly.'}
2. List EVERY misspelled word in "spelling_list" as {"wrong": exactly as written, "right": correct spelling}. Only list words that appear in the transcript.
3. List grammar and punctuation mistakes in "grammar_list" as {"wrong": the words as written, "right": the corrected words, "rule": one short simple rule}. Up to 12, most important first.
4. Write the fully corrected text in "corrected", changing as little as possible.
5. Decide if the candidate answered the task: "answered" is "yes", "partly" or "no", with one sentence in "answer_note" naming anything missing.
6. Score from 1 to 5 (5 = ready for a real airline test): task, grammar, spelling, vocab, organisation${n?', hand (how easy the handwriting is to read)':''}. Be honest: do not give 4 or 5 if there are many mistakes.
7. "better_words": up to 5 simple words to upgrade, as {"word": used, "better": stronger word}.
8. "good": 1 or 2 things done well. "top": the 3 most important things to improve, most important first. "level": the CEFR level this writing shows. "model": a model answer of ${L.w[0]} to ${L.w[1]} words in simple English.
Use simple English in every note. Reply with only JSON:
{"readable":true,"photo_problem":"","transcript":"","spelling_list":[{"wrong":"","right":""}],"grammar_list":[{"wrong":"","right":"","rule":""}],"corrected":"","answered":"yes","answer_note":"","task":3,"grammar":3,"spelling":3,"vocab":3,"organisation":3,"hand":3,"better_words":[{"word":"","better":""}],"good":[""],"top":[""],"level":"A2","model":""}
Here "grammar" and "spelling" are the 1 to 5 scores; the mistakes go in "spelling_list" and "grammar_list".`}
function cleanW(d,typed){
  if(!d||typeof d!=='object')throw {code:'invalid_json'};
  const tr=String(d.transcript||typed||'').slice(0,6000),low=tr.toLowerCase(),a={notes:{}};
  ['task','grammar','spelling','vocab','organisation','hand'].forEach(k=>{const v=Number(d[k]);if(v>=1&&v<=5)a[k]=Math.round(v)});
  const pair=(x,k1,k2)=>Array.isArray(x)?x.filter(o=>o&&o[k1]&&o[k2]).map(o=>({[k1]:String(o[k1]).slice(0,120),[k2]:String(o[k2]).slice(0,160),rule:o.rule?String(o.rule).slice(0,200):''})):[];
  /* keep only mistakes that really appear in what was written */
  a.spell=pair(d.spelling_list||(Array.isArray(d.spelling)?d.spelling:[]),'wrong','right').filter(o=>low.indexOf(o.wrong.toLowerCase())>=0&&o.wrong.toLowerCase()!==o.right.toLowerCase()).slice(0,30);
  a.gram=pair(d.grammar_list,'wrong','right').filter(o=>low.indexOf(o.wrong.toLowerCase().slice(0,18))>=0).slice(0,12);
  a.better=pair(d.better_words,'word','better').slice(0,5);
  a.transcript=tr;a.corrected=String(d.corrected||'').slice(0,6000);a.words=wordsIn(tr.replace(/\[\?\]/g,''));
  a.answered=/^(yes|partly|no)$/.test(d.answered)?d.answered:'partly';a.answer_note=String(d.answer_note||'').slice(0,300);
  a.good=(Array.isArray(d.good)?d.good:[]).slice(0,2).map(x=>String(x).slice(0,200));a.top=(Array.isArray(d.top)?d.top:[]).slice(0,3).map(x=>String(x).slice(0,220));
  a.level=String(d.level||'').slice(0,4);a.model=String(d.model||'').slice(0,1600);a.unread=(tr.match(/\[\?\]/g)||[]).length;
  return a;
}
function wriCard(a,q){
  const L=WLVL[q.lvl],ok=a.words>=L.w[0]&&a.words<=L.w[1]*1.25;
  const rows=WRUB.filter(r=>a[r[0]]!=null);
  return `<div class="card card--${(wPct({ai:a})||0)>=PASS?'lime':'block'} stack"><div class="score">${ring(wPct({ai:a}),96)}<div><p class="small" style="opacity:.75">Your writing</p><p class="h2" style="margin-top:4px">${esc(verdict(wPct({ai:a})))}</p>
      <p class="small" style="opacity:.8;margin-top:6px">${a.level?'Level '+esc(a.level)+' · ':''}${a.words} words${ok?'':' · target '+L.w[0]+' to '+L.w[1]}</p></div></div></div>
    <div class="note note--${a.answered==='yes'?'good':a.answered==='partly'?'warn':'bad'}">${ic(a.answered==='yes'?'seal-check':'warning')}<span><strong>${a.answered==='yes'?'You answered the task.':a.answered==='partly'?'You answered part of the task.':'You did not answer the task.'}</strong> ${esc(a.answer_note)}</span></div>
    <div class="card stack--s stack">${rows.map(r=>`<div class="crit"><strong>${r[1]}</strong><span class="num">${a[r[0]]} / 5</span><div class="bar"><i style="width:${a[r[0]]*20}%"></i></div></div>`).join('')}</div>
    <div class="card stack--s stack"><div class="between"><h3>Spelling</h3><span class="chip chip--${a.spell.length?'bad':'good'} num" style="height:26px;font-size:12.5px">${a.spell.length} mistake${a.spell.length===1?'':'s'}</span></div>
      ${a.spell.length?`<div class="spell">${a.spell.map(o=>`<span><s>${esc(o.wrong)}</s>${ic('arrow-right')}<strong>${esc(o.right)}</strong></span>`).join('')}</div>`:'<p class="small muted">No spelling mistakes found.</p>'}</div>
    <div class="card stack--s stack"><div class="between"><h3>Grammar</h3><span class="chip chip--${a.gram.length?'bad':'good'} num" style="height:26px;font-size:12.5px">${a.gram.length} to fix</span></div>
      ${a.gram.length?`<ul class="review">${a.gram.map(o=>`<li><span class="ans" style="color:var(--bad)">${ic('x-circle')}<span>${esc(o.wrong)}</span></span><span class="ans" style="color:var(--good)">${ic('check-circle')}<span>${esc(o.right)}</span></span>${o.rule?`<span class="muted">${esc(o.rule)}</span>`:''}</li>`).join('')}</ul>`:'<p class="small muted">No grammar mistakes found.</p>'}</div>
    ${a.top.length?`<div class="card stack--s stack"><h3>Fix these first</h3><ol class="steps">${a.top.map(t=>`<li><span>${esc(t)}</span></li>`).join('')}</ol></div>`:''}
    ${a.better.length?`<div class="card stack--s stack"><h3>Better words</h3>${a.better.map(o=>`<p>${esc(o.word)} ${ic('arrow-right')} <span class="mark"><strong>${esc(o.better)}</strong></span></p>`).join('')}</div>`:''}
    ${a.good.length?`<div class="note note--good">${ic('seal-check')}<span>${a.good.map(esc).join(' ')}</span></div>`:''}
    <div class="card card--pad0">
      <details class="acc"><summary>${ic('read')}What I wrote${a.unread?` <span class="small muted">· ${a.unread} word${a.unread>1?'s':''} unreadable</span>`:''}${ic('caret-right','caret')}</summary><div class="acc__b"><p class="passage" style="font-size:16px;white-space:pre-wrap">${esc(a.transcript)}</p></div></details>
      ${a.corrected?`<details class="acc"><summary>${ic('check-circle')}Corrected version${ic('caret-right','caret')}</summary><div class="acc__b"><p class="passage" style="font-size:16px;white-space:pre-wrap">${esc(a.corrected)}</p></div></details>`:''}
      ${a.model?`<details class="acc"><summary>${ic('lightbulb')}Model answer to learn from${ic('caret-right','caret')}</summary><div class="acc__b"><p class="passage" style="font-size:16px;white-space:pre-wrap">${esc(a.model)}</p></div></details>`:''}
    </div>
    ${a.unread?`<p class="small muted">Words marked [?] could not be read. Write those more clearly next time, or retake the photo in better light.</p>`:''}`;
}
ACT['wri-mark']=async el=>{
  const q=curW(),L=WLVL[q.lvl],typed=(($('#wtyped')||{}).value||'').trim(),pages=U.wri.pages,out=$('#wri-out');
  if(!pages.length&&!typed){toast('Add a photo of your page, or type what you wrote.');return}
  if(!AI.on){
    if(!typed){toast('Photo marking needs AI. Add your free AI key in Settings, or type what you wrote.');return}
    const r=saidCheck(typed,0);out.innerHTML=`<div class="card stack"><h3>Quick check</h3>${r.html}<p class="small muted">${wordsIn(typed)} words · target ${L.w[0]} to ${L.w[1]}. This basic check only knows common mistakes. Add your free AI key in Settings for full marking.</p></div>`;return}
  if(pages.length&&AI.fn&&!AI.imgs){toast('This view cannot send photos to AI. Type what you wrote instead.');return}
  el.disabled=true;el.innerHTML=ic('spinner-gap','spin')+'Reading your writing…';out.innerHTML='';
  try{
    const d=await AI.json(wriPrompt(q,L,typed,pages.length),{images:pages.map(p=>p.blob),temp:0.1,modelTier:'default'});
    if(d&&d.readable===false&&pages.length){out.innerHTML=`<div class="note note--warn">${ic('camera')}<span><strong>The photo is hard to read.</strong> ${esc(String(d.photo_problem||'Take it again in better light, straight from above.'))}</span></div><details class="acc card" open style="padding:0"><summary>${ic('camera')}How to take a good photo${ic('caret-right','caret')}</summary><div class="acc__b">${WTIPS}</div></details>`;el.disabled=false;el.innerHTML=ic('sparkle')+'Mark my writing';return}
    const a=cleanW(d,typed);U.wri.res={a,q};
    out.innerHTML=wriCard(a,q)+`<button class="btn btn--full" data-act="wri-save">${ic('check')}Save to my writing</button>`;
    el.disabled=false;el.innerHTML=ic('sparkle')+'Mark again';out.scrollIntoView({block:'start',behavior:'smooth'});
  }catch(e){toast(AI.msg(e));el.disabled=false;el.innerHTML=ic('sparkle')+'Mark my writing'}
};
ACT['wri-save']=async el=>{
  const r=U.wri.res;if(!r)return;el.disabled=true;el.innerHTML=ic('spinner-gap','spin')+'Saving…';
  const id='w'+Date.now(),pages=U.wri.pages;let kept=0;
  for(let i=0;i<pages.length;i++){if(await VDB.put(id+'_'+i,pages[i].blob))kept++}
  const a=Object.assign({},r.a);a.model=(a.model||'').slice(0,900);
  const v={id,t:Date.now(),d:dkey(),day:dayNo(),qi:r.q.i,q:r.q.q,lvl:r.q.lvl,ai:a,thumb:pages[0]?pages[0].thumb:'',pages:kept};
  S.wri=S.wri||[];S.wri.push(v);const p=wPct(v);record('writing',p==null?0:p,100,{id});
  pages.forEach(p=>URL.revokeObjectURL(p.url));U.wri.pages=[];U.wri.typed='';U.wri.res=null;U.wri.qi=null;U.wri.mode='list';render();$('#main').scrollTop=0;
  toast('Saved. Day '+v.day+' is in My writing.');
};
ACT['wri-view']=async el=>{
  const v=(S.wri||[]).find(x=>x.id===el.dataset.id);if(!v)return;
  sheet(`${sheetHead('Day '+v.day+' · '+dfmt(v.d,{day:'numeric',month:'long'}))}<p style="font-weight:600">${esc(v.q)}</p><div id="wpages" class="stack--s stack"></div>
    ${v.ai?`<div class="stack">${wriCard(v.ai,{lvl:v.lvl,q:v.q})}</div>`:''}
    <div id="wdel"><button class="btn btn--danger btn--full" data-act="wri-del-ask" data-id="${v.id}">${ic('trash')}Delete this writing</button></div>`);
  const box=$('#wpages');for(let i=0;i<(v.pages||0);i++){let b=await VDB.get(v.id+'_'+i);if(!b||typeof b!=='object')b=await Cloud.photo(v.id+'_'+i);if(b&&typeof b==='object'&&box){const u=URL.createObjectURL(b);U.vid.urls=(U.vid.urls||[]).concat(u);box.insertAdjacentHTML('beforeend',`<img src="${u}" alt="Page ${i+1}" style="width:100%;border-radius:16px">`)}}
};
ACT['wri-del-ask']=el=>{$('#wdel').innerHTML=`<div class="card stack"><p><strong>Delete this writing and its marks?</strong> This cannot be undone.</p><div class="cluster"><button class="btn btn--danger btn--s" data-act="wri-del" data-id="${el.dataset.id}">Delete</button><button class="btn btn--soft btn--s" data-act="sheet-close">Keep it</button></div></div>`};
ACT['wri-del']=el=>{const id=el.dataset.id,v=(S.wri||[]).find(x=>x.id===id);S.wri=(S.wri||[]).filter(x=>x.id!==id);S.del=(S.del||[]).concat(id).slice(-200);S.att=S.att.filter(a=>!(a.s==='writing'&&a.m&&a.m.id===id));
  for(let i=0;i<((v&&v.pages)||0);i++)VDB.del(id+'_'+i);if(v&&v.up)Cloud.drop(id,v.pages);save();closeSheet();render();toast('Writing deleted')};
LEAVE.writing=()=>{U.wri.qi=null};
