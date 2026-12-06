/* ---------- WINGRA step 8: Career English (Cabin topic) + CV builder (Airlines page) ---------- */
CABIN.push({id:'career',t:'Career English',s:'Emails, incident reports, briefings and leading a team',ic:'briefcase',
 when:['Use this English at work once you are hired: writing to managers, reporting incidents, answering in briefings, and later leading a team as senior crew.','Work emails should be polite, short and clear: a greeting, the point in the first sentence, any details, and a polite close.','Reports and briefing answers must be factual and confident. No guessing and no long stories.'],
 models:[
  {t:'Email: asking to swap a roster',when:'When you need a different flight or day off, and a colleague has agreed to swap.',text:'Subject: Roster swap request – 14 March\n\nDear Crew Scheduling Team,\n\nI would like to request a swap of my flight G9 512 on 14 March with my colleague Sara Ali (staff number 45821), who has agreed to the change.\n\nPlease let me know if you need any further information.\n\nKind regards,\nKhalifa Iqbal\nStaff number 45790'},
  {t:'Email: reporting sick',when:'When you are not fit to fly. Do it as early as possible and follow your airline’s sick procedure.',text:'Subject: Sick report – Khalifa Iqbal, 14 March\n\nDear Crew Control,\n\nI am unwell with a high fever and will not be fit to operate my flight G9 512 today. I will see a doctor this morning and send the medical certificate as soon as I have it.\n\nI apologise for the short notice.\n\nKind regards,\nKhalifa Iqbal'},
  {t:'Email: following up after an interview',when:'One or two days after an assessment day or final interview.',text:'Subject: Thank you – cabin crew assessment, 2 March\n\nDear Ms Ahmed,\n\nThank you for the opportunity to attend the cabin crew assessment day on 2 March. I enjoyed learning more about the role and the team, and I am even more motivated to join Air Arabia.\n\nI look forward to hearing from you.\n\nKind regards,\nKhalifa Iqbal'},
  {t:'Incident report (template)',when:'After any incident on board: illness, injury, damage, unruly behaviour. Write it the same day while you remember the details.',text:'Date and flight: 14 March, G9 512, Sharjah to Karachi\nTime and place: 15:20, row 23\nWhat happened: The passenger in 23C, a man of about sixty, said he had chest pain.\nWhat I did: I informed the senior cabin crew, gave oxygen as instructed and stayed with him. A doctor travelling in 14A examined him.\nResult: He felt better after 20 minutes. Ground medical staff met the aircraft on arrival.\nReported by: Khalifa Iqbal, cabin crew, door 2R'}],
 groups:[
  {h:'Briefing: answering the senior crew',items:[
   ['Brace command: “Brace! Brace! Heads down, stay down!”','A clear, exact answer.','The senior crew often asks safety questions in the briefing. Answer the exact words, confidently.'],
   ['The nearest defibrillator is in the forward galley, in the overhead locker.','Location answers: say exactly where.','Questions like “Where is the nearest…?” Know your aircraft before the briefing.'],
   ['I’m not sure; I’ll check the manual right away.','Honest when you do not know.','Never guess about safety. Admit it and check.']]},
  {h:'Leading a team (senior crew)',items:[
   ['Could you take care of the forward cabin while I handle this?','Delegating politely.','When you need a colleague to cover a task.'],
   ['Great job with that passenger. Next time, try offering an alternative a little earlier.','Feedback: praise first, then one clear improvement.','After the flight, in a short debrief.'],
   ['Let’s talk about this after the service, away from the passengers.','Handling conflict privately.','When two colleagues disagree in the galley.']]}],
 qs:[['What should the first sentence of a work email do?',['Say the main point','Tell a long story','Apologise many times','Ask about the weather'],0,'Get to the point quickly.'],
  ['Which closing is best for a work email?',['Kind regards,','Bye!!','See ya','Love,'],0,'“Kind regards” is professional.'],
  ['When should you write an incident report?',['The same day, while you remember the details','Next month','Only if asked twice','Never'],0,'Write it while the details are fresh.'],
  ['In a briefing you do not know an answer. What do you say?',['I’m not sure; I’ll check the manual right away.','Make up an answer','Say nothing','Ask a passenger'],0,'Never guess about safety.'],
  ['What is the best way to give feedback to a colleague?',['Praise first, then one clear improvement','Criticise in front of passengers','Only criticise','Say nothing'],0,'Kind and specific.'],
  ['Which detail must an incident report include?',['Time and place','Your opinion of the passenger','A joke','Your favourite meal'],0,'Facts: time, place, what happened, what you did, result.'],
  ['When should you send a thank-you email after an interview?',['One or two days after','Before the interview','A month later','Never'],0,'Soon after, while they still remember you.'],
  ['Two colleagues argue in the galley. What do you say?',['Let’s talk about this after the service, away from the passengers.','Stop it now!','Ignore it','Tell the passengers'],0,'Handle conflict privately.']]});

