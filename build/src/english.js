/* ---------- B. English: daily lesson, tests, grammar course ---------- */
function engDay(day){
  const r=R('eng-'+day),passage=PASSAGES[(day-1)%PASSAGES.length](r);
  const pickN=(list,n)=>{const i=((day-1)*n)%list.length;return Array.from({length:n},(_,k)=>list[(i+k)%list.length])};
  return {passage,words:pickN(VOCAB,5),spell:pickN(SPELL,5)};
}
const curPassage=()=>U.eng.passage||engDay(dayNo()).passage;
function shuffleQ(q,r){const idx=r.shuffle(q.o.map((_,i)=>i));return Object.assign({},q,{o:idx.map(i=>q.o[i]),a:idx.indexOf(q.a)})}
const gq=q=>({q:q[0],o:q[1],a:q[2],why:q[3]});
function aiQs(list,min){
  if(!Array.isArray(list))return null;const out=[],r=fresh();
  list.forEach(x=>{if(!x||typeof x.q!=='string'||!Array.isArray(x.options))return;
    const o=x.options.map(v=>String(v).trim()).filter(Boolean),a=Number(x.answer);
    if(o.length<3||o.length>5||!Number.isInteger(a)||a<0||a>=o.length)return;
    if(new Set(o.map(s=>s.toLowerCase())).size!==o.length)return;
    out.push(shuffleQ({q:x.q.slice(0,300),o:o.map(s=>s.slice(0,160)),a,why:typeof x.why==='string'?x.why.slice(0,300):'',tag:typeof x.tag==='string'?x.tag:''},r))});
  return out.length>=min?out:null;
}
function misspell(w,r){
  const out=new Set(),t=[s=>s.replace(/(.)\1/,'$1'),s=>s.replace(/([bcdfglmnprst])(?=[aeiou])/,'$1$1'),s=>s.replace('ie','ei'),s=>s.replace('ei','ie'),s=>s.replace(/a(?=[^a]*$)/,'e'),
    s=>s.replace(/e(?=[^e]*$)/,'a'),s=>s.replace(/ence$/,'ance'),s=>s.replace(/ance$/,'ence'),s=>s.replace(/able$/,'ible'),s=>s.replace(/ible$/,'able'),s=>s.replace(/tion$/,'sion'),s=>s.replace(/ary$/,'ery')];
  r.shuffle(t).forEach(f=>{const v=f(w);if(v!==w)out.add(v)});return Array.from(out);
}
function grammarQs(idx,r,n){
  const L=GRAMMAR[idx],gen=GGEN[L.id],seen=new Set(),out=[];
  const add=q=>{if(!seen.has(q.q)){seen.add(q.q);out.push(q)}};
  r.sample(L.qs,gen?Math.min(n-3,L.qs.length):Math.min(n,L.qs.length)).forEach(q=>add(shuffleQ(gq(q),r)));
  let g=0;while(gen&&out.length<n&&g++<20)add(gen(r));
  return out;
}
function grammarExam(idx){
  const r=fresh(),L=GRAMMAR[idx];let qs=grammarQs(idx,r,idx>0?7:10);
  if(idx>0){const prev=[];for(let i=0;i<3;i++){const j=r.int(0,idx-1),q=r.pick(GRAMMAR[j].qs);prev.push(Object.assign(shuffleQ(gq(q),r),{pre:'Review: '+GRAMMAR[j].t}))}qs=qs.concat(prev)}
  qs=r.shuffle(qs);
  Quiz.start({sec:'grammar',title:'Grammar test · '+L.t,questions:qs,meta:{l:L.id},again:'gram-test',againLabel:'New test on this lesson',
    onDone:res=>gramDone(idx,res)});
}
function gramDone(idx,res){
  const L=GRAMMAR[idx];S.gram.best[L.id]=Math.max(S.gram.best[L.id]||0,res.pct);let html='';
  if(res.pct>=PASS&&idx===S.gram.cur&&idx<GRAMMAR.length-1){S.gram.cur=idx+1;U.eng.lesson=null;
    html=`<div class="note note--good">${ic('seal-check')}<span>Lesson passed. Next lesson: <strong>${esc(GRAMMAR[idx+1].t)}</strong>.</span></div>`}
  else if(res.pct>=SKIP&&idx>S.gram.cur){S.gram.cur=Math.min(idx+1,GRAMMAR.length-1);U.eng.lesson=null;
    html=`<div class="note note--good">${ic('seal-check')}<span>Tested out with ${res.pct}%. You now continue from <strong>${esc(GRAMMAR[S.gram.cur].t)}</strong>.</span></div>`}
  else if(idx>S.gram.cur&&res.pct>=PASS)html=`<div class="note">${ic('info')}<span>Good score. To skip ahead you need ${SKIP}% or more; this result still counts in Results.</span></div>`;
  else if(res.pct<PASS)html=`<div class="note note--warn">${ic('lightbulb')}<span>You need ${PASS}% to move on. Read the lesson once more, then try a new test.</span></div>`;
  save();return html;
}
function wordsExam(){
  const r=fresh(),day=dayNo(),d=engDay(day),learned=VOCAB.slice(0,Math.min(VOCAB.length,Math.max(10,day*5))),qs=[];
  const pool=r.sample(d.words,3).concat(r.sample(learned.filter(w=>d.words.indexOf(w)<0),1));
  pool.forEach((w,i)=>{const o=r.sample(VOCAB.filter(x=>x!==w),6);
    qs.push(i%2?mc(r,`Which word means: “${w[1]}”?`,w[0],o.map(x=>x[0]),`${cap(w[0])}: ${w[1]}.`,'meaning'):mc(r,`What does “${w[0]}” mean?`,cap(w[1]),o.map(x=>cap(x[1])),`Example: ${w[2]}`,'meaning'))});
  const sy=r.pick(SYN),an=r.pick(ANT);
  qs.push(mc(r,`Which word means the same as “${sy[0]}”?`,sy[1],r.sample(SYN.filter(x=>x!==sy),4).map(x=>x[1]),`${cap(sy[0])} means ${sy[1]}.`,'meaning'));
  qs.push(mc(r,`Which word is the opposite of “${an[0]}”?`,an[1],r.sample(ANT.filter(x=>x!==an&&x[1]!==an[1]),4).map(x=>x[1]).concat(r.sample(SYN,2).map(x=>x[1])),`The opposite of ${an[0]} is ${an[1]}.`,'meaning'));
  const sp=r.sample(d.spell,3).concat(r.sample(SPELL.filter(x=>d.spell.indexOf(x)<0),1));
  sp.slice(0,2).forEach(s=>qs.push(mc(r,'Which spelling is correct?',s[0],[s[1]].concat(misspell(s[0],r)),s[2],'spelling')));
  sp.slice(2).forEach(s=>qs.push({kind:'text',q:`This word is spelled wrong: “${s[1]}”. Type the correct spelling.`,a:s[0]==='apologise'?['apologise','apologize']:s[0],why:s[2],tag:'spelling'}));
  Quiz.start({sec:'vocab',title:'Words and spelling test',questions:r.shuffle(qs.slice(0,8)).concat(qs.slice(8)),again:'words-test'});
}
function mockExam(){
  const r=fresh(),qs=[],p=r.pick(PASSAGES)(r);
  for(let i=0;i<12;i++){const j=r.int(0,GRAMMAR.length-1),L=GRAMMAR[j],gen=GGEN[L.id];
    qs.push(Object.assign(gen&&r.chance(.35)?gen(r):shuffleQ(gq(r.pick(L.qs)),r),{part:'grammar'}))}
  for(let i=0;i<4;i++){const w=r.pick(VOCAB),o=r.sample(VOCAB.filter(x=>x!==w),5);
    qs.push(Object.assign(i%2?mc(r,`Which word means: “${w[1]}”?`,w[0],o.map(x=>x[0]),`${cap(w[0])}: ${w[1]}.`):mc(r,`What does “${w[0]}” mean?`,cap(w[1]),o.map(x=>cap(x[1])),`Example: ${w[2]}`),{part:'vocab'}))}
  const seen=new Set(),uniq=qs.filter(q=>!seen.has(q.q)&&seen.add(q.q));
  const all=r.shuffle(uniq).concat(r.sample(p.qs,4).map(q=>Object.assign({},q,{pre:p.text,part:'reading'})));
  Quiz.start({title:'Airline-style English test',questions:all,secs:Math.round(all.length*42),feedback:'end',again:'mock-test',againLabel:'New mock test',
    onDone:res=>{const by={};all.forEach(q=>{by[q.part]=by[q.part]||{s:0,t:0};by[q.part].t++});res.items.forEach(i=>{if(i.ok)by[i.q.part].s++});
      Object.keys(by).forEach(k=>record(k,by[k].s,by[k].t,{k:'mock'}));
      return `<div class="card"><dl class="dl">${Object.keys(by).map(k=>`<dt>${SEC[k].n}</dt><dd class="num">${by[k].s} / ${by[k].t}</dd>`).join('')}</dl></div>
        <p class="small muted">Real airline tests run at this speed: about 30 questions in 20 minutes at Emirates, and about 15 seconds per grammar question at flydubai.</p>`}});
}
const bestChip=p=>p==null?'':`<span class="chip chip--${tone(p)} num" style="height:28px;font-size:13px">${p}%</span>`;
function lessonCard(idx){
  const L=GRAMMAR[idx],b=S.gram.best[L.id];
  return `<div class="card stack" id="lesson-card">
    <div class="between"><h2>Grammar: ${esc(L.t)}</h2><span class="chip chip--soft num">${idx+1} of ${GRAMMAR.length}</span></div>
    <p class="muted">${esc(L.s)}</p>${L.adv?'<span class="chip chip--lime" style="height:26px;font-size:12.5px;width:max-content">Advanced</span>':''}
    ${L.when?`<div class="card card--soft stack--s stack"><h3>When to use it</h3>${L.when.map(x=>`<p class="small">${esc(x)}</p>`).join('')}</div>`:''}
    <h3>How it works</h3>
    <ul class="bullets">${L.pts.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
    <div class="card card--soft stack--s stack"><h3>Examples</h3>${L.ex.map(x=>`<p>${esc(x)}</p>`).join('')}</div>
    <div class="stack--s stack"><h3>Watch out</h3>${L.mis.map(m=>`<div class="small" style="display:grid;grid-template-columns:20px 1fr;gap:4px 8px;align-items:start">
      <span style="color:var(--bad)">${ic('x-circle')}</span><span style="text-decoration:line-through;color:var(--ink-2)">${esc(m[0])}</span>
      <span style="color:var(--good)">${ic('check-circle')}</span><strong>${esc(m[1])}</strong></div>`).join('')}</div>
    <div class="cluster"><button class="btn" data-act="gram-test" data-i="${idx}">${ic('exam')}${idx>S.gram.cur&&!(b>=PASS)?'Skip with a test':'Test me on this lesson'}</button>${bestChip(b)}${(S.gram.placed||{})[L.id]?'<span class="chip chip--soft" style="height:28px;font-size:13px">Placed</span>':''}</div>
    ${idx>S.gram.cur&&!(b>=PASS)?`<p class="small muted">Already know this? Score ${SKIP}% or more and you jump straight past it.</p>`:''}
    <button class="btn btn--soft ai-only" data-act="gram-ai" data-i="${idx}">${ic('sparkle')}New AI questions on this lesson</button>
  </div>`;
}
VIEWS.english=()=>{
  const e=U.eng,day=dayNo(),d=engDay(day),p=curPassage(),cur=e.lesson==null?S.gram.cur:e.lesson;
  const tabs=seg([['lesson','Lesson'],['cabin','Cabin'],['tests','Tests'],['course','Course']],e.tab,'eng-tab');
  let body='';
  if(e.tab==='lesson'){
    const rd=attOn(dkey(),'reading');
    body=placeCard()+`
    <div class="card stack">
      <div class="between"><h2>${esc(p.title)}</h2><span class="chip chip--soft">${p.ai?'AI paragraph':e.passage?'Extra paragraph':'Day '+day}</span></div>
      <p class="passage" id="passage">${esc(p.text)}</p>
      <div class="cluster">
        <button class="btn btn--soft btn--s" data-act="read-say" id="read-say">${ic('speaker-high')}Listen</button>
        <button class="btn btn--soft btn--s" data-act="read-new">${ic('arrows-clockwise')}New paragraph</button>
        <button class="btn btn--soft btn--s ai-only" data-act="read-ai" id="read-ai">${ic('sparkle')}AI paragraph</button>
      </div>
      <button class="switch" role="switch" aria-checked="${!!S.set.hide}" data-act="set-hide"><span><strong>Hide the paragraph during the test</strong><br><span class="small muted">Read it, remember it, then answer from memory.</span></span><i></i></button>
      <button class="btn btn--full" data-act="read-test">${ic('exam')}I have read it. Test me</button>
      ${rd.length?`<p class="small muted">Today’s reading result: ${pctOf(rd)}% over ${rd.length} test${rd.length>1?'s':''}.</p>`:''}
    </div>
    <div class="card stack">
      <div class="between"><h2>Five words for today</h2>${ic('notebook')}</div>
      <div class="stack">${d.words.map(w=>`<div><p><span class="mark"><strong>${esc(w[0])}</strong></span> <span>${esc(w[1])}</span></p><p class="small muted">${esc(w[2])}</p></div>`).join('')}</div>
      <h3 style="margin-top:6px">Five spellings for today</h3>
      <div class="stack--s stack">${d.spell.map(s=>`<div class="small" style="display:grid;grid-template-columns:1fr 1fr;gap:2px 10px"><strong style="font-size:16px">${esc(s[0])}</strong><span style="text-decoration:line-through;color:var(--ink-2)">${esc(s[1])}</span><span class="muted" style="grid-column:1/-1">${esc(s[2])}</span></div>`).join('')}</div>
      <button class="btn btn--block btn--full" data-act="words-test">${ic('exam')}Test my words and spelling</button>
    </div>
    ${lessonCard(cur)}`;
  }else if(e.tab==='tests'){
    const last=s=>{const a=S.att.filter(x=>x.s===s);return a.length?`Last ${Math.round(a[a.length-1].sc/a[a.length-1].to*100)}% · ${a.length} taken`:'Not taken yet'};
    const row=(act,icn,t,s,extra)=>`<button class="row" data-act="${act}"${extra||''}><span class="row__ic">${ic(icn)}</span><span class="grow"><span class="row__t">${t}</span><span class="row__s" style="display:block">${s}</span></span><span class="row__end">${ic('caret-right')}</span></button>`;
    body=`<div class="card card--pad0 list">
      ${row('read-test','book-open-text','Reading test','5 questions on the paragraph. '+last('reading'))}
      ${row('gram-test','text-aa','Grammar test: '+esc(GRAMMAR[S.gram.cur].t),'10 questions with review. '+last('grammar'),` data-i="${S.gram.cur}"`)}
      ${row('words-test','notebook','Words and spelling test','10 questions. '+last('vocab'))}
      ${row('mock-test','mock','Airline-style mock test','20 questions against the clock, marks at the end')}
    </div>
    <div class="note">${ic('info')}<span>Every test is new: fresh questions, new order, new paragraph. Marks go straight into Results.</span></div>`;
  }else if(e.tab==='cabin'){
    body=e.cab==null?cabinList():cabinTopic(e.cab);
  }else{
    body=`${S.place?`<div class="cluster">${['grammar','vocab','reading','listening'].filter(k=>S.place.levels[k]!=null).map(k=>`<span class="chip chip--soft" style="height:30px;font-size:13px">${{grammar:'Grammar',vocab:'Words',reading:'Reading',listening:'Listening'}[k]}: <strong style="margin-left:4px">${LEVELS[S.place.levels[k]]}</strong></span>`).join('')}</div>`:''}<div class="card card--pad0 list">${GRAMMAR.map((L,i)=>{const b=S.gram.best[L.id],isCur=i===S.gram.cur;
      return `<button class="row${b>=PASS?' done':''}" data-act="eng-lesson" data-i="${i}"><span class="row__ic num" style="font-weight:700">${b>=PASS?ic('check'):i+1}</span>
        <span class="grow"><span class="row__t">${esc(L.t)}</span><span class="row__s" style="display:block">${esc(L.s)}</span></span>
        <span class="row__end">${isCur?'<span class="chip chip--lime" style="height:26px;font-size:12.5px">Now</span>':''}${(S.gram.placed||{})[L.id]&&!(b>=PASS)?'<span class="chip chip--soft" style="height:26px;font-size:12.5px">Placed</span>':''}${L.adv&&!isCur&&!(b>=PASS)?'<span class="chip chip--soft" style="height:26px;font-size:12.5px">Adv</span>':''}${bestChip(b)}${ic('caret-right')}</span></button>`}).join('')}</div>
    <p class="small muted">Pass a lesson test with ${PASS}% to move to the next lesson. Already know a later lesson? Score ${SKIP}% on its test to skip ahead. You can open any lesson at any time.</p>`;
  }
  return `<div class="wrap">${pageHero('english',`English, day ${day}`,`Read, learn, then test yourself. Airline tests check grammar, words and short reading.`)}
    ${learnSeg()}
    ${tabs}${body}</div>`;
};
ACT['eng-tab']=el=>{U.eng.tab=el.dataset.v;Voice.stop();render()};
ACT['eng-lesson']=el=>{U.eng.lesson=+el.dataset.i;U.eng.tab='lesson';render();const c=$('#lesson-card');if(c)c.scrollIntoView({block:'start'})};
ACT['set-hide']=el=>{S.set.hide=!S.set.hide;save();el.setAttribute('aria-checked',!!S.set.hide)};
ACT['read-new']=()=>{const r=fresh();Voice.stop();Quiz.stop();U.quiz=null;U.eng.passage=r.pick(PASSAGES)(r);U.eng.tab='lesson';render();$('#main').scrollTop=0;toast('New paragraph ready')};
ACT['read-say']=async el=>{
  if(el.dataset.on){Voice.stop();return}
  el.dataset.on='1';el.innerHTML=ic('stop-f')+'Stop';
  const ok=await Voice.speak([{t:curPassage().text}],{rate:Math.min(S.set.rate,.95)});
  const b=$('#read-say');if(b){delete b.dataset.on;b.innerHTML=ic('speaker-high')+'Listen'}
  if(!ok&&!Voice.can)toast('This browser has no English voice. Open WINGRA in Chrome or Safari to listen.');
};
ACT['read-test']=()=>{const p=curPassage(),hide=S.set.hide;Voice.stop();
  Quiz.start({sec:'reading',title:'Reading test · '+p.title,questions:p.qs.map(q=>hide?q:Object.assign({},q,{pre:p.text})),meta:{k:p.ai?'ai':'gen'},again:'read-new',againLabel:'Read a new paragraph'})};
