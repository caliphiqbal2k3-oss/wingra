/* ---------- C. Listening: short voice notes, rebuilt with new details every time, then questions on what was said ---------- */
const SURN=['Hassan','Malik','Fernandez','Petrov','Rahman','Okafor','Silva','Nasser','Khalid','Jensen'];
const L_REASON=[['bad weather','Bad weather'],['a technical check','A technical check'],['heavy air traffic','Heavy air traffic'],['the late arrival of the aircraft','The aircraft arrived late'],['a problem with baggage loading','A baggage loading problem']];
const TAGS={time:['Times','Listen for a.m. and p.m., and for pairs like 2:15 and 2:50. Say the time again in your head as you hear it.'],
  number:['Numbers','Thirteen and thirty sound alike. Listen for the stress: thir-TEEN, THIR-ty. The same goes for 14 and 40, 15 and 50.'],
  flight:['Flight numbers','Flight numbers are read one digit at a time. Repeat them in your head: F Z, three, four, seven.'],
  place:['Places','The city usually comes right after the word “to”. Learn how the common city names sound.'],
  reason:['Reasons','The reason comes after “because of” or “due to”. Wait for those words.'],
  instruction:['Instructions','Instructions start with “please”. Listen for the verb that follows it.'],
  detail:['Small details','Names, colours and items are said only once. Stay focused until the last word.']};
function near(r,n){const a=[];if(n>=13&&n<=19)a.push((n-10)*10);if(n>=30&&n<=90&&n%10===0)a.push(n/10+10);
  r.shuffle([n+1,n-1,n+10,n-10,n+5,n+2,n-5]).forEach(v=>{if(v>0&&v!==n&&a.indexOf(v)<0)a.push(v)});return a.slice(0,3)}
const perms=fn=>{const d=String(fn.n).split(''),out=new Set();[d[0]+d[2]+d[1],d[1]+d[0]+d[2],d[2]+d[1]+d[0],d[1]+d[2]+d[0]].forEach(x=>{if(x!==String(fn.n)&&x[0]!=='0')out.add(fn.code+' '+x)});
  [fn.n+10,fn.n+1,fn.n-1,fn.n+100].forEach(x=>{if(out.size<4&&x>99&&x<1000)out.add(fn.code+' '+x)});return Array.from(out)};