/* ---------- CV builder ---------- */
const CV_TIPS={profile:'Example: “Friendly economics graduate who speaks four languages, with 1 year of customer service experience in a busy café. Calm under pressure and passionate about helping people from every culture.”',
  job:'Start each point with an action word and add a number: “Served 80+ customers a day”, “Handled complaints calmly”, “Trained 3 new staff”.'};
function cvData(){S.cv=S.cv||{};const c=S.cv;c.edu=c.edu||[{}];c.jobs=c.jobs||[{}];if(c.photo==null)c.photo=true;
  if(c.langs==null)c.langs='English (fluent), Arabic (fluent), Urdu (native), Pashto (native)';if(c.name==null)c.name=S.name||'';return c}
function cvView(){const c=cvData(),f=(k,l,ph,t)=>`<div class="field"><label for="cv-${k}">${l}</label>${t==='area'?`<textarea id="cv-${k}" class="input" rows="4" data-input="cv" data-k="${k}" placeholder="${esc(ph||'')}">${esc(c[k]||'')}</textarea>`:`<input id="cv-${k}" class="input" data-input="cv" data-k="${k}" value="${esc(c[k]||'')}" placeholder="${esc(ph||'')}">`}</div>`;
  const row=(arr,key,fields)=>arr.map((x,i)=>`<div class="card card--soft stack--s stack">${fields.map(([k,l,ph,t])=>`<div class="field"><label>${l}</label>${t==='area'?`<textarea class="input" rows="3" data-input="cvrow" data-a="${key}" data-i="${i}" data-k="${k}" placeholder="${esc(ph)}">${esc(x[k]||'')}</textarea>`:`<input class="input" data-input="cvrow" data-a="${key}" data-i="${i}" data-k="${k}" value="${esc(x[k]||'')}" placeholder="${esc(ph)}">`}</div>`).join('')}
    ${arr.length>1?`<button class="btn btn--ghost btn--s" data-act="cv-del" data-a="${key}" data-i="${i}">${ic('trash')}Remove</button>`:''}</div>`).join('');
  return `<div class="wrap stack"><button class="btn btn--ghost btn--s" data-act="cv-close" style="width:max-content">${ic('arrow-left')}Back to Airlines</button>
    <div class="stack--s stack"><h1 class="display">My CV</h1><p class="muted">Fill this in once. WINGRA turns it into a clean one-page cabin crew CV you can save as a PDF.</p></div>
    <div class="card stack"><h3>Contact</h3>${f('name','Full name','Khalifa Iqbal')}${f('email','Email','name@gmail.com')}${f('phone','Phone','+971 …')}${f('city','City, country','Sharjah, UAE')}${f('nation','Nationality','Optional')}
      <button class="switch" role="switch" aria-checked="${!!c.photo}" data-act="cv-photo"><span><strong>Include my photo</strong><br><span class="small muted">UAE airlines usually ask for a photo, so it is common on Gulf cabin crew CVs. Uses your profile photo; a smart, smiling, plain-background photo works best.</span></span><i></i></button></div>
    <div class="card stack"><h3>Profile</h3><p class="small muted">${esc(CV_TIPS.profile)}</p>${f('profile','2 or 3 sentences about you','', 'area')}</div>
    <div class="card stack"><h3>Work experience</h3><p class="small muted">${esc(CV_TIPS.job)}</p>${row(c.jobs,'jobs',[['role','Job title','Sales assistant'],['company','Company, city','Café Bateel, Dubai'],['years','Dates','Jun 2025 – present'],['points','What you did (one per line)','Served 80+ customers a day\nHandled complaints calmly','area']])}
      <button class="btn btn--soft btn--s" data-act="cv-add" data-a="jobs">${ic('plus')}Add a job</button></div>
    <div class="card stack"><h3>Education</h3>${row(c.edu,'edu',[['degree','Degree or certificate','BSc Economics'],['school','School or university','University of Sharjah'],['years','Dates','2023 – 2027']])}
      <button class="btn btn--soft btn--s" data-act="cv-add" data-a="edu">${ic('plus')}Add education</button></div>
    <div class="card stack"><h3>Languages, skills and certificates</h3>${f('langs','Languages','')}${f('skills','Skills (comma between each)','Customer service, teamwork, first aid, cash handling')}${f('certs','Certificates (optional)','First aid (Red Crescent), 2026')}</div>
    <div class="cluster"><button class="btn" data-act="cv-print">${ic('arrow-square-out')}Save as PDF</button><button class="btn btn--soft ai-only" data-act="cv-ai" id="cv-ai">${ic('sparkle')}Improve with AI</button></div>
    <p class="small muted">On iPhone: tap “Save as PDF”, then in the print screen tap Share → Save to Files. If nothing happens, open WINGRA in Safari and try again there.</p>
    <div class="sect-h"><h2>Preview</h2></div><div class="cvpaper" id="cvprint">${cvHTML()}</div></div>`;
}
function cvHTML(){const c=cvData(),L=s=>(s||'').split('\n').map(x=>x.trim()).filter(Boolean);
  const jobs=c.jobs.filter(j=>j.role||j.company),edu=c.edu.filter(e=>e.degree||e.school);
  return `<div class="cv"><div class="cv__head">${c.photo&&S.photo?`<img class="cv__ph" src="${S.photo}" alt="">`:''}<div><div class="cv__name">${esc(c.name||'Your name')}</div><div class="cv__role">Cabin crew candidate</div>
    <div class="cv__contact">${[c.email,c.phone,c.city,c.nation?'Nationality: '+c.nation:''].filter(Boolean).map(esc).join(' · ')}</div></div></div>
    ${c.profile?`<div class="cv__sec"><div class="cv__h">Profile</div><p>${esc(c.profile)}</p></div>`:''}
    ${jobs.length?`<div class="cv__sec"><div class="cv__h">Experience</div>${jobs.map(j=>`<div class="cv__item"><div class="cv__row"><strong>${esc(j.role||'')}</strong><span>${esc(j.years||'')}</span></div><div class="cv__sub">${esc(j.company||'')}</div>${L(j.points).length?`<ul>${L(j.points).map(p=>`<li>${esc(p)}</li>`).join('')}</ul>`:''}</div>`).join('')}</div>`:''}
    ${edu.length?`<div class="cv__sec"><div class="cv__h">Education</div>${edu.map(e=>`<div class="cv__item"><div class="cv__row"><strong>${esc(e.degree||'')}</strong><span>${esc(e.years||'')}</span></div><div class="cv__sub">${esc(e.school||'')}</div></div>`).join('')}</div>`:''}
    ${c.langs?`<div class="cv__sec"><div class="cv__h">Languages</div><p>${esc(c.langs)}</p></div>`:''}
    ${c.skills?`<div class="cv__sec"><div class="cv__h">Skills</div><p>${esc(c.skills)}</p></div>`:''}
    ${c.certs?`<div class="cv__sec"><div class="cv__h">Certificates</div><p>${esc(c.certs)}</p></div>`:''}</div>`}