ACT['gram-test']=el=>grammarExam(el&&el.dataset.i!=null?+el.dataset.i:(U.quiz&&U.quiz.cfg.meta?Math.max(0,GRAMMAR.findIndex(l=>l.id===U.quiz.cfg.meta.l)):S.gram.cur));
ACT['words-test']=()=>wordsExam();
ACT['mock-test']=()=>mockExam();
const AI_TOPICS=['a delayed flight','a passenger with a special meal','a lost item on board','a passenger who feels unwell','a crew briefing','a first-time flyer','an assessment day','a duty-free sale','a child travelling alone',
  'a layover in a new city','a seat change request','a late passenger at the gate','helping a passenger in a wheelchair','a cabin crew training day','a full flight with not enough locker space','a hotel receptionist who becomes cabin crew'];
function aiBusy(id,on,label,icn){const b=$('#'+id);if(!b)return;b.disabled=on;b.innerHTML=on?ic('spinner-gap','spin')+'Writing…':ic(icn||'sparkle')+label}
ACT['read-ai']=async()=>{
  if(!AI.on)return;aiBusy('read-ai',true);
  try{
    const d=await AI.json(`You write practice material for a cabin crew candidate who is preparing for the English tests of UAE airlines (Emirates, Etihad, flydubai, Air Arabia). The learner has basic English, CEFR A2 moving to B1.
Write ONE new reading passage of 90 to 120 words about this situation: ${fresh().pick(AI_TOPICS)}. Use short sentences and common words. Include concrete details such as names, times, numbers and places.
Then write 5 multiple-choice questions about the passage: 3 detail questions, 1 question on the meaning of a word from the passage, and 1 question about why something happened. Each question has exactly 4 options and exactly one correct option, and the correct option must be clearly supported by the passage.
Reply with only JSON in this shape: {"title":"short title","text":"the passage","questions":[{"q":"question","options":["a","b","c","d"],"answer":0,"why":"one short sentence that explains the answer"}]} where "answer" is the index (0 to 3) of the correct option.`,{modelTier:'quick'});
    const qs=d&&aiQs(d.questions,4);
    if(!qs||typeof d.text!=='string'||d.text.length<200)throw {code:'invalid_json'};
    U.eng.passage={title:String(d.title||'AI paragraph').slice(0,60),text:d.text.slice(0,1400),qs:qs.slice(0,5),ai:true};U.eng.tab='lesson';render();$('#main').scrollTop=0;
  }catch(e){toast(AI.msg(e));aiBusy('read-ai',false,'AI paragraph')}
};
ACT['gram-ai']=async el=>{
  if(!AI.on)return;const idx=+el.dataset.i,L=GRAMMAR[idx];el.disabled=true;el.innerHTML=ic('spinner-gap','spin')+'Writing questions…';
  try{
    const d=await AI.json(`Write 8 multiple-choice grammar questions for a basic English learner (CEFR A2 to B1) who is preparing for a UAE airline cabin crew English test.
Grammar point: "${L.t}" (${L.s}). The rules to test: ${L.pts.join(' ')}
Every sentence must be about airports, flights, cabin crew work, hotels or customer service. Each question is one sentence with one blank written as ___ and exactly 4 options. Exactly one option must be correct in standard English, and the other three must be clearly wrong, so there is no doubt about the answer.
Reply with only JSON: {"questions":[{"q":"sentence with ___","options":["a","b","c","d"],"answer":0,"why":"one short sentence with the rule"}]} where "answer" is the index (0 to 3) of the correct option.`,{modelTier:'default'});
    const qs=d&&aiQs(d.questions,5);if(!qs)throw {code:'invalid_json'};
    Quiz.start({sec:'grammar',title:'Grammar test · '+L.t+' (AI questions)',questions:qs.slice(0,8),meta:{l:L.id,k:'ai'},again:'gram-test',againLabel:'New test on this lesson',onDone:res=>gramDone(idx,res)});
  }catch(e){toast(AI.msg(e));el.disabled=false;el.innerHTML=ic('sparkle')+'New AI questions on this lesson'}
};
LEAVE.english=()=>{U.eng.lesson=null;if(typeof CabRec!=='undefined'&&CabRec.mr){try{CabRec.mr.stop()}catch(x){}}};