const tq=(r,q,t,why)=>mc(r,q,t12(t),[t12(t+15),t12(t-15),t12(t+60),t12(t+35),t12(t-60)],why,'time');
const greet=r=>r.pick(['Good morning','Good afternoon','Good evening']);
const CLIPS=[
r=>{const fn=flightNo(r),city=r.pick(CITIES),g=r.int(3,58),a=r.pick([1,10,15,20,25]),b=a+r.pick([9,10,14,15]);
  return {title:'Boarding call',who:'Gate staff',fix:fn,lines:[{t:`${greet(r)}, ladies and gentlemen. This is the boarding call for ${fn.air} flight ${fn.say} to ${city}. We are now inviting passengers seated in rows ${a} to ${b} to board through gate ${g}. Please have your boarding pass and passport ready. Thank you.`}],
  qs:[mc(r,'Where is the flight going?',city,others(r,CITIES,city),'',"place"),mc(r,'Which gate is used for boarding?','Gate '+g,near(r,g).map(x=>'Gate '+x),'','number'),
   mc(r,'Which rows can board now?',`Rows ${a} to ${b}`,[`Rows ${a} to ${b+5}`,`Rows ${a+5} to ${b+5}`,`Rows ${b} to ${b+10}`],'','number'),
   mc(r,'What should passengers have ready?','Boarding pass and passport',['Boarding pass and baggage tag','Passport and visa','Ticket and ID card'],'','instruction'),
   mc(r,'What is the flight number?',fn.show,perms(fn),'','flight')]}},
r=>{const fn=flightNo(r),city=r.pick(CITIES),ds=[20,30,40,45,50,60,75,90],d=r.pick(ds),re=r.pick(L_REASON),t=r.int(24,90)*15,g=r.int(3,58);
  return {title:'Delay announcement',who:'Airport announcement',fix:fn,lines:[{t:`Attention please. ${fn.air} flight ${fn.say} to ${city} has been delayed by ${d} minutes because of ${re[0]}. The new departure time is ${t12(t)}. We apologise for the inconvenience. Please stay near gate ${g} and listen for further announcements.`}],
  qs:[mc(r,'How long is the delay?',d+' minutes',others(r,ds,d).map(x=>x+' minutes'),'','number'),mc(r,'Why is the flight delayed?',re[1],L_REASON.filter(x=>x!==re).map(x=>x[1]),'','reason'),
   tq(r,'What is the new departure time?',t,''),mc(r,'Where should passengers wait?','Near gate '+g,['At the check-in desk','In the duty-free shop','At the transfer desk'],'','instruction'),
   mc(r,'Where is the flight going?',city,others(r,CITIES,city),'','place')]}},
r=>{const fn=flightNo(r),city=r.pick(CITIES),g1=r.int(3,28),g2=r.int(30,58),b=r.int(24,90)*15;
  return {title:'Gate change',who:'Airport announcement',fix:fn,lines:[{t:`Attention passengers on ${fn.air} flight ${fn.say} to ${city}. Your departure gate has changed. The flight will now leave from gate ${g2}, not gate ${g1}. Boarding will begin at ${t12(b)}. Please go to gate ${g2} now.`}],
  qs:[mc(r,'Which gate will the flight leave from?','Gate '+g2,['Gate '+g1].concat(near(r,g2).slice(0,2).map(x=>'Gate '+x)),'The flight leaves from the new gate, not the old one.','number'),
   tq(r,'When will boarding begin?',b,''),mc(r,'Where is the flight going?',city,others(r,CITIES,city),'','place'),mc(r,'What is the flight number?',fn.show,perms(fn),'','flight')]}},
r=>{const fn=flightNo(r),city=r.pick(CITIES),nm=r.pick(PEOPLE)[0],h=r.int(1,7),ms=[10,15,20,25,35,40,45,50],m=r.pick(ms);
  return {title:'Welcome on board',who:'Cabin manager',fix:fn,lines:[{t:`Ladies and gentlemen, welcome on board this ${fn.air} flight to ${city}. My name is ${nm}, and I am your cabin manager today. Our flight time will be ${h} ${h===1?'hour':'hours'} and ${m} minutes. Please make sure your seat belt is fastened, and place your bags in the overhead locker or under the seat in front of you. We wish you a pleasant flight.`}],
  qs:[mc(r,'What is the cabin manager’s name?',nm,others(r,PEOPLE.map(x=>x[0]),nm),'','detail'),
   mc(r,'How long is the flight?',`${h} h ${m} min`,[`${h+1} h ${m} min`,`${h} h ${r.pick(ms.filter(x=>x!==m))} min`,`${Math.max(1,h-1)===h?h+2:Math.max(1,h-1)} h ${m} min`],'','time'),
   mc(r,'Where should passengers put their bags?','In the overhead locker or under the seat in front',['In the aisle or on an empty seat','Behind the last row','In the galley'],'','instruction'),
   mc(r,'Where is the flight going?',city,others(r,CITIES,city),'','place')]}},
r=>{const city=r.pick(CITIES),su=r.pick(SURN),alts=[33,35,36,37,38,39,40],alt=r.pick(alts),wxs=['sunny','cloudy','rainy','windy','foggy'],wx=r.pick(wxs),t=r.int(8,41),arr=r.int(20,92)*15,ns=[10,15,20,25],n=r.pick(ns),el=r.pick(['early','late']);
  return {title:'Message from the captain',who:'Captain',lines:[{t:`${greet(r)} from the flight deck. This is Captain ${su}. We are now flying at ${alt} thousand feet. The weather in ${city} is ${wx}, with a temperature of ${t} degrees Celsius. We expect to land at ${t12(arr)} local time, about ${n} minutes ${el}. Thank you for flying with us.`}],
  qs:[mc(r,`What is the temperature in ${city}?`,t+' degrees',near(r,t).map(x=>x+' degrees'),'','number'),mc(r,`What is the weather like in ${city}?`,cap(wx),others(r,wxs,wx).map(cap),'','detail'),
   tq(r,'When does the captain expect to land?',arr,''),mc(r,'Is the flight early or late?',`About ${n} minutes ${el}`,[`About ${n} minutes ${el==='early'?'late':'early'}`,`About ${n+10} minutes ${el}`,'Exactly on time'],'','detail'),
   mc(r,'How high is the aircraft flying?',alt+',000 feet',others(r,alts,alt).map(x=>x+',000 feet'),'','number'),mc(r,'What is the captain’s name?','Captain '+su,others(r,SURN,su).map(x=>'Captain '+x),'','detail')]}},
r=>{const ns=[10,15,20,30],n=r.pick(ns),svs=['meal service','drinks service','duty-free sales','hot drinks service'],sv=r.pick(svs);
  return {title:'Turbulence',who:'Cabin crew',lines:[{t:`Ladies and gentlemen, the captain has switched on the seat belt sign because we are expecting turbulence for the next ${n} minutes. Please return to your seat and fasten your seat belt. The lavatories cannot be used at this time. We will stop the ${sv} until it is safe to continue. Thank you.`}],
  qs:[mc(r,'How long is the turbulence expected to last?',n+' minutes',others(r,ns,n).map(x=>x+' minutes'),'','number'),
   mc(r,'What should passengers do?','Return to their seats and fasten their seat belts',['Open their window blinds','Collect their bags','Move to the back of the cabin'],'','instruction'),
   mc(r,'What will the crew stop?','The '+sv,others(r,svs,sv).map(x=>'The '+x),'','detail'),mc(r,'Can passengers use the lavatories?','No, not at this time',['Yes, at any time','Yes, but only at the front','Only with a crew member'],'','instruction'),
   mc(r,'Why is the seat belt sign on?','Turbulence is expected',['The aircraft is landing','There is a technical problem','The meal service is starting'],'','reason')]}},
r=>{const city=r.pick(CITIES),ns=[10,15,20,25,30],n=r.pick(ns),lt=r.int(20,92)*15;
  return {title:'Before landing',who:'Cabin crew',lines:[{t:`Ladies and gentlemen, we will be landing in ${city} in about ${n} minutes. Please put your seat back in the upright position, close your tray table and open your window blind. Large electronic devices must now be switched off and put away. The local time in ${city} is ${t12(lt)}.`}],
  qs:[mc(r,'When will the aircraft land?','In about '+n+' minutes',others(r,ns,n).map(x=>'In about '+x+' minutes'),'','number'),tq(r,`What is the local time in ${city}?`,lt,''),
   mc(r,'What should passengers do with the window blind?','Open it',['Close it','Leave it half open','Nothing'],'','instruction'),mc(r,'What must be switched off?','Large electronic devices',['The reading lights','The air vents','The call buttons'],'','instruction'),
   mc(r,'Where is the aircraft landing?',city,others(r,CITIES,city),'','place')]}},
r=>{const ms=['chicken with rice','vegetable pasta','beef with potatoes','fish with noodles','lamb with rice','cheese omelette'],m=r.sample(ms,2),sds=['a fresh salad','warm bread','a fruit dessert','a chocolate cake'],sd=r.pick(sds),free=r.chance(.5),cus=['US dollars','euros','UAE dirhams'],cu=r.pick(cus),o=others(r,ms,m[0],5).filter(x=>x!==m[1]);
  return {title:'Meal service',who:'Cabin crew',lines:[{t:`In a few minutes we will begin our meal service. Today we are offering a choice of ${m[0]} or ${m[1]}, served with ${sd}. ${free?'Tea, coffee and soft drinks are free of charge.':'Snacks and drinks can be bought from our menu. We accept credit cards and '+cu+'.'} If you ordered a special meal, please press the call button now.`}],
  qs:[mc(r,'Which two meals are offered?',cap(m[0])+' or '+m[1],[cap(m[0])+' or '+o[0],cap(o[1])+' or '+m[1],cap(o[0])+' or '+o[2]],'','detail'),mc(r,'What is the meal served with?',cap(sd),others(r,sds,sd).map(cap),'','detail'),
   mc(r,'Who should press the call button now?','Passengers who ordered a special meal',['Passengers who want to pay by card','Passengers in the front rows','Passengers with children'],'','instruction'),
   free?mc(r,'What is free of charge?','Tea, coffee and soft drinks',['All snacks from the menu','Only water','Duty-free items'],'','detail'):mc(r,'How can passengers pay?','By credit card or in '+cu,others(r,cus,cu).map(x=>'By credit card or in '+x).concat(['Only in cash']),'','detail')]}},
r=>{const its=['a perfume gift set','a travel watch','a pair of sunglasses','a box of dates','a model aircraft'],it=r.pick(its),ps=[80,95,120,150,175,210],pr=r.pick(ps),pcs=[10,15,20,25,30],pc=r.pick(pcs),gs=['travel bag','key ring','phone case','notebook'],gf=r.pick(gs),ns=[5,10,15],n=r.pick(ns);
  return {title:'Duty-free offer',who:'Cabin crew',lines:[{t:`Ladies and gentlemen, today we have a special offer in our duty-free shop. You can buy ${it} for only ${pr} dirhams, a saving of ${pc} percent. If you buy two, you will receive a free ${gf}. Our crew will pass through the cabin in ${n} minutes.`}],
  qs:[mc(r,'What is on special offer?',cap(it),others(r,its,it).map(cap),'','detail'),mc(r,'How much does it cost?',pr+' dirhams',others(r,ps,pr).map(x=>x+' dirhams'),'','number'),
   mc(r,'How much do passengers save?',pc+' percent',others(r,pcs,pc).map(x=>x+' percent'),'','number'),mc(r,'What do you get free if you buy two?','A '+gf,others(r,gs,gf).map(x=>'A '+x),'','detail'),
   mc(r,'When will the crew pass through the cabin?','In '+n+' minutes',others(r,ns,n).map(x=>'In '+x+' minutes').concat(['After landing']),'','number')]}},
r=>{const cs=['black','brown','blue','red','green'],c=r.pick(cs),its=['wallet','phone','jacket','passport holder','pair of glasses'],it=r.pick(its),row=r.int(4,38),Ls='ABCDEF'.split(''),L=r.pick(Ls),fb=r.pick(['front','back']);
  return {title:'Found on board',who:'Cabin crew',lines:[{t:`May I have your attention, please. A ${c} ${it} has been found near seat ${row} ${L}. If it belongs to you, please press the call button or speak to a crew member at the ${fb} of the cabin. Thank you.`}],
  qs:[mc(r,'What was found?',`A ${c} ${it}`,[`A ${r.pick(cs.filter(x=>x!==c))} ${it}`,`A ${c} ${r.pick(its.filter(x=>x!==it))}`,`A ${r.pick(cs.filter(x=>x!==c))} ${r.pick(its.filter(x=>x!==it))}`],'','detail'),
   mc(r,'Where was it found?','Near seat '+row+L,['Near seat '+row+r.pick(Ls.filter(x=>x!==L)),'Near seat '+near(r,row)[0]+L,'Near seat '+near(r,row)[1]+r.pick(Ls.filter(x=>x!==L))],'','number'),
   mc(r,'What should the owner do?','Press the call button or speak to a crew member',['Go to the flight deck','Wait until after landing','Write to the airline'],'','instruction'),
   mc(r,'Where in the cabin is the crew member?','At the '+fb,['At the '+(fb==='front'?'back':'front'),'In the middle','Next to the exit over the wing'],'','detail')]}},
r=>{const ts=['vegetarian','gluten-free','fish','children’s'],ty=r.pick(ts),wr=r.pick(['chicken','beef','lamb']),al=r.sample(['vegetable pasta','a cheese sandwich','a fruit plate','vegetable rice','a green salad'],2),ch=r.pick(al),ns=[5,10,15],n=r.pick(ns),ds=['some water','some juice','a cup of tea'],dk=r.pick(ds),sir=r.pick(['sir','madam']);
  return {title:'A meal problem',who:'Passenger and cabin crew',lines:[{t:`Excuse me. I ordered a ${ty} meal, but this is ${wr}.`,v:1},{t:`I am very sorry about that, ${sir}. Let me check for you.`,v:0},{t:`Thank you for waiting. I can offer you ${al[0]} or ${al[1]}.`,v:0},{t:`${cap(ch)}, please.`,v:1},{t:`Certainly. I will bring it in ${n} minutes. Would you like ${dk} while you wait?`,v:0},{t:'Yes, please. Thank you.',v:1}],
  qs:[mc(r,'What kind of meal did the passenger order?','A '+ty+' meal',others(r,ts,ty).map(x=>'A '+x+' meal'),'','detail'),mc(r,'What did the passenger choose in the end?',cap(ch),[cap(al.find(x=>x!==ch)),'Chicken with rice','Nothing'],'','detail'),
   mc(r,'How soon will the crew member bring it?','In '+n+' minutes',others(r,ns,n).map(x=>'In '+x+' minutes').concat(['After landing']),'','number'),mc(r,'What did the crew member offer while the passenger waits?',cap(dk),others(r,ds,dk).map(cap).concat(['A blanket']),'','detail'),
   mc(r,'What was the problem?','The passenger got the wrong meal',['The meal was cold','The passenger had no seat','The meal was too expensive'],'','reason')]}},
r=>{const c2=r.pick(CITIES),arr=r.int(24,84)*15,gp=r.pick([45,50,60,75,90]),dep=arr+gp,g=r.int(3,58),ws=[5,8,10,12],w=r.pick(ws),mad=r.pick(['sir','madam']);
  return {title:'A connecting flight',who:'Passenger and cabin crew',lines:[{t:`Excuse me, I have a connecting flight to ${c2} at ${t12(dep)}. Will I make it?`,v:1},{t:`Let me check for you, ${mad}. We will land at ${t12(arr)}, so you will have about ${gp} minutes. Your next flight leaves from gate ${g}.`,v:0},{t:'Is the gate far?',v:1},{t:`It is about ${w} minutes on foot. A member of our ground staff will meet you at the aircraft door to help you.`,v:0}],
  qs:[mc(r,'Where is the passenger’s connecting flight going?',c2,others(r,CITIES,c2),'','place'),tq(r,'When will this flight land?',arr,'The landing time is the second time you hear.'),
   mc(r,'How much time will the passenger have?','About '+gp+' minutes',[45,50,60,75,90].filter(x=>x!==gp).map(x=>'About '+x+' minutes'),'','number'),mc(r,'Which gate does the next flight leave from?','Gate '+g,near(r,g).map(x=>'Gate '+x),'','number'),
   mc(r,'Who will help the passenger?','Ground staff at the aircraft door',['The captain','A taxi driver','Nobody'],'','detail'),mc(r,'How far is the gate?','About '+w+' minutes on foot',others(r,ws,w).map(x=>'About '+x+' minutes on foot'),'','number')]}},
r=>{const fn=flightNo(r),city=r.pick(CITIES),n=r.int(118,189),k=r.int(2,9),w=r.int(1,4),h=r.int(1,7),ms=[10,20,30,40,50],m=r.pick(ms),nm=r.pick(PEOPLE)[0],ps=['front door','rear door','front galley','rear galley'],po=r.pick(ps),es=['fire extinguishers','oxygen bottles','first aid kits','life jackets'],eq=r.pick(es);
  return {title:'Crew briefing',who:'Purser',fix:fn,lines:[{t:`Good morning, team. Today we are operating flight ${fn.say} to ${city} with ${n} passengers, including ${k} infants and ${w} wheelchair ${w===1?'passenger':'passengers'}. The flight time is ${h} ${h===1?'hour':'hours'} and ${m} minutes. ${nm}, you will work at the ${po}. Please check the ${eq} before boarding.`}],
  qs:[mc(r,'How many passengers are on the flight?',String(n),near(r,n).map(String),'','number'),mc(r,'How many infants are there?',String(k),nums(r,k,3).map(String),'','number'),
   mc(r,`Where will ${nm} work?`,'At the '+po,others(r,ps,po).map(x=>'At the '+x),'','detail'),mc(r,'What must be checked before boarding?','The '+eq,others(r,es,eq).map(x=>'The '+x),'','instruction'),
   mc(r,'What is the flight number?',fn.show,perms(fn),'','flight')]}},
r=>{const fn=flightNo(r),city=r.pick(CITIES),lt=r.int(20,92)*15,t=r.int(6,42),b=r.int(2,14),lv=r.int(1,3);
  return {title:'Arrival',who:'Cabin crew',lines:[{t:`Ladies and gentlemen, welcome to ${city}. The local time is ${t12(lt)}, and the temperature outside is ${t} degrees Celsius. Your baggage will arrive on belt number ${b}. Passengers with connecting flights should go to the transfer desk on level ${lv}. Thank you for flying with ${fn.air}.`}],
  qs:[tq(r,'What is the local time?',lt,''),mc(r,'What is the temperature outside?',t+' degrees',near(r,t).map(x=>x+' degrees'),'','number'),mc(r,'Which belt will the baggage arrive on?','Belt '+b,near(r,b).map(x=>'Belt '+x),'','number'),
   mc(r,'Where should passengers with connecting flights go?','To the transfer desk on level '+lv,['To the transfer desk on level '+(lv%3+1),'To the baggage belt','To the check-in desk outside'],'','instruction'),
   mc(r,'Which city has the aircraft arrived in?',city,others(r,CITIES,city),'','place')]}},
r=>{const st=r.int(3,5),qs=[20,25,30,40],q=r.pick(qs),ms=[15,20,25,30],mi=r.pick(ms),br=r.int(42,54)*15;
  return {title:'Assessment day instructions',who:'Airline recruiter',lines:[{t:`Good morning, everyone, and welcome to our assessment day. Today has ${NUMW[st]} stages. First, you will take an English test with ${q} questions in ${mi} minutes. After that, there will be a group activity. Please keep your candidate number where we can see it. We will take a break at ${t12(br)}.`}],
  qs:[mc(r,'How many stages does the day have?',cap(NUMW[st]),[3,4,5,6].filter(x=>x!==st).map(x=>cap(NUMW[x])),'','number'),mc(r,'How many questions are in the English test?',String(q),others(r,qs,q).map(String),'','number'),
   mc(r,'How much time is there for the English test?',mi+' minutes',others(r,ms,mi).map(x=>x+' minutes'),'','number'),mc(r,'What must candidates keep visible?','Their candidate number',['Their passport','Their phone','Their CV'],'','instruction'),
   tq(r,'When is the break?',br,''),mc(r,'What comes after the English test?','A group activity',['The final interview','A maths test','Lunch'],'','detail')]}},
r=>{const ex=r.pick([6,8]),cols=[['red','tab'],['red','toggle']],c=r.pick(cols);
  return {title:'Safety demonstration',who:'Cabin crew',lines:[{t:`Please watch the safety demonstration. There are ${NUMW[ex]} emergency exits on this aircraft: two at the front, ${NUMW[ex-4]} over the wings and two at the back. Your life jacket is under your seat. In an emergency, put it over your head and pull the ${c[0]} ${c[1]} to inflate it, but only when you are outside the aircraft.`}],
  qs:[mc(r,'How many emergency exits are there?',cap(NUMW[ex]),[4,6,8,10].filter(x=>x!==ex).map(x=>cap(NUMW[x])),'','number'),mc(r,'Where is the life jacket?','Under the seat',['In the overhead locker','In the seat pocket','Behind the seat'],'','detail'),
   mc(r,'When should you inflate the life jacket?','Only outside the aircraft',['As soon as you put it on','Before you leave your seat','When the crew start the demonstration'],'','instruction'),
   mc(r,'How many exits are over the wings?',cap(NUMW[ex-4]),[1,2,4,6].filter(x=>x!==ex-4).map(x=>cap(NUMW[x])),'','number')]}}
];
function weakTags(){const t=S.lis.tags||{};return Object.keys(t).filter(k=>TAGS[k]&&(t[k].c+t[k].w)>=3&&t[k].w/(t[k].c+t[k].w)>=.4).sort((a,b)=>t[b].w/(t[b].c+t[b].w)-t[a].w/(t[a].c+t[a].w))}
function makeClip(){
  const r=fresh(),weak=weakTags();let best=null;
  const tries=weak.length?6:1;
  for(let i=0;i<tries;i++){const c=r.pick(CLIPS)(r);c.hits=c.qs.filter(q=>weak.indexOf(q.tag)>=0).length;if(!best||c.hits>best.hits)best=c}
  const c=best,wq=r.shuffle(c.qs.filter(q=>weak.indexOf(q.tag)>=0)),oq=r.shuffle(c.qs.filter(q=>weak.indexOf(q.tag)<0));
  c.qs=r.shuffle(wq.concat(oq).slice(0,4));c.focus=c.hits?weak.filter(t=>c.qs.some(q=>q.tag===t)):[];
  finishClip(c);return c;
}
function finishClip(c){
  c.show=c.lines.map(l=>({t:c.fix?l.t.split(c.fix.say).join(c.fix.show):l.t,v:l.v||0}));
  c.words=c.lines.reduce((n,l)=>n+l.t.split(/\s+/).length,0);c.secs=Math.round(c.words/2.5/5)*5;
  c.qs.forEach(q=>{if(!q.why)q.why='Listen again and check the transcript below.'});
  AIVoice.prepare(c);
}
const lisToday=()=>attOn(dkey(),'listening');
function transcriptHTML(c){return `<div class="card stack--s stack"><div class="between"><h3>What was said</h3><button class="btn btn--soft btn--s" data-act="lis-replay">${ic('sound')}Hear it again</button></div>
  ${c.show.map(l=>`<p>${c.show.some(x=>x.v)?`<strong>${l.v?'Passenger':'Crew'}:</strong> `:''}${esc(l.t)}</p>`).join('')}</div>`}