const cvRefresh=()=>{const p=$('#cvprint');if(p)p.innerHTML=cvHTML()};
INP.cv=el=>{cvData()[el.dataset.k]=el.value.slice(0,1200);save();cvRefresh()};
INP.cvrow=el=>{const c=cvData(),a=c[el.dataset.a][+el.dataset.i];if(a){a[el.dataset.k]=el.value.slice(0,1200);save();cvRefresh()}};
ACT['cv-open']=()=>{U.air.cv=true;render();$('#main').scrollTop=0};
ACT['cv-close']=()=>{U.air.cv=false;render();$('#main').scrollTop=0};
ACT['cv-add']=el=>{cvData()[el.dataset.a].push({});save();render()};
ACT['cv-del']=el=>{const c=cvData();c[el.dataset.a].splice(+el.dataset.i,1);save();render()};
ACT['cv-photo']=el=>{const c=cvData();c.photo=!c.photo;save();el.setAttribute('aria-checked',c.photo);cvRefresh()};
ACT['cv-print']=()=>{document.documentElement.classList.add('printing-cv');setTimeout(()=>{try{window.print()}catch(e){toast('Printing is not available here. Open WINGRA in Safari.')}
  setTimeout(()=>document.documentElement.classList.remove('printing-cv'),1500)},50)};
ACT['cv-ai']=async el=>{const c=cvData();el.disabled=true;el.innerHTML=ic('spinner-gap','spin')+'Improving…';
  try{const d=await AI.json(`You help a UAE cabin crew candidate improve his CV. Rewrite the profile (2-3 sentences, warm, professional, simple English) and each job's bullet points (start with an action verb, add realistic detail, no invented numbers unless given, max 4 bullets each). Keep all facts true to the input. Return JSON {"profile":"...","jobs":[["bullet","bullet"]]} with jobs in the same order.
Profile: ${c.profile||''}
Jobs: ${JSON.stringify(c.jobs.map(j=>({role:j.role,company:j.company,points:j.points})))}`);
    if(d&&d.profile)c.profile=String(d.profile).slice(0,1200);if(d&&Array.isArray(d.jobs))d.jobs.forEach((b,i)=>{if(c.jobs[i]&&Array.isArray(b))c.jobs[i].points=b.map(String).join('\n').slice(0,1200)});
    save();render();toast('Improved. Check that every line is still true.')}
  catch(e){toast(AI.msg?AI.msg(e):'AI could not answer.');el.disabled=false;el.innerHTML=ic('sparkle')+'Improve with AI'}};
(function(){const base=VIEWS.airlines;VIEWS.airlines=()=>{if(U.air.cv&&!U.air.open)return cvView();let h=base();if(U.air.open)return h;
  const card=`<button class="banner" data-act="cv-open">${ic('identification-card')}<div class="grow"><strong>My CV</strong><p class="small" style="opacity:.82;margin-top:2px">${S.cv&&S.cv.profile?'Edit your CV or save it as a PDF.':'Build a one-page cabin crew CV and save it as a PDF.'}</p></div>${ic('arrow-right')}</button>`;
  const i=h.indexOf('<div class="sect-h"><h2>My applications');return i>0?h.slice(0,i)+card+h.slice(i):h}})();