/* ---------- WINGRA placement test: sets the starting lesson and a level per skill (does not count in Results) ---------- */
const levelOf=p=>p>=90?3:p>=75?2:p>=50?1:0;
function placeCard(){
  if(S.place||U.eng.placeHide)return '';
  return `<div class="card card--lime stack--s stack"><div class="between"><h3>Find your level</h3>${pi('exam','big')}</div>
    <p class="small">A 20-minute placement test: grammar, cabin crew words, reading and listening (turn your silent switch off). WINGRA then skips what you already know and starts you at the right lesson. It does not count in your Results.</p>
    <div class="cluster"><button class="btn btn--s" data-act="place-start">${ic('play')}Start the placement test</button><button class="btn btn--soft btn--s" data-act="place-later">Later</button></div></div>`;
}
function placeQuestions(){
  const r=fresh(),qs=[];
  PLACE_BANDS.forEach((B,bi)=>{const pool=[];for(let i=B.from;i<=Math.min(B.to,GRAMMAR.length-1);i++)GRAMMAR[i].qs.forEach(q=>pool.push([q,i]));
    r.sample(pool,6).forEach(([q,i])=>qs.push(Object.assign(shuffleQ(gq(q),r),{part:'grammar',band:bi,pre:'Grammar'})))});
  const step=Math.floor(VOCAB.length/15);
  for(let k=0;k<15;k++){const w=VOCAB[Math.min(VOCAB.length-1,k*step+r.int(0,step-1))],wr=r.sample(VOCAB.filter(x=>x!==w),5).map(x=>x[1]);
    qs.push(Object.assign(mc(r,`What does “${w[0]}” mean?`,w[1],wr,`${w[0]}: ${w[1]}. Example: ${w[2]}`),{part:'vocab',pre:'Cabin crew words'}))}
  [.9,1,1.15].forEach((rate,k)=>{const cl=r.pick(CLIPS)(r),cq=r.shuffle(cl.qs.slice()).slice(0,3);
    cq.forEach((q,j)=>qs.push(Object.assign({},q,{part:'lis',pre:'Listening '+(k+1)+' of 3'+(k?' · a little faster':''),audio:{lines:cl.lines,rate,first:j===0}})))});
  const p=PASSAGES[r.int(0,PASSAGES.length-1)](r);
  p.qs.forEach(q=>qs.push(Object.assign({},q,{part:'read1',pre:p.text})));
  PLACE_READ.qs.forEach(q=>qs.push(Object.assign(shuffleQ(gq(q),r),{part:'read2',pre:PLACE_READ.text})));
  return qs;
}
function placeDone(res){
  const by=k=>res.items.filter(i=>i.q.part===k),pct=a=>a.length?Math.round(a.filter(i=>i.ok).length/a.length*100):0;
  let passed=0;for(let b=0;b<PLACE_BANDS.length;b++){const it=res.items.filter(i=>i.q.part==='grammar'&&i.q.band===b);if(it.filter(i=>i.ok).length>=5)passed++;else break}
  const startIdx=passed>=PLACE_BANDS.length?GRAMMAR.length-1:PLACE_BANDS[passed].from;
  S.gram.placed=S.gram.placed||{};for(let i=0;i<startIdx;i++)S.gram.placed[GRAMMAR[i].id]=true;
  if(startIdx>S.gram.cur)S.gram.cur=startIdx;
  const gl=passed===0?0:passed<=2?1:passed<=4?2:3,vl=levelOf(pct(by('vocab'))),rd=by('read1').concat(by('read2')),rc=rd.filter(i=>i.ok).length,
    rl=rc>=9?3:rc>=7?2:rc>=5?1:0;
  S.place={t:Date.now(),levels:{grammar:gl,vocab:vl,reading:rl},start:startIdx,scores:{grammar:pct(by('grammar')),vocab:pct(by('vocab')),reading:pct(rd)}};
  const lc=by('lis').filter(i=>i.ok).length,ll=lc>=8?3:lc>=6?2:lc>=4?1:0;S.place.levels.listening=ll;S.place.scores.listening=pct(by('lis'));
  if(ll>=2){S.set.rate=ll>=3?1.1:1;S.set.readalong=false}else{S.set.rate=.9}
  U.eng.lesson=null;save();
  const row=(n,l,p)=>`<div class="between"><span>${n}</span><span class="cluster"><span class="small muted num">${p}%</span><span class="chip chip--${l>=2?'lime':'soft'}" style="height:26px;font-size:12.5px">${LEVELS[l]}</span></span></div>`;
  return `<div class="card stack"><h3>Your levels</h3>
    ${row('Grammar',gl,S.place.scores.grammar)}${row('Cabin crew words',vl,S.place.scores.vocab)}${row('Reading',rl,S.place.scores.reading)}${row('Listening',ll,S.place.scores.listening)}
    <p class="small">You start the grammar course at <strong>${esc(GRAMMAR[S.gram.cur].t)}</strong> (lesson ${S.gram.cur+1} of ${GRAMMAR.length}).${startIdx>0?` Lessons 1 to ${startIdx} are marked “Placed”: open them any time to review.`:''}</p>
    <p class="small muted">${ll>=3?'Listening now plays slightly faster than normal, with the read-along text off.':ll>=2?'Listening now plays at normal speed with the read-along text off.':'Listening plays a little slower to start, with the read-along available.'}</p>
    <p class="small muted">This test does not count in Results. You can retake it from Settings.</p></div>`;
}
ACT['place-start']=()=>{Voice.stop();Quiz.start({title:'Placement test',questions:placeQuestions(),onDone:res=>placeDone(res)})};
ACT['place-later']=()=>{U.eng.placeHide=true;render()};

ACT['q-audio']=()=>{const z=U.quiz;if(!z)return;const q=z.cfg.questions[z.i];if(!q||!q.audio)return;Voice.stop();
  Voice.speak(q.audio.lines.map(l=>({t:l.t,v:l.v||0})),{rate:q.audio.rate}).then(ok=>{if(!ok)toast('No sound? Turn off your silent switch and try again.')})};