/* ---------- natural AI voice (Google, with the owner's key): made in the background as soon as a voice note is chosen ---------- */
const TTS_MODELS=['gemini-3.1-flash-tts-preview','gemini-2.5-flash-preview-tts'];
const AVOICES=['Kore','Puck','Charon','Aoede','Leda','Orus','Zephyr','Fenrir','Sulafat','Achird'];
function pcmWav(b64,rate){const bin=atob(b64),n=bin.length,buf=new ArrayBuffer(44+n),v=new DataView(buf),w=(o,t)=>{for(let i=0;i<t.length;i++)v.setUint8(o+i,t.charCodeAt(i))};
  w(0,'RIFF');v.setUint32(4,36+n,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n,true);
  const u=new Uint8Array(buf,44);for(let i=0;i<n;i++)u[i]=bin.charCodeAt(i);return new Blob([buf],{type:'audio/wav'})}
const AIVoice={off:false,el:null,
  get on(){return AI.gem&&S.set.aivoice!==false&&!this.off},
  prepare(c){
    if(!this.on||c.audio)return;const r=fresh(),dia=c.lines.some(l=>l.v),va=r.pick(AVOICES),vb=r.pick(AVOICES.filter(x=>x!==va));
    const text=dia?c.lines.map(l=>(l.v?'Passenger':'Crew')+': '+l.t).join('\n'):c.lines.map(l=>l.t).join(' ');
    const intro=dia?'Read this short conversation between a cabin crew member (Crew) and a passenger (Passenger). Speak clear, natural English at a calm, slightly slow pace, with a short pause between turns:\n':
      'Read this aloud in clear, natural English at a calm, slightly slow pace, like a professional airline or airport announcement. Pause briefly after each sentence:\n';
    const speech=dia?{multiSpeakerVoiceConfig:{speakerVoiceConfigs:[{speaker:'Crew',voiceConfig:{prebuiltVoiceConfig:{voiceName:va}}},{speaker:'Passenger',voiceConfig:{prebuiltVoiceConfig:{voiceName:vb}}}]}}
      :{voiceConfig:{prebuiltVoiceConfig:{voiceName:va}}};
    c.audio=AI.gemini({contents:[{role:'user',parts:[{text:intro+text}]}],generationConfig:{responseModalities:['AUDIO'],speechConfig:speech}},TTS_MODELS)
      .then(parts=>{const p=(parts||[]).find(x=>x.inlineData||x.inline_data),d=p&&(p.inlineData||p.inline_data);if(!d||!d.data)throw {code:'empty_completion'};
        const mt=d.mimeType||d.mime_type||'',rate=+((mt.match(/rate=(\d+)/)||[])[1]||24000);
        const blob=/wav|mpeg|mp3|ogg/.test(mt)?new Blob([Uint8Array.from(atob(d.data),ch=>ch.charCodeAt(0))],{type:mt.split(';')[0]}):pcmWav(d.data,rate);
        c.audioUrl=URL.createObjectURL(blob);return c.audioUrl})
      .catch(e=>{c.audioFail=true;if(e&&(e.code==='rate_limited'||e.code==='no_model'||e.code==='bad_key'))this.off=true;return null});
  },
  play(url,rate){this.stop();return new Promise(res=>{const a=this.el=new Audio(url);a.playbackRate=clamp(rate/.9,.75,1.25);
    let ok=false;a.onplaying=()=>{ok=true;Lis.state('playing')};a.onended=()=>res(true);a.onerror=()=>res(ok);a.onpause=()=>{if(!a.ended)res(false)};
    a.play().catch(()=>res(false))})},
  stop(){if(this.el){try{this.el.pause()}catch(e){}this.el=null}}
};
const Lis={
  state(st){const b=$('#lis-play'),w=$('#lis-wave'),i=$('#lis-info');if(!b)return;
    if(st==='loading'){b.innerHTML=ic('spinner-gap','spin');if(i)i.textContent='Starting…'}
    else if(st==='playing'){b.innerHTML=ic('stop-f');if(w)w.classList.add('on');if(i)i.textContent='Playing. Listen for times, numbers and names.'}
    else{b.innerHTML=ic('play-f');if(w)w.classList.remove('on')}},
  line(k){$$('#lis-read-along p').forEach((p,i)=>p.classList.toggle('on',i===k));if(k!=null)Lis.state('playing')}
};
const NOSOUND=`<details class="acc" style="border:0"><summary style="padding:6px 0">${ic('question')}No sound, or hard to understand?${ic('caret-right','caret')}</summary><div class="acc__b" style="padding:0"><ul class="bullets">
  <li>Turn up the <strong>media volume</strong> with the volume buttons while the voice note plays.</li>
  <li>Choose <strong>Slow</strong> speed, and turn on <strong>Show the words</strong> the first time you practise.</li>
  <li>On Android: Settings → search <strong>Text-to-speech</strong> → pick <strong>Speech Services by Google</strong> → tap the gear → <strong>Install voice data</strong> → English (US) or English (UK).</li>
  <li>Add your free AI key in Settings to get the clearer, natural AI voice.</li></ul></div></details>`;
