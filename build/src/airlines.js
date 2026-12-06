/* ---------- A. Airlines: facts from each airline's careers page, UAE news and candidate reports. Checked 17 Nov 2026. ---------- */
const CHECKED='17 November 2026';
const AIRLINES=[
{id:'airarabia',code:'G9',name:'Air Arabia',base:'Sharjah',type:'Low-cost · Airbus A320 and A321',first:true,
  hook:'Welcomes fresh graduates. Based in your city.',
  quick:[['Age','20 to 29 without experience, up to 33 with experience'],['Height','160 cm women · 170 cm men'],['Experience','Not required'],['Education','Diploma or Higher Secondary']],
  rule:{minAge:20,maxAge:29,maxAgeExp:33,hF:160,hM:170,exp:0},
  req:['Age about 20 to 29 without experience, up to 33 with experience. Some adverts say 18+, so follow the exact job advert.','Height at least 160 cm for women and 170 cm for men.','Diploma or Higher Secondary certificate. Fresh graduates are welcome.','Fluent English. Arabic is preferred for the Sharjah hub.','Medically and physically fit, with clear skin, as the adverts say.','Able to swim with a flotation aid.','No visible tattoos in uniform.','Experience is not required, but customer service work is an advantage.'],
  steps:['Apply online, or attend a recruitment drive when one is announced.','Shortlisted candidates get an email with the place and time 2 to 3 days before.','Introduction by the recruitment team.','English and maths test.','Grooming check.','One-to-one HR interview.'],
  test:['Candidates report a written English test and a maths test on the same day.','Maths is everyday arithmetic: money, change, percentages and time.','Air Arabia crew have onboard sales targets, so expect money and selling questions. Selling food and duty-free is part of the job.'],
  pay:['Air Arabia does not publish cabin crew pay.','Numbers on blogs run from AED 4,000 to AED 15,000 a month, which means nobody outside really knows.','A housing allowance is reported, but not confirmed. Ask for the full package at offer stage.','Training is reported as 6 to 8 weeks.'],
  qs:['Tell me about yourself.','Why do you want to work with Air Arabia as cabin crew?','How do you overcome cultural differences?','How would you sell a product to a passenger who says no?'],
  facts:['Founded on 3 February 2003 in Sharjah. First flight in October 2003.','The first and largest low-cost airline in the Middle East and North Africa.','Group CEO: Adel Al Ali. Chairman: Sheikh Abdullah bin Mohamed Al Thani.','About 96 Airbus A320-family aircraft (August 2026), with 120 more on order.','Hubs in the UAE (Sharjah, Abu Dhabi, Ras Al Khaimah), Morocco, Egypt and Pakistan. More than 200 routes.','Carried 21.8 million passengers in 2025.'],
  url:'https://www.airarabiagroupcareers.com',mail:'@airarabia.com'},
{id:'flydubai',code:'FZ',name:'flydubai',base:'Dubai',type:'Low-cost · Boeing 737 only',
  hook:'Needs 1 year of customer service work.',
  quick:[['Age','21 or older'],['Height','158 cm'],['Experience','1 year customer service'],['Education','High school diploma']],
  rule:{minAge:21,h:158,exp:12},
  req:['At least 21 years old.','Height at least 158 cm.','High school diploma is essential.','1 year of customer service experience, ideally in aviation, hospitality or retail.','Fluent written and spoken English. Other languages are an advantage.','Confident in the water when wearing a life jacket.','Well groomed, with no visible tattoos in uniform.','Valid passport, and able to pass an aero-medical examination.','Willing to work nights, weekends and holidays, and to live in Dubai.'],
  steps:['Online application.','Online psychometric tests.','Video interview you record at home.','Application review.','Final assessment day for shortlisted candidates.'],
  test:['English test of about 15 minutes: multiple-choice grammar with about 15 seconds per question, then two reading paragraphs.','A flight timing section: 2 questions with about 2 minutes each. Practise these in Numerical.','Video interview: usually 2 questions, 1 minute to prepare and 3 minutes to answer each.','Assessment day: height, tattoo and dress check, role-play games, language test, maths test, final interview.'],
  pay:['Fixed pay of AED 8,275 a month (basic salary, housing and transport).','Flying pay of about AED 4,500 a month at around 90 hours, so about AED 12,775 in a typical month.','Open-ended contract, 30 days of paid leave, yearly ticket, medical insurance, staff travel.','Training bond of about AED 9,700 in the first year. Read the contract before you sign.'],
  qs:['Tell me about your customer service experience.','Why flydubai?','Tell me about a time you helped an unhappy customer.','How do you handle working nights and weekends?'],
  facts:['Founded in 2008 by the Government of Dubai. First flights in 2009.','CEO: Ghaith Al Ghaith. Chairman: Sheikh Ahmed bin Saeed Al Maktoum.','97 aircraft, all Boeing 737.','About 140 destinations in 58 countries.','Carried a record 15.7 million passengers in 2025.'],
  url:'https://careers.flydubai.com',mail:'@flydubai.com'},
{id:'emirates',code:'EK',name:'Emirates',base:'Dubai',type:'Full service · A380, Boeing 777, A350',
  hook:'Needs 1 year of experience and a 212 cm reach.',
  quick:[['Age','21 or older'],['Height','160 cm, reach 212 cm'],['Experience','1 year hospitality or customer service'],['Education','High school, Grade 12']],
  rule:{minAge:21,h:160,exp:12,reach:212},
  req:['At least 21 years old.','At least 160 cm tall, and able to reach 212 cm high.','At least 1 year of hospitality or customer service experience.','High school (Grade 12) education or higher.','Fluent written and spoken English. Other languages are an advantage.','No visible tattoos while in uniform.','Able to meet the UAE employment visa requirements.'],
  steps:['Apply online. Dubai events are invite only.','Introduction: the role, life as crew, life in Dubai.','Assessment: group activities and an online test at the venue.','Height and reach check, and a tattoo check.','Final interview about you and why you want to join.'],
  test:['Candidates report about 30 multiple-choice questions in about 20 minutes.','Topics: grammar, vocabulary and basic reading. Most people call it simple to moderate.','Bring a valid ID, and keep digital copies on your phone: CV in English, education certificate, passport copy.','People are sent home after each stage, so every stage counts.'],
  pay:['Basic salary AED 4,980 a month.','Flying pay AED 69.6 an hour, for about 80 to 100 hours a month.','Average total about AED 11,244 a month. Check: 4,980 + (90 × 69.6) = 11,244.','Free shared furnished flat with your own bedroom, plus transport to work.','30 days of leave, one free yearly ticket, medical, dental and life cover.','Training is 7.5 weeks in Dubai.'],
  qs:['Why do you want to join Emirates?','What do you know about Emirates?','Tell me about yourself.','A customer asks for a product from a higher cabin. What do you do?','Are you willing to serve alcohol on board?','Which place would you like to fly to as crew, and why?','Tell me about a time teamwork was needed.','Which celebrity would you like to meet on board?'],
  facts:['Founded in 1985. Hub: Dubai International (DXB).','Chairman and CEO: Sheikh Ahmed bin Saeed Al Maktoum. President: Sir Tim Clark.','The world’s biggest operator of the Airbus A380. Also flies Boeing 777 and Airbus A350.','Slogan: Fly Better.','2025–26: 152 cities in 80 countries, 53.2 million passengers, 277 aircraft, about 25,000 cabin crew.'],
  url:'https://www.emiratesgroupcareers.com/cabin-crew/',mail:'@emirates.com'},
{id:'etihad',code:'EY',name:'Etihad Airways',base:'Abu Dhabi',type:'Full service · mixed Airbus and Boeing fleet',first:true,
  hook:'No experience required. No reach test listed.',
  quick:[['Age','21 or older when you apply'],['Height','163 cm'],['Experience','Not required'],['Education','High school, Grade 12']],
  rule:{minAge:21,h:163,exp:0},
  req:['At least 21 years old at the time you apply.','Height at least 163 cm. The official page lists no arm reach test.','High school graduate (Grade 12 or equal).','Fluent in spoken and written English.','No visible tattoos in uniform. Covering them with make-up or a bandage is not allowed.','Experience is not required.','Recruiter adverts add: able to swim with a flotation device, and willing to serve alcohol.'],
  steps:['Complete the online application on careers.etihad.com.','If your application stands out, you get an invitation to an assessment day.','Sign-in and height check.','Group activities.','Aptitude and English tests.','Final interview about your experience and motivation.'],
  test:['Candidates report multiple-choice English with a short reading passage, at a basic level.','One guide describes a dialogue with missing words plus a reading text.','Each person may get one question to answer on the spot, with no time to prepare.','Common reasons for failing: weak English, and no customer service story to tell.'],
  pay:['Etihad lists a tax-free salary, a home in Abu Dhabi and three-year renewable contracts.','It does not publish the salary split. One 2026 guide quotes up to AED 10,000 a month.','Ask the recruiter for the exact package at offer stage.','Events on the careers page now: Porto on 8 December 2026 and Lisbon on 10 December 2026. Watch for new Abu Dhabi dates.'],
  qs:['Why Etihad, and not another airline?','Tell me about a time you gave great service.','What does safety mean to you?','How would you look after a guest from another culture?'],
  facts:['Founded in 2003. Hub: Zayed International Airport, Abu Dhabi (AUH).','Chief Executive: Antonoaldo Neves.','2025: 22.4 million passengers and a profit after tax of AED 2.6 billion.','About 127 aircraft and around 110 destinations by early 2026. The plan is to double the fleet by 2030.','Etihad says it is not linked to any cabin crew academy, so you do not need to pay one.'],
  url:'https://careers.etihad.com/teams/cabin-crew',mail:'@etihad.ae'}
];
const DOCS=['Passport valid for more than 1 year','Emirates ID copy','School and university certificates','CV in English, 1 to 2 pages, with a professional photo','Passport-size photo','Full-length photo in business clothes','Digital copies of everything on my phone (PDF)'];
function eligibility(a){
  const p=S.profile,age=parseFloat(p.age),h=parseFloat(p.height),ex=parseFloat(p.exp)||0,r=a.rule,out=[];
  if(isNaN(age)||isNaN(h))return null;
  let okAge=age>=r.minAge;if(r.maxAge){const mx=ex>=12?r.maxAgeExp:r.maxAge;okAge=okAge&&age<=mx}
  out.push([okAge,'Age']);
  const need=r.h||(p.sex==='f'?r.hF:r.hM);out.push([h>=need,'Height '+need+' cm']);
  if(r.exp)out.push([ex>=r.exp,'1 year experience']);
  if(r.reach&&p.reach)out.push([parseFloat(p.reach)>=r.reach,'Reach 212 cm']);
  return out;
}
function airCard(a){
  const e=eligibility(a),ok=e&&e.every(x=>x[0]);
  return `<button class="row" data-act="air-open" data-id="${a.id}"><span class="row__ic row__ic--logo">${pi(a.id)}</span>
    <span class="grow"><span class="row__t">${esc(a.name)}</span><span class="row__s" style="display:block">${esc(a.base)} · ${esc(a.hook)}</span>
    ${e?`<span class="cluster" style="margin-top:6px">${e.map(x=>`<span class="chip chip--${x[0]?'good':'bad'}" style="height:26px;font-size:12.5px">${ic(x[0]?'check':'x')}${esc(x[1])}</span>`).join('')}</span>`:''}</span>
    <span class="row__end">${a.first?'<span class="chip chip--lime" style="height:26px;font-size:12.5px">Apply first</span>':''}${ic('caret-right')}</span></button>`;
}
function airDetail(a){
  const acc=(t,icn,body,open)=>`<details class="acc"${open?' open':''}><summary>${ic(icn)}${esc(t)}${ic('caret-right','caret')}</summary><div class="acc__b">${body}</div></details>`;
  const ul=l=>`<ul class="bullets">${l.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
  return `<div class="wrap">
    <section class="ph ph--detail im-${a.id}">
      <div class="ph__top"><button class="roundbtn roundbtn--glass" data-act="air-open" data-id="" aria-label="All airlines">${ic('arrow-left')}</button><span class="airlogo airlogo--s">${pi(a.id)}</span></div></section>
    <div class="detail-head"><p class="eyebrow-row" style="justify-content:center"><span>${esc(a.base)} · ${esc(a.code)}</span></p><h1 class="display display--c">${esc(a.name)}</h1><p class="muted center">${esc(a.type)}</p>
      <div class="chips chips--c">${a.quick.map(q=>`<span class="pill pill--info"><strong>${esc(q[0])}</strong> ${esc(q[1])}</span>`).join('')}</div></div>
    <div class="card card--pad0">
      ${acc('Requirements','list-checks',ul(a.req),true)}
      ${acc('Recruitment steps','steps',`<ol class="steps">${a.steps.map(x=>`<li><span>${esc(x)}</span></li>`).join('')}</ol>`)}
      ${acc('The tests','exam',ul(a.test)+`<div class="cluster" style="margin-top:12px"><button class="btn btn--s" data-act="go" data-r="english">Practise English</button><button class="btn btn--s btn--soft" data-act="go" data-r="numbers">Practise maths</button></div>`)}
      ${acc('Pay and benefits','coins',ul(a.pay))}
      ${acc('Interview questions candidates report','chat-circle-text',ul(a.qs)+`<button class="btn btn--s" style="margin-top:12px" data-act="go" data-r="video">${ic('video-camera')}Practise on video</button>`)}
      ${acc('Company facts for your interview','lightbulb',ul(a.facts)+`<p class="small muted" style="margin-top:10px">Fleet and route numbers change every month. Check them again in the week before your interview.</p>`)}
    </div>
    <a class="btn btn--block" href="${a.url}" target="_blank" rel="noopener">${ic('arrow-square-out')}Open the official careers page</a>
    <div class="note">${ic('shield-check')}<span>${esc(a.name)} never asks you for money. Real emails end with <strong>${esc(a.mail)}</strong>.</span></div>
  </div>`;
}
VIEWS.airlines=()=>{
  if(U.air.open){const a=AIRLINES.find(x=>x.id===U.air.open);if(a)return airDetail(a)}
  const p=S.profile,cmp=[['Crew base',a=>a.base],['Minimum age',a=>a.quick[0][1]],['Height',a=>a.quick[1][1]],['Experience',a=>a.quick[2][1]],['Education',a=>a.quick[3][1]],
    ['English test',a=>({airarabia:'English and maths test',flydubai:'About 15 min, plus flight timing maths',emirates:'About 30 questions in 20 min',etihad:'Aptitude and English tests'})[a.id]],
    ['Starting pay',a=>({airarabia:'Not published',flydubai:'About AED 12,775 a month',emirates:'About AED 11,244 a month',etihad:'Reported up to AED 10,000'})[a.id]],
    ['Housing',a=>({airarabia:'Allowance reported',flydubai:'Allowance inside the pay',emirates:'Free shared flat',etihad:'A home in Abu Dhabi'})[a.id]]];
  return `<div class="wrap">
    ${pageHero('airlines',`The four UAE airlines`,`Rules, tests and pay for Air Arabia, flydubai, Emirates and Etihad. Checked on ${CHECKED}.`)}
    <div class="carousel" aria-label="Airlines">${AIRLINES.map(x=>`<button class="ac im-${x.id}" data-act="air-open" data-id="${x.id}"><span class="ac__top"><span class="airlogo airlogo--s">${pi(x.id)}</span>${x.first?'<span class="glass">Apply first</span>':''}</span>
      <span class="ac__in"><span class="ac__k">${esc(x.base)}</span><span class="ac__t">${esc(x.name)}</span><span class="ac__s">${esc(x.hook)}</span></span><span class="roundbtn roundbtn--glass ac__go">${ic('arrow-right')}</span></button>`).join('')}</div>
    <div class="card card--lime stack--s stack"><h3>Where to apply first</h3><p>Etihad and Air Arabia do not ask for work experience. Emirates and flydubai ask for 1 year of customer service work, so a part-time job now opens both doors later.</p></div>
    <div class="card stack"><div class="between"><h3>Check yourself against each airline</h3>${ic('ruler')}</div>
      <div class="grid2">
        <div class="field"><label for="p-age">Age</label><input id="p-age" class="input" inputmode="numeric" data-input="prof" data-k="age" value="${esc(p.age)}" placeholder="22"></div>
        <div class="field"><label for="p-h">Height in cm</label><input id="p-h" class="input" inputmode="numeric" data-input="prof" data-k="height" value="${esc(p.height)}" placeholder="172"></div>
        <div class="field"><label for="p-exp">Customer service work, months</label><input id="p-exp" class="input" inputmode="numeric" data-input="prof" data-k="exp" value="${esc(p.exp)}" placeholder="0"></div>
        <div class="field"><label for="p-reach">Reach on tiptoes, cm</label><input id="p-reach" class="input" inputmode="numeric" data-input="prof" data-k="reach" value="${esc(p.reach)}" placeholder="Optional"></div>
      </div>
      <div class="field"><span class="label">Air Arabia sets height by</span>${seg([['m','Men, 170 cm'],['f','Women, 160 cm']],p.sex,'prof-sex')}</div>
      <p class="small muted">To measure reach: mark 212 cm on a wall, stand on tiptoes and touch it with one hand.</p></div>
    <div class="card card--pad0 list" id="air-list">${AIRLINES.map(airCard).join('')}</div>
    <div class="sect-h"><h2>Side by side</h2></div>
    <div class="tblwrap"><table class="tbl"><thead><tr><th></th>${AIRLINES.map(a=>`<th>${esc(a.name)}</th>`).join('')}</tr></thead>
      <tbody>${cmp.map(r=>`<tr><th>${r[0]}</th>${AIRLINES.map(a=>`<td class="wrapc">${esc(r[1](a))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
    <p class="small muted">No airline publishes its real test papers or pass marks. The test details come from what candidates report, and can change.</p>
    <div class="sect-h"><h2>Before the assessment day</h2></div>
    <div class="card card--pad0">
      <details class="acc"><summary>${ic('identification-card')}My documents${ic('caret-right','caret')}</summary><div class="acc__b stack--s stack">
        ${DOCS.map((d,i)=>`<button class="switch" role="switch" aria-checked="${!!S.docs[i]}" data-act="doc" data-i="${i}"><span>${esc(d)}</span><i></i></button>`).join('')}</div></details>
      <details class="acc"><summary>${ic('user')}Dress and grooming${ic('caret-right','caret')}</summary><div class="acc__b"><ul class="bullets">
        <li>Men: suit, tie, polished shoes, short tidy hair, clean shave or a very neat beard.</li><li>Women: knee-length skirt or tailored dress, closed heels, hair in a neat bun, natural make-up.</li>
        <li>No visible tattoos. Etihad does not allow make-up or plasters over them.</li><li>Bring a printed CV and photos as well as the digital copies.</li><li>Smile, stand straight and greet everyone, from the door to the interview room.</li></ul></div></details>
      <details class="acc"><summary>${ic('star')}How to answer: the STAR method${ic('caret-right','caret')}</summary><div class="acc__b stack"><ol class="steps">
        <li><span><strong>Situation.</strong> Where were you, and what happened?</span></li><li><span><strong>Task.</strong> What did you need to do?</span></li>
        <li><span><strong>Action.</strong> What did you do? Say “I”, not “we”.</span></li><li><span><strong>Result.</strong> How did it end, and what did you learn?</span></li></ol>
        <p class="small muted">Keep each answer to 1 or 2 minutes. Have 4 or 5 real stories ready from work, university, volunteering or family.</p></div></details>
      <details class="acc"><summary>${ic('users-three')}Group exercises${ic('caret-right','caret')}</summary><div class="acc__b"><ul class="bullets">
        <li>Tasks are things like ranking items for a desert island, or planning an event.</li><li>Recruiters watch how you behave. The right answer matters less.</li>
        <li>Speak early, and invite quiet people in: “What do you think, Ahmed?”</li><li>Keep an eye on the time and sum up at the end.</li><li>Do not take over the group, and do not stay silent.</li></ul></div></details>
      <details class="acc"><summary>${ic('shield-check')}Stay safe from fake recruiters${ic('caret-right','caret')}</summary><div class="acc__b"><ul class="bullets">
        <li>None of the four airlines charges a fee at any stage.</li><li>Real emails come only from @airarabia.com, @flydubai.com, @emirates.com and @etihad.ae.</li>
        <li>Warning signs: WhatsApp recruiters, a job offer without an interview, a “guaranteed” job, any request for money.</li><li>UAE labour law bans employers from charging workers recruitment fees.</li><li>Inside the UAE, always apply on the official careers site.</li></ul></div></details>
      <details class="acc"><summary>${ic('repeat')}If you are not selected${ic('caret-right','caret')}</summary><div class="acc__b"><ul class="bullets">
        <li>Ask yourself which stage you stopped at, and train that skill here.</li><li>Guides citing the Emirates FAQ say you can apply again after about 6 months.</li><li>Many crew were hired on their second or third try.</li></ul></div></details>
    </div>
  </div>`;
};
ACT['air-open']=el=>{const id=el.dataset.id||null;swap(()=>{U.air.open=id;render();$('#main').scrollTop=0},id?'fwd':'back')};
ACT.doc=el=>{const i=el.dataset.i;S.docs[i]=!S.docs[i];save();el.setAttribute('aria-checked',!!S.docs[i])};
INP.prof=el=>{S.profile[el.dataset.k]=el.value.replace(/[^\d.]/g,'');save();const l=$('#air-list');if(l)l.innerHTML=AIRLINES.map(airCard).join('')};
ACT['prof-sex']=el=>{S.profile.sex=el.dataset.v;save();render()};
LEAVE.airlines=()=>{U.air.open=null;U.air.cv=false};