VIEWS.listening=()=>{
  const l=U.lis,c=l.clip,td=lisToday(),weak=weakTags(),all=S.att.filter(a=>a.s==='listening'),test=l.mode==='test';
  let stage;
  if(!c){
    stage=`<div class="player"><p class="small" style="opacity:.75">Voice note ${td.length+1} today</p>
      <button class="playbtn" data-act="lis-new" aria-label="Get a new voice note">${ic('play-f')}</button>
      <p style="font-weight:600">Tap for a new voice note</p><p class="small" style="opacity:.75">15 to 30 seconds. Listen, then answer 4 questions.</p></div>
      <button class="btn btn--soft btn--full ai-only" data-act="lis-ai" id="lis-ai">${ic('sparkle')}AI voice note</button>`;
  }else{
    const left=test?Math.max(0,2-l.plays):null,dia=c.show.some(x=>x.v);
    stage=`<div class="player"><p class="small" style="opacity:.75">${esc(c.who)} · about ${c.secs} seconds${c.ai?' · AI':''}${AIVoice.on?' · natural voice':''}</p>
      <button class="playbtn" data-act="lis-play" id="lis-play" aria-label="Play the voice note">${ic('play-f')}</button>
      <div class="wave" id="lis-wave">${'<i></i>'.repeat(22)}</div>
      <p class="small" id="lis-info" style="opacity:.8">${left==null?'Play it as many times as you need.':'Plays left: '+left}</p></div>
      ${!test&&S.set.readalong?`<div class="card stack--s stack readalong" id="lis-read-along">${c.show.map(x=>`<p>${dia?`<strong>${x.v?'Passenger':'Crew'}:</strong> `:''}${esc(x.t)}</p>`).join('')}</div>`:''}
      <div id="lis-read"></div>
      ${c.focus&&c.focus.length?`<div class="note">${ic('target')}<span>This one has extra practice on <strong>${c.focus.map(t=>TAGS[t][0].toLowerCase()).join(' and ')}</strong>, because you missed those before.</span></div>`:''}
      <button class="btn btn--full" id="lis-go" data-act="lis-answer" ${l.plays?'':'disabled'}>${ic('exam')}Answer the questions</button>
      <button class="btn btn--ghost btn--full" data-act="lis-skip">${ic('arrows-clockwise')}Give me a different one</button>`;
  }
  return `<div class="wrap">${pageHero('listening',`Listening`,`Airline voices, airport announcements and passenger talk. Every voice note is new.`)}
    ${learnSeg()}
    <div class="field"><span class="label">Mode</span>${seg([['practice','Practice'],['test','Test']],l.mode||'practice','lis-mode')}</div>
    <div class="field"><span class="label">Speed</span>${seg([['0.75','Slow'],['0.9','Clear'],['1','Normal']],String(S.set.rate),'lis-rate')}</div>
    ${test?'':`<button class="switch" role="switch" aria-checked="${!!S.set.readalong}" data-act="lis-along"><span><strong>Show the words</strong><br><span class="small muted">Read along while you listen. Turn it off when you feel ready.</span></span><i></i></button>`}
    ${stage}
    ${NOSOUND}
    <div class="card"><div class="between"><div class="stat"><b>${td.length}<span style="font-size:.55em;opacity:.6"> / 3</span></b><span>voice notes today</span></div>
      <div class="stat"><b>${pctOf(td)==null?'–':pctOf(td)+'%'}</b><span>today</span></div><div class="stat"><b>${pctOf(all)==null?'–':pctOf(all)+'%'}</b><span>all time</span></div></div></div>
    ${weak.length?`<div class="card stack"><div class="between"><h3>Your focus topics</h3>${ic('target')}</div>${weak.slice(0,3).map(t=>{const s=S.lis.tags[t];return `<div><p><span class="mark"><strong>${TAGS[t][0]}</strong></span> <span class="small muted num">${s.w} wrong of ${s.c+s.w}</span></p><p class="small" style="margin-top:4px">${TAGS[t][1]}</p></div>`}).join('')}
      <p class="small muted">New voice notes now include more of these until you get them right.</p></div>`:''}
    ${Voice.can||AIVoice.on?'':`<div class="note">${ic('info')}<span>This browser cannot play a voice here. WINGRA will show the text for a few seconds instead. For real audio, use the WINGRA app or open WINGRA in Chrome.</span></div>`}
  </div>`;
};
ACT['lis-mode']=el=>{U.lis.mode=el.dataset.v;render()};
ACT['lis-rate']=el=>{S.set.rate=+el.dataset.v;save();render()};
ACT['lis-along']=el=>{S.set.readalong=!S.set.readalong;save();render()};
ACT['lis-new']=()=>{Voice.stop();AIVoice.stop();Voice.next();U.quiz=null;U.lis.clip=makeClip();U.lis.plays=0;render();ACT['lis-play']()};
ACT['lis-skip']=()=>{Voice.stop();AIVoice.stop();Voice.next();U.lis.clip=makeClip();U.lis.plays=0;render()};
ACT['lis-play']=async()=>{
  const l=U.lis,c=l.clip;if(!c)return;
  if(l.playing){Voice.stop();AIVoice.stop();l.playing=false;Lis.state('idle');return}
  if(l.mode==='test'&&l.plays>=2){toast('No plays left. Answer the questions now.');return}
  l.playing=true;Lis.state('loading');
  let ok=false,usedAI=false;
  if(c.audio&&!c.audioFail){
    const url=c.audioUrl||await Promise.race([c.audio,new Promise(r=>setTimeout(()=>r(null),c.audioUrl?0:7000))]);
    if(url&&U.lis.clip===c&&l.playing){usedAI=true;ok=await AIVoice.play(url,S.set.rate)}
  }
  if(!usedAI&&U.lis.clip===c&&l.playing){Voice.quiet=0;ok=await Voice.speak(c.lines,{onLine:k=>Lis.line(k)})}
  l.playing=false;Lis.state('idle');Lis.line(null);
  if(U.lis.clip!==c)return;
  const go=$('#lis-go'),i2=$('#lis-info');
  if(ok){l.plays++;if(go)go.disabled=false;if(i2)i2.textContent=l.mode==='test'?'Plays left: '+Math.max(0,2-l.plays):'Play it again, or answer the questions.';
    if(!usedAI&&Voice.quiet){const d=$('#view details.acc');if(d)d.open=true;toast('Did you hear it? If not, see the tips under the player.')}}
  else if(!Voice.can&&!usedAI){readMode(c)}
  else{if(go&&l.plays)go.disabled=false;if(i2)i2.textContent='Tap play to listen.'}
};
function readMode(c){
  const box=$('#lis-read'),l=U.lis;if(!box)return;let left=Math.max(12,c.secs+6);l.read=true;
  box.innerHTML=`<div class="card stack--s stack"><div class="between"><h3>Read it before it disappears</h3><span class="chip num" id="lis-count">${left}s</span></div>${c.show.map(x=>`<p>${esc(x.t)}</p>`).join('')}</div>`;
  clearInterval(l.iv);l.iv=setInterval(()=>{left--;const el=$('#lis-count');if(!el||U.lis.clip!==c){clearInterval(l.iv);return}
    el.textContent=left+'s';if(left<=0){clearInterval(l.iv);const b=$('#lis-read');if(b)b.innerHTML='';l.plays++;const go=$('#lis-go');if(go)go.disabled=false}},1000);
}
ACT['lis-answer']=()=>{
  const l=U.lis,c=l.clip;if(!c)return;Voice.stop();AIVoice.stop();l.playing=false;clearInterval(l.iv);
  Quiz.start({sec:'listening',title:'Listening · '+c.title,questions:c.qs,meta:{k:c.ai?'ai':l.read?'read':'voice',plays:l.plays},again:'lis-new',againLabel:'Next voice note',
    onDone:res=>{const t=S.lis.tags=S.lis.tags||{};res.items.forEach(i=>{const k=TAGS[i.q.tag]?i.q.tag:'detail';t[k]=t[k]||{c:0,w:0};if(i.ok)t[k].c++;else t[k].w++});
      c.qs.slice(res.items.length).forEach(q=>{const k=TAGS[q.tag]?q.tag:'detail';t[k]=t[k]||{c:0,w:0};t[k].w++});save();U.lis.last=c;U.lis.clip=null;U.lis.read=false;
      const missed=Array.from(new Set(res.items.filter(i=>!i.ok).map(i=>TAGS[i.q.tag]?i.q.tag:'detail')));
      return transcriptHTML(c)+(missed.length?`<div class="note note--warn">${ic('target')}<span>${missed.map(m=>`<strong>${TAGS[m][0]}:</strong> ${TAGS[m][1]}`).join('<br>')}</span></div>`:'')}});
};
ACT['lis-replay']=async()=>{const c=U.lis.last;if(!c)return;Voice.stop();AIVoice.stop();
  if(c.audioUrl){if(await AIVoice.play(c.audioUrl,S.set.rate))return}
  Voice.speak(c.lines).then(ok=>{if(!ok&&!Voice.can)toast('This browser cannot play a voice here.')})};
ACT['lis-ai']=async()=>{
  if(!AI.on)return;aiBusy('lis-ai',true);const weak=weakTags();
  try{
    const d=await AI.json(`Write ONE short English voice note for listening practice. The listener is a cabin crew candidate with basic English (CEFR A2 to B1) who is preparing for the listening and English tests of UAE airlines.
Pick one of these at random: a cabin crew announcement, a captain's message, an airport gate announcement, a recruiter speaking at an airline assessment day, or a short dialogue between a passenger (speaker "B") and a cabin crew member (speaker "A").
Length: 45 to 75 words in total, natural spoken English with short sentences. Include 4 clear facts that can be tested, such as a time, a gate or seat number, a city, a reason or an instruction.${weak.length?' Put extra weight on these, because the listener often misses them: '+weak.map(t=>TAGS[t][0].toLowerCase()).join(', ')+'.':''}
Write times like "2:35 pm" and write flight numbers with spaces between the characters, like "F Z 3 4 7", so a speech engine reads them clearly.
Then write 4 multiple-choice questions about what was said. Each has exactly 4 options and exactly one correct option that was clearly said in the voice note. Give each question a tag: time, number, flight, place, reason, instruction or detail.
Reply with only JSON: {"title":"2 to 4 words","who":"who is speaking","lines":[{"speaker":"A","text":"..."}],"questions":[{"q":"...","options":["a","b","c","d"],"answer":0,"why":"one short sentence","tag":"time"}]} where "answer" is the index (0 to 3) of the correct option.`,{modelTier:'quick'});
    const qs=d&&aiQs(d.questions,3),lines=d&&Array.isArray(d.lines)?d.lines.filter(x=>x&&typeof x.text==='string'&&x.text.trim()).map(x=>({t:x.text.slice(0,500),v:x.speaker==='B'?1:0})):[];
    if(!qs||!lines.length||lines.reduce((n,x)=>n+x.t.length,0)<120)throw {code:'invalid_json'};
    const c={title:String(d.title||'AI voice note').slice(0,40),who:String(d.who||'Voice note').slice(0,40),lines,qs:qs.slice(0,4),ai:true,focus:[]};
    finishClip(c);Voice.next();U.lis.clip=c;U.lis.plays=0;render();
  }catch(e){toast(AI.msg(e));aiBusy('lis-ai',false,'AI voice note')}
};
LEAVE.listening=()=>{Voice.stop();AIVoice.stop();clearInterval(U.lis.iv);U.lis.playing=false};
